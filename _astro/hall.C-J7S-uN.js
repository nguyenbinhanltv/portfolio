import{$ as e,A as t,At as n,B as r,Bt as i,C as a,Ct as o,D as s,Dt as c,E as l,Et as u,Ft as d,G as f,H as p,Ht as m,I as h,It as g,J as _,K as v,L as y,Lt as b,M as x,Mt as S,Nt as C,Ot as w,Pt as T,Q as E,R as D,Rt as ee,S as te,St as ne,T as re,U as O,Ut as k,Vt as ie,W as A,X as ae,Y as oe,Z as j,_ as M,a as N,at as se,b as ce,bt as P,c as F,ct as le,d as I,dt as ue,et as L,f as de,ft as fe,g as pe,gt as R,h as me,ht as he,i as ge,it as _e,j as ve,jt as z,k as ye,kt as be,l as xe,m as Se,mt as Ce,n as we,nt as B,o as V,ot as Te,p as Ee,pt as et,q as H,rt as tt,st as nt,t as U,tt as rt,u as it,ut as at,v as W,vt as ot,w as G,wt as st,x as K,xt as ct,yt as lt,z as ut,zt as dt}from"./random.CqZCu0YP.js";import{A as ft,B as pt,C as mt,D as ht,E as gt,F as _t,H as vt,I as yt,L as bt,M as xt,N as St,O as Ct,P as wt,R as Tt,S as q,T as Et,U as en,V as tn,W as nn,_ as rn,a as an,b as on,c as sn,d as cn,f as ln,g as un,h as dn,j as fn,k as pn,l as mn,m as hn,o as gn,p as _n,s as vn,u as yn,v as bn,w as xn,x as Sn,y as Cn,z as wn}from"./Page.astro_astro_type_script_index_0_lang.CKXFFRsP.js";function Tn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function En(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var er={alphahash_fragment:``,alphahash_pars_fragment:``,alphamap_fragment:``,alphamap_pars_fragment:``,alphatest_fragment:``,alphatest_pars_fragment:``,aomap_fragment:``,aomap_pars_fragment:``,batching_pars_vertex:``,batching_vertex:``,begin_vertex:``,beginnormal_vertex:``,bsdfs:``,iridescence_fragment:``,bumpmap_pars_fragment:``,clipping_planes_fragment:``,clipping_planes_pars_fragment:``,clipping_planes_pars_vertex:``,clipping_planes_vertex:``,color_fragment:``,color_pars_fragment:``,color_pars_vertex:``,color_vertex:``,common:``,defaultnormal_vertex:``,displacementmap_pars_vertex:``,displacementmap_vertex:``,emissivemap_fragment:``,emissivemap_pars_fragment:``,colorspace_fragment:``,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:``,envmap_common_pars_fragment:``,envmap_pars_fragment:``,envmap_pars_vertex:``,envmap_physical_pars_fragment:``,envmap_vertex:``,fog_vertex:``,fog_pars_vertex:``,fog_fragment:``,fog_pars_fragment:``,gradientmap_pars_fragment:``,lightmap_pars_fragment:``,lights_lambert_fragment:``,lights_lambert_pars_fragment:``,lights_pars_begin:``,lights_toon_fragment:``,lights_toon_pars_fragment:``,lights_phong_fragment:``,lights_phong_pars_fragment:``,lights_physical_fragment:``,lights_physical_pars_fragment:``,lights_fragment_begin:``,lights_fragment_maps:``,lights_fragment_end:``,lightprobes_pars_fragment:``,logdepthbuf_fragment:``,logdepthbuf_pars_fragment:``,logdepthbuf_pars_vertex:``,logdepthbuf_vertex:``,map_fragment:``,map_pars_fragment:``,map_particle_fragment:``,map_particle_pars_fragment:``,metalnessmap_fragment:``,metalnessmap_pars_fragment:``,morphinstance_vertex:``,morphcolor_vertex:``,morphnormal_vertex:``,morphtarget_pars_vertex:``,morphtarget_vertex:``,normal_fragment_begin:``,normal_fragment_maps:``,normal_pars_fragment:``,normal_pars_vertex:``,normal_vertex:``,normalmap_pars_fragment:``,clearcoat_normal_fragment_begin:``,clearcoat_normal_fragment_maps:``,clearcoat_pars_fragment:``,iridescence_pars_fragment:``,opaque_fragment:``,packing:``,premultiplied_alpha_fragment:``,project_vertex:``,dithering_fragment:``,dithering_pars_fragment:``,roughnessmap_fragment:``,roughnessmap_pars_fragment:``,shadowmap_pars_fragment:``,shadowmap_pars_vertex:``,shadowmap_vertex:``,shadowmask_pars_fragment:``,skinbase_vertex:``,skinning_pars_vertex:``,skinning_vertex:``,skinnormal_vertex:``,specularmap_fragment:``,specularmap_pars_fragment:``,tonemapping_fragment:``,tonemapping_pars_fragment:``,transmission_fragment:``,transmission_pars_fragment:``,uv_pars_fragment:``,uv_pars_vertex:``,uv_vertex:``,worldpos_vertex:``,background_vert:``,background_frag:``,backgroundCube_vert:``,backgroundCube_frag:``,cube_vert:``,cube_frag:``,depth_vert:``,depth_frag:``,distance_vert:``,distance_frag:``,equirect_vert:``,equirect_frag:``,linedashed_vert:``,linedashed_frag:``,meshbasic_vert:``,meshbasic_frag:``,meshlambert_vert:``,meshlambert_frag:``,meshmatcap_vert:``,meshmatcap_frag:``,meshnormal_vert:``,meshnormal_frag:``,meshphong_vert:``,meshphong_frag:``,meshphysical_vert:``,meshphysical_frag:``,meshtoon_vert:``,meshtoon_frag:``,points_vert:``,points_frag:``,shadow_vert:``,shadow_frag:``,sprite_vert:``,sprite_frag:``},tr={};new A().set(-1,0,0,0,1,0,0,0,1);function nr(e,t,n,r,i,a){let o=new it(0),s={},c=n.buffers,l=i===!0?0:1,u=()=>{o.getRGB(s,dt(e)),c.color.setClear(s.r,s.g,s.b,l,a)};return{getClearColor:()=>o,getClearAlpha:()=>l,setClearColor(e,t=1){o.set(e),l=t,u()},setClearAlpha(e){l=e,u()},render(){u(),e.autoClear&&(c.depth.setTest(!0),c.depth.setMask(!0),c.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList(){},dispose(){}}}function rr(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function ir(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ar(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(m(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&m(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&m(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,maxSamples:y,samples:b}}function or(){this.uniform={value:null,needsUpdate:!1},this.numPlanes=this.numIntersection=0,this.init=()=>!1,this.beginShadows=this.endShadows=this.setGlobalState=this.setState=()=>{}}function sr(){return{get:()=>null,dispose(){}}}function cr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&k(`WebGLRenderer: `+e+` extension not supported.`),t}}}function lr(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?P:lt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ur(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function dr(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:b(`WebGLInfo: Unknown draw mode:`,r)}}}}function fr(){return{update(){}}}function pr(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}function mr(){}var hr=new ot,gr=new K(1,1),_r=new de(1),vr=new M,yr=new pe,br=new Ee,xr=[],Sr=[],Cr=new Float32Array(16),wr=new Float32Array(9),Tr=new Float32Array(4);function Er(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xr[i];if(a===void 0&&(a=new Float32Array(i),xr[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function J(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Y(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ei(e,t){let n=Sr[t];n===void 0&&(n=new Int32Array(t),Sr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ti(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ni(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(J(n,t))return;e.uniform2fv(this.addr,t),Y(n,t)}}function ri(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(J(n,t))return;e.uniform3fv(this.addr,t),Y(n,t)}}function ii(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(J(n,t))return;e.uniform4fv(this.addr,t),Y(n,t)}}function ai(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(J(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Y(n,t)}else{if(J(n,r))return;Tr.set(r),e.uniformMatrix2fv(this.addr,!1,Tr),Y(n,r)}}function oi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(J(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Y(n,t)}else{if(J(n,r))return;wr.set(r),e.uniformMatrix3fv(this.addr,!1,wr),Y(n,r)}}function si(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(J(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Y(n,t)}else{if(J(n,r))return;Cr.set(r),e.uniformMatrix4fv(this.addr,!1,Cr),Y(n,r)}}function ci(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function li(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(J(n,t))return;e.uniform2iv(this.addr,t),Y(n,t)}}function ui(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(J(n,t))return;e.uniform3iv(this.addr,t),Y(n,t)}}function di(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(J(n,t))return;e.uniform4iv(this.addr,t),Y(n,t)}}function fi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function pi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(J(n,t))return;e.uniform2uiv(this.addr,t),Y(n,t)}}function mi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(J(n,t))return;e.uniform3uiv(this.addr,t),Y(n,t)}}function hi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(J(n,t))return;e.uniform4uiv(this.addr,t),Y(n,t)}}function gi(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function _i(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?gi(gr):hr,n.setTexture2D(t||a,i)}function vi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yr,i)}function yi(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?gi(_r):br,n.setTextureCube(t||a,i)}function bi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vr,i)}function xi(e){switch(e){case 5126:return ti;case 35664:return ni;case 35665:return ri;case 35666:return ii;case 35674:return ai;case 35675:return oi;case 35676:return si;case 5124:case 35670:return ci;case 35667:case 35671:return li;case 35668:case 35672:return ui;case 35669:case 35673:return di;case 5125:return fi;case 36294:return pi;case 36295:return mi;case 36296:return hi;case 35678:case 36198:case 36298:case 36306:case 35682:return _i;case 35679:case 36299:case 36307:return vi;case 35680:case 36300:case 36308:case 36293:return yi;case 36289:case 36303:case 36311:case 36292:return bi}}function Si(e,t){e.uniform1fv(this.addr,t)}function Ci(e,t){let n=Er(t,this.size,2);e.uniform2fv(this.addr,n)}function wi(e,t){let n=Er(t,this.size,3);e.uniform3fv(this.addr,n)}function Ti(e,t){let n=Er(t,this.size,4);e.uniform4fv(this.addr,n)}function Ei(e,t){let n=Er(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ea(e,t){let n=Er(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ta(e,t){let n=Er(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function na(e,t){e.uniform1iv(this.addr,t)}function ra(e,t){e.uniform2iv(this.addr,t)}function ia(e,t){e.uniform3iv(this.addr,t)}function aa(e,t){e.uniform4iv(this.addr,t)}function oa(e,t){e.uniform1uiv(this.addr,t)}function sa(e,t){e.uniform2uiv(this.addr,t)}function ca(e,t){e.uniform3uiv(this.addr,t)}function la(e,t){e.uniform4uiv(this.addr,t)}function ua(e,t,n){let r=this.cache,i=t.length,a=ei(n,i),o;J(r,a)||(e.uniform1iv(this.addr,a),Y(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?gi(gr):hr;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function da(e,t,n){let r=this.cache,i=t.length,a=ei(n,i);J(r,a)||(e.uniform1iv(this.addr,a),Y(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yr,a[e])}function fa(e,t,n){let r=this.cache,i=t.length,a=ei(n,i),o;J(r,a)||(e.uniform1iv(this.addr,a),Y(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?gi(_r):br;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function pa(e,t,n){let r=this.cache,i=t.length,a=ei(n,i);J(r,a)||(e.uniform1iv(this.addr,a),Y(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vr,a[e])}function ma(e){switch(e){case 5126:return Si;case 35664:return Ci;case 35665:return wi;case 35666:return Ti;case 35674:return Ei;case 35675:return ea;case 35676:return ta;case 5124:case 35670:return na;case 35667:case 35671:return ra;case 35668:case 35672:return ia;case 35669:case 35673:return aa;case 5125:return oa;case 36294:return sa;case 36295:return ca;case 36296:return la;case 35678:case 36198:case 36298:case 36306:case 35682:return ua;case 35679:case 36299:case 36307:return da;case 35680:case 36300:case 36308:case 36293:return fa;case 36289:case 36303:case 36311:case 36292:return pa}}var ha=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xi(t.type)}},ga=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ma(t.type)}},_a=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},va=/(\w+)(\])?(\[|\.)?/g;function ya(e,t){e.seq.push(t),e.map[t.id]=t}function ba(e,t,n){let r=e.name,i=r.length;for(va.lastIndex=0;;){let a=va.exec(r),o=va.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ya(n,l===void 0?new ha(s,e,t):new ga(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _a(s),ya(n,e)),n=e}}}var xa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ba(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Sa(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ca=37297,wa=0;function Ta(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ea=new A;function eo(e){I._getMatrix(Ea,I.workingColorSpace,e);let t=`mat3( ${Ea.elements.map(e=>e.toFixed(4))} )`;switch(I.getTransfer(e)){case p:return[t,`LinearTransferOETF`];case Ce:return[t,`sRGBTransferOETF`];default:return m(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function to(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ta(e.getShaderSource(t),r)}return i}var no={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ro=new z;function io(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ao(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function oo(e){return e!==``}function so(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function co(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lo=/^[ \t]*#include +<([\w\d./]+)>/gm;function uo(e){return e.replace(lo,fo)}function fo(e,t){let n=er[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return uo(n)}var po=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mo(e){return e.replace(po,ho)}function ho(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function go(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var _o={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},vo={302:`ENVMAP_MODE_REFRACTION`},yo={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function bo(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return _o[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=function(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:vo[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}(n),d=function(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:yo[e.combine]||`ENVMAP_BLENDING_NONE`}(n),f=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(oo).join(`
`)}(n),p=io(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(oo).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(oo).join(`
`)).length>0&&(_+=`
`)):(g=[go(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.envMap?`#define `+u:``,n.shadowMapEnabled?`#define `+c:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`
`].filter(oo).join(`
`),_=[go(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.shadowMapEnabled?`#define `+c:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:er.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=no[t];return n===void 0?(m(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),er.colorspace_pars_fragment,function(e,t){let n=eo(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(I.getLuminanceCoefficients(ro),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ro.x.toFixed(4)}, ${ro.y.toFixed(4)}, ${ro.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),`
`].filter(oo).join(`
`)),o=uo(o),o=so(o,n),o=co(o,n),s=uo(s),s=so(s,n),s=co(s,n),o=mo(o),s=mo(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,x=v+_+s,S=Sa(i,i.VERTEX_SHADER,y),C=Sa(i,i.FRAGMENT_SHADER,x);i.attachShader(h,S),i.attachShader(h,C),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(S)||``,a=i.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,S,C);else{let e=to(i,S,`vertex`),n=to(i,C,`fragment`);b(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):m(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(S),i.deleteShader(C),T=new xa(i,h),E=ao(i,h)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(h,Ca)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=wa++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=S,this.fragmentShader=C,this}var xo=0,So=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Co(e),t.set(e,n)),n}},Co=class{constructor(e){this.id=xo++,this.code=e,this.usedTimes=0}};function wo(e,t,n,r,i,a){let o=new h,s=new So,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.combine),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection)}function g(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.envMap&&o.enable(4),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.batching&&o.enable(18),t.batchingColor&&o.enable(20),e.push(o.mask),o.disableAll(),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.shadowMapEnabled&&o.enable(10),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,p,h){u.fog;let g=p.geometry,_=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,y=t.get(i.envMap||_,v),b=f[i.type],x=r.precision;i.precision!==null&&(x=r.getMaxPrecision(i.precision))!==i.precision&&m(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,x,`instead.`);let S=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,C=S===void 0?0:S.length,w,T,E,D;if(g.morphAttributes.position,g.morphAttributes.normal,g.morphAttributes.color,b){let e=tr[b];w=e.vertexShader,T=e.fragmentShader}else{w=i.vertexShader,T=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),E=e.id,D=t.id}let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=p.isInstancedMesh===!0,re=p.isBatchedMesh===!0,O=!!y,k=O&&y.isPMREMTexture===!0,ie=!!i.normalMap,A=i.anisotropy>0,ae=!!i.extensions,oe=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(oe=e.toneMapping),k&&(y.isCompressedCubeTexture?y.image[0].mipmaps:y.mipmaps);let j={shaderID:b,shaderType:i.type,shaderName:i.name,vertexShader:w,fragmentShader:T,defines:i.defines,customVertexShaderID:E,customFragmentShaderID:D,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:x,batching:re,batchingColor:re&&p._colorsTexture!==null,instancing:ne,instancingColor:ne&&p.instanceColor!==null,instancingMorph:ne&&p.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:I.workingColorSpace,envMap:O,envMapMode:O&&y.mapping,envMapPMREM:k,combine:i.combine,vertexTangents:!!g.attributes.tangent&&(ie||A),vertexAlphas:i.vertexColors===!0&&!!g.attributes.color&&g.attributes.color.itemSize===4,flatShading:i.wireframe===!1&&(i.flatShading===!0||g.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:p.isSkinnedMesh===!0,hasPositionAttribute:g.attributes.position!==void 0,morphTargets:g.morphAttributes.position!==void 0,morphNormals:g.morphAttributes.normal!==void 0,morphColors:g.morphAttributes.color!==void 0,morphTargetsCount:C,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:oe,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ae&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ae&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return j.vertexUv1s=c.has(1),j.vertexUv2s=c.has(2),j.vertexUv3s=c.has(3),c.clear(),j},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(p(n,t),g(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=tr[t];n=ct.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new bo(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function To(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Eo(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function es(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ts(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Eo),r.length>1&&r.sort(t||es),i.length>1&&i.sort(t||es)}}}function ns(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ts,e.set(t,[i])):n>=r.length?(i=new ts,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function rs(){let e={version:0,numSpotLightShadowsWithMaps:0,numLightProbes:0,rectAreaLTC1:null,rectAreaLTC2:null};for(let t of`ambient probe sun sunShadow sunShadowMap sunShadowMatrix sunShadowCascade directional directionalShadow directionalShadowMap directionalShadowMatrix spot spotLightMap spotShadow spotShadowMap spotLightMatrix rectArea point pointShadow pointShadowMap pointShadowMatrix hemi`.split(` `))e[t]=[];return{setup(){},setupView(){},state:e}}function is(e){let t=new rs(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function as(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new is(e),t.set(n,[a])):r>=i.length?(a=new is(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}function os(){this.enabled=this.needsUpdate=!1,this.autoUpdate=!0,this.type=1,this.render=()=>{}}function ss(e,t){let n=new function(){let t=!1,n=new S,r=null,i=new S(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=fe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,x=null,C=new it(0,0,0),w=0,T=!1,E=null,D=null,ee=null,te=null,ne=null,re=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,k=0,ie=e.getParameter(e.VERSION);ie.indexOf(`WebGL`)===-1?ie.indexOf(`OpenGL ES`)!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),O=k>=2):(k=parseFloat(/^WebGL (\d)/.exec(ie)[1]),O=k>=1);let A=null,ae={},oe=e.getParameter(e.SCISSOR_BOX),j=e.getParameter(e.VIEWPORT),M=new S().fromArray(oe),N=new S().fromArray(j);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),P(e.DEPTH_TEST),r.setFunc(3),L(!1),de(1),P(e.CULL_FACE),ue(0);function P(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let I={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(P(e.BLEND),p=!0),t!==5){if(t!==m||u!==T){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:b(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:b(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:b(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:b(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,x=null,C.set(0,0,0),w=0,m=t,T=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==x)&&(e.blendFuncSeparate(I[r],I[i],I[o],I[s]),g=r,_=i,y=o,x=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),m=t,T=!1}function L(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function de(t){t===0?F(e.CULL_FACE):(P(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function pe(t,n,i){t?(P(e.POLYGON_OFFSET_FILL),(te!==n||ne!==i)&&(te=n,ne=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:P,disable:F,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):P(e.CULL_FACE);let o=t.side===1;a&&(o=!o),L(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:L,setCullFace:de,setLineWidth:function(t){t!==ee&&(O&&e.lineWidth(t),ee=t)},setPolygonOffset:pe,setScissorTest:function(t){t?P(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+re-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+re-1:A);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ae[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){b(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){b(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){b(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){b(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){b(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){b(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){b(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){b(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){b(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){b(`WebGLState:`,e)}},scissor:function(t){M.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),M.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,ae={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,x=null,C=new it(0,0,0),w=0,T=!1,E=null,D=null,ee=null,te=null,ne=null,M.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function cs(e,t,i,a,o,s,c){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new n,f=new WeakMap,h=new Set,v,y=new WeakMap,x=new Set,S=new FinalizationRegistry(e=>x.delete(e)),C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):g(`canvas`)}function T(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=w(n,a));let o=t?w(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),m(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&m(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function te(t){e.generateMipmap(t)}function ne(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function re(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];m(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||m(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?p:I.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function O(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,m(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ie(e){let t=new WeakRef(e);a.get(e).__ref=t,x.add(t),S.register(e,t,t)}function A(e){let t=a.get(e).__ref;t!==void 0&&(x.delete(t),S.unregister(t))}function j(e){N(e.target)}function M(e){se(e.target)}function N(e){e.removeEventListener(`dispose`,j),A(e),P(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&h.delete(e)}function se(e){e.removeEventListener(`dispose`,M),A(e),le(e)}function P(e){let t=a.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=y.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&F(e),Object.keys(r).length===0&&y.delete(n)}a.remove(e)}function F(t){let n=a.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=y.get(r);delete i[n.__cacheKey],c.memory.textures--}function le(t){let n=a.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&N(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=a.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),a.remove(i[t])}a.remove(t)}let L=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,n){let r=a.get(t);if(t.isVideoTexture&&function(e){let t=c.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)m(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)m(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function pe(t,n){let r=a.get(t);t.version>0&&r.__version!==t.version||i.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let R={[ue]:e.REPEAT,[xe]:e.CLAMP_TO_EDGE,[H]:e.MIRRORED_REPEAT},me={[_]:e.NEAREST,[ae]:e.NEAREST_MIPMAP_NEAREST,[oe]:e.NEAREST_MIPMAP_LINEAR,[D]:e.LINEAR,[r]:e.LINEAR_MIPMAP_NEAREST,[ut]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&m(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,R[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,R[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,R[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,me[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,me[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||a.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,o.getMaxAnisotropy())),a.get(r).__currentAnisotropy=r.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),ie(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=de(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function z(t,n,r,a){let o=t.updateRanges;if(o.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=ve(r.start,n.width,4),c=ve(t.start,n.width,4);r.start<=i+1&&a===c&&ve(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=i.getParameter(e.UNPACK_ROW_LENGTH),l=i.getParameter(e.UNPACK_SKIP_PIXELS),u=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;i.pixelStorei(e.UNPACK_SKIP_PIXELS,u),i.pixelStorei(e.UNPACK_SKIP_ROWS,d),i.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,r,a,n.data)}t.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,c),i.pixelStorei(e.UNPACK_SKIP_PIXELS,l),i.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ye(t,n,r){let c=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(c=e.TEXTURE_3D);let l=_e(t,n),u=n.source;i.bindTexture(c,t.__webglTexture,e.TEXTURE0+r);let d=a.get(u);if(u.version!==d.__version||l===!0){if(i.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=I.getPrimaries(I.workingColorSpace),r=n.colorSpace===``?null:I.getPrimaries(n.colorSpace),a=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}i.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=T(n.image,!1,o.maxTextureSize);t=Ee(n,t);let a=s.convert(n.format,n.colorSpace),f=s.convert(n.type),p=re(n.internalFormat,a,f,n.normalized,n.colorSpace,n.isVideoTexture);ge(c,n);let g,_=n.mipmaps,v=n.isVideoTexture!==!0,y=d.__version===void 0||l===!0,b=u.dataReady,x=k(n,t);if(n.isDepthTexture)p=O(n.format===ce,n.type),y&&(v?i.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):i.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,a,f,null));else if(n.isDataTexture){if(_.length>0){v&&y&&i.texStorage2D(e.TEXTURE_2D,x,p,_[0].width,_[0].height);for(let t=0,n=_.length;t<n;t++)g=_[t],v?b&&i.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,a,f,g.data):i.texImage2D(e.TEXTURE_2D,t,p,g.width,g.height,0,a,f,g.data);n.generateMipmaps=!1}else v?(y&&i.texStorage2D(e.TEXTURE_2D,x,p,t.width,t.height),b&&z(n,t,a,f)):i.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,a,f,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){v&&y&&i.texStorage3D(e.TEXTURE_2D_ARRAY,x,p,_[0].width,_[0].height,t.depth);for(let r=0,o=_.length;r<o;r++)if(g=_[r],n.format!==1023){if(a!==null){if(v){if(b){if(n.layerUpdates.size>0){let t=ee(g.width,g.height,n.format,n.type);for(let o of n.layerUpdates){let n=g.data.subarray(o*t/g.data.BYTES_PER_ELEMENT,(o+1)*t/g.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,o,g.width,g.height,1,a,n)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,g.width,g.height,t.depth,a,g.data)}}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,p,g.width,g.height,t.depth,0,g.data,0,0)}else m(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,g.width,g.height,t.depth,a,f,g.data):i.texImage3D(e.TEXTURE_2D_ARRAY,r,p,g.width,g.height,t.depth,0,a,f,g.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{v&&y&&i.texStorage2D(e.TEXTURE_2D,x,p,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],n.format===1023?v?b&&i.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,a,f,g.data):i.texImage2D(e.TEXTURE_2D,t,p,g.width,g.height,0,a,f,g.data):a===null?m(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&i.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,a,g.data):i.compressedTexImage2D(e.TEXTURE_2D,t,p,g.width,g.height,0,g.data)}}else if(n.isDataArrayTexture){if(v){if(y&&i.texStorage3D(e.TEXTURE_2D_ARRAY,x,p,t.width,t.height,t.depth),b){if(n.layerUpdates.size>0){let r=ee(t.width,t.height,n.format,n.type);for(let o of n.layerUpdates){let n=t.data.subarray(o*r/t.data.BYTES_PER_ELEMENT,(o+1)*r/t.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,a,f,n)}n.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,a,f,t.data)}}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,a,f,t.data)}else if(n.isData3DTexture)v?(y&&i.texStorage3D(e.TEXTURE_3D,x,p,t.width,t.height,t.depth),b&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,a,f,t.data)):i.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,a,f,t.data);else if(n.isFramebufferTexture){if(y){if(v)i.texStorage2D(e.TEXTURE_2D,x,p,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<x;t++)i.texImage2D(e.TEXTURE_2D,t,p,n,r,0,a,f,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),h.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of h)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=et(_[0]);i.texStorage2D(e.TEXTURE_2D,x,p,t.width,t.height)}for(let t=0,n=_.length;t<n;t++)g=_[t],v?b&&i.texSubImage2D(e.TEXTURE_2D,t,0,0,a,f,g):i.texImage2D(e.TEXTURE_2D,t,p,a,f,g);n.generateMipmaps=!1}else if(v){if(y){let n=et(t);i.texStorage2D(e.TEXTURE_2D,x,p,n.width,n.height)}b&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,a,f,t)}else i.texImage2D(e.TEXTURE_2D,0,p,a,f,t);E(n)&&n.mipmapsAutoUpdate===!0&&te(c),d.__version=u.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function be(t,n,r,o,c,u){let d=s.convert(r.format,r.colorSpace),f=s.convert(r.type),p=re(r.internalFormat,d,f,r.normalized,r.colorSpace),m=a.get(n),h=a.get(r);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>u),r=Math.max(1,n.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?i.texImage3D(c,u,p,t,r,n.depth,0,d,f,null):i.texImage2D(c,u,p,t,r,0,d,f,null)}i.bindFramebuffer(e.FRAMEBUFFER,t),Te(n)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,c,h.__webglTexture,0,V(n)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,c,h.__webglTexture,u),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=O(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,V(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,V(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),u=re(a.internalFormat,o,c,a.normalized,a.colorSpace);Te(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,V(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,V(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,n,r){let o=n.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=a.get(n.depthTexture);s.__renderTarget=n;let c=o?n.depthTexture.image[0]:n.depthTexture.image;s.__webglTexture&&c.width===n.width&&c.height===n.height||(c.width=n.width,c.height=n.height,n.depthTexture.needsUpdate=!0),o?pe(n.depthTexture,0):fe(n.depthTexture,0);let u=s.__webglTexture,d=V(n),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Te(n)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(n.depthTexture.format===1027)Te(n)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(t){let n=a.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Ce(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(n.__webglFramebuffer[0],t,0):Ce(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(i.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Se(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Se(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}i.bindFramebuffer(e.FRAMEBUFFER,null)}let B=[];function V(e){return Math.min(o.maxSamples,e.samples)}function Te(e){let n=a.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(I.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&m(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):b(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=L;return e>=o.maxTextures&&m(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+o.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,n){let r=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ye(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),i.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ye(r,t,n):i.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=pe,this.rebindTextures=function(t,n,r){let i=a.get(t);n!==void 0&&be(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&we(t)},this.setupRenderTarget=function(t){let n=t.texture,r=a.get(t),o=a.get(n);t.addEventListener(`dispose`,M),ie(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=n.version,c.memory.textures++),u){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=a.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&Te(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let i=l[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let a=s.convert(i.format,i.colorSpace),o=s.convert(i.type),c=re(i.internalFormat,a,o,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),u=V(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(r.__webglDepthRenderbuffer,t,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){i.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ge(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)be(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else be(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);E(n)?te(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),i.unbindTexture()}else if(d){for(let n=0,o=l.length;n<o;n++){let o=l[n],s=a.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(c,s.__webglTexture),ge(c,o),be(r.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,c,0),E(o)&&te(c)}i.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(a,o.__webglTexture),ge(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)be(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else be(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);E(n)?te(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),i.unbindTexture()}t.depthBuffer&&we(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(E(r)&&r.mipmapsAutoUpdate===!0){let t=ne(e),n=a.get(r).__webglTexture;i.bindTexture(t,n),te(t),i.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Te(t)===!1){let n=t.textures,r=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=a.get(t),d=n.length>1;if(d)for(let t=0;t<n.length;t++)i.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let i=0;i<n.length;i++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[i]);let t=a.get(n[i]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,o,0,0,r,o,s,e.NEAREST),u===!0&&(B.length=0,B.push(e.COLOR_ATTACHMENT0+i),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&B.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,B))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<n.length;t++){i.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let r=a.get(n[t]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of x){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):N(t))}x.clear(),h.clear()}}function ls(e,t){return{convert:function(t,n=``){return I.getTransfer(n),t===1009?e.UNSIGNED_BYTE:t===1017?e.UNSIGNED_SHORT_4_4_4_4:t===1018?e.UNSIGNED_SHORT_5_5_5_1:t===35902?e.UNSIGNED_INT_5_9_9_9_REV:t===35899?e.UNSIGNED_INT_10F_11F_11F_REV:t===1010?e.BYTE:t===1011?e.SHORT:t===1012?e.UNSIGNED_SHORT:t===1013?e.INT:t===1014?e.UNSIGNED_INT:t===1015?e.FLOAT:t===1016?e.HALF_FLOAT:t===1021?e.ALPHA:t===1022?e.RGB:t===1023?e.RGBA:t===1026?e.DEPTH_COMPONENT:t===1027?e.DEPTH_STENCIL:t===1028?e.RED:t===1029?e.RED_INTEGER:t===1030?e.RG:t===1031?e.RG_INTEGER:t===1033?e.RGBA_INTEGER:t===1020?e.UNSIGNED_INT_24_8:e[t]===void 0?null:e[t]}}}var us=class extends a{constructor(){super(),this.enabled=this.isPresenting=!1,this.cameraAutoUpdate=!0}getCamera(){}updateCamera(){}getDepthSensingMesh(){return null}hasDepthSensing(){return!1}getEnvironmentBlendMode(){}setAnimationLoop(){}dispose(){}};new A().set(-1,0,0,0,1,0,0,0,1);function ds(){return{refreshFogUniforms(){},refreshMaterialUniforms(e,t){t.uniformsNeedUpdate=!1}}}function fs(){return{bind(){},update(){},dispose(){}}}function ps(){return null}var ms=class{constructor(e={}){let{canvas:t=d(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:p=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:y=!1,outputBufferType:x=ne}=e;this.isWebGLRenderer=!0;let T;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);T=n.getContextAttributes().alpha}else T=o;let E=x,D=new Set([_e,nt,at]),ee=new Set([ne,u,be,st,c,w]),te=new Uint32Array(4),re=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[]},k=null,A=null,ae=[],oe=[],j=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,N=!1,se=null;this._outputColorSpace=et;let ce=0,P=0,F=null,le=-1,ue=null,L=new S,de=new S,fe=null;new it(0);let pe=t.width,R=t.height,me=new S(0,0,pe,R),he=new S(0,0,pe,R),ge=!1,ve=new l,ye=new s,xe=!1,Se=!1,Ce=new f,we=new z,B=new S,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ee(){return 1}let H=n;function tt(e,n){return t.getContext(e,n)}let U,rt,W,ot,G,K,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt;try{let e={alpha:!0,depth:r,stencil:a,antialias:p,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:v};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Et,!1),t.addEventListener(`webglcontextrestored`,en,!1),t.addEventListener(`webglcontextcreationerror`,tn,!1),H===null){let t=`webgl2`;if((H=tt(t,e))===null)throw tt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Tt()}catch(e){throw t.removeEventListener(`webglcontextlost`,Et,!1),t.removeEventListener(`webglcontextrestored`,en,!1),t.removeEventListener(`webglcontextcreationerror`,tn,!1),b(`WebGLRenderer: `+e.message),e}function Tt(){U=new cr(H),U.init(),St=new ls(H,U),rt=new ar(H,U,e,St),W=new ss(H,U),rt.reversedDepthBuffer&&y&&W.buffers.depth.setReversed(!0),se=H.createFramebuffer(),H.createFramebuffer(),H.createFramebuffer(),ot=new dr(H),G=new To,K=new cs(H,U,W,G,rt,St,ot),ct=new sr(M),lt=new En(H),Ct=new rr(H,lt),ut=new lr(H,lt,ot,Ct),dt=new pr(H,ut,lt,Ct,ot),yt=new fr(H,rt,K),gt=new or(G),ft=new wo(M,ct,U,rt,Ct,gt),pt=new ds(M,G),mt=new ns,ht=new as(U),vt=new nr(M,ct,W,dt,T,h),_t=new os(M,dt,rt),wt=new fs(H,ot,rt,W),bt=new ir(H,U,ot),xt=new ur(H,U,ot),ot.programs=ft.programs,M.capabilities=rt,M.extensions=U,M.properties=G,M.renderLists=mt,M.shadowMap=_t,M.state=W,M.info=ot}E!==1009&&(j=new mr(E,t.width,t.height,p,r,a));let q=new us(M,H);this.xr=q,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.getSize=function(e){return e.set(pe,R)},this.setSize=function(e,n,r=!0){q.isPresenting?m(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,R=n,t.width=Math.floor(+e),t.height=Math.floor(+n),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),j!==null&&j.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.setEffects=function(e){if(E===1009)b(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){m(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}j.setEffects(e||[])}},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),W.viewport(L.copy(me).multiplyScalar(Ee()).round())},this.setScissorTest=function(e){W.setScissorTest(ge=e)},this.getClearColor=function(e){return e.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=D.has(t)}if(e){let e=F.texture.type,t=ee.has(e),n=vt.getClearColor(),r=vt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(te[0]=i,te[1]=a,te[2]=o,te[3]=r,H.clearBufferuiv(H.COLOR,0,te)):(re[0]=i,re[1]=a,re[2]=o,re[3]=r,H.clearBufferiv(H.COLOR,0,re))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Et,!1),t.removeEventListener(`webglcontextrestored`,en,!1),t.removeEventListener(`webglcontextcreationerror`,tn,!1),vt.dispose(),mt.dispose(),ht.dispose(),K.dispose(),G.dispose(),ct.dispose(),dt.dispose(),ut.dispose(),Ct.dispose(),wt.dispose(),ft.dispose(),q.dispose(),q.removeEventListener(`sessionstart`,on),q.removeEventListener(`sessionend`,sn),cn.stop()};function Et(e){e.preventDefault(),i(`WebGLRenderer: Context Lost.`),N=!0}function en(){i(`WebGLRenderer: Context Restored.`),N=!1;let e=ot.autoReset,t=_t.enabled,n=_t.autoUpdate,r=_t.needsUpdate,a=_t.type;Tt(),ot.autoReset=e,_t.enabled=t,_t.autoUpdate=n,_t.needsUpdate=r,_t.type=a}function tn(e){b(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function nn(e){let t=e.target;t.removeEventListener(`dispose`,nn),function(e){(function(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){ft.releaseProgram(e)}),e.isShaderMaterial&&ft.releaseShaderCache(e))})(e),G.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=V);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=vn(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ut.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ct.setup(i,r,s,n,c);let h,g=bt;if(c!==null&&(h=lt.get(c),(g=xt).setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*Ee()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*Ee()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(U.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?lt.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function rn(e,t,n,r){xe===!0&&gt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,mn(e,t,r),e.side=0,e.needsUpdate=!0,mn(e,t,r),e.side=2):mn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),A=ht.get(n),A.init(t),oe.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),Se=this.localClippingEnabled,(xe=gt.init(this.clippingPlanes,Se))===!0&&gt.setGlobalState(this.clippingPlanes,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];rn(o,n,t,e),r.add(o)}else rn(i,n,t,e),r.add(i)}}),A=oe.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}U.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let an=null;function on(){cn.stop()}function sn(){cn.start()}let cn=new Tn;cn.setAnimationLoop(function(e){an&&an(e)}),typeof self<`u`&&cn.setContext(self),this.setAnimationLoop=function(e){an=e,q.setAnimationLoop(e),e===null?cn.stop():cn.start()},q.addEventListener(`sessionstart`,on),q.addEventListener(`sessionend`,sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){b(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(N===!0)return;let n=q.enabled===!0&&q.isPresenting===!0,r=j!==null&&(F===null||n)&&j.begin(M,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(t),t=q.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,F),A=ht.get(e,oe.length),A.init(t),A.state.textureUnits=K.getTextureUnits(),oe.push(A),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):ve.setFromProjectionMatrix(Ce,C,t.reversedDepth),Se=this.localClippingEnabled,xe=gt.init(this.clippingPlanes,Se),k=mt.get(e,ae.length),k.init(),ae.push(k),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&ln(e,t,-1/0,M.sortObjects)}ln(e,t,0,M.sortObjects),k.finish(),M.sortObjects===!0&&k.sort(null,null),(Te=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1)&&vt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&gt.beginShadows();let i=A.state.shadowsArray;if(_t.render(i,e,t),xe===!0&&gt.endShadows(),(r&&j.hasRenderPass())===!1){k.opaque;let n=k.transmissive;if(A.setupLights(),t.isArrayCamera){let r=t.cameras;if(n.length>0)for(let e=0,t=r.length;e<t;e++)r[e];Te&&vt.render(e);for(let t=0,n=r.length;t<n;t++){let n=r[t];un(k,e,n,n.viewport)}}else n.length,Te&&vt.render(e),un(k,e,t)}F!==null&&P===0&&(K.updateMultisampleRenderTarget(F),K.updateRenderTargetMipmap(F)),r&&j.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),Ct.resetDefaultState(),le=-1,ue=null,oe.pop(),oe.length>0?(A=oe[oe.length-1],K.setTextureUnits(A.state.textureUnits),xe===!0&&gt.setGlobalState(M.clippingPlanes,A.state.camera)):A=null,ae.pop(),k=ae.length>0?ae[ae.length-1]:null};function ln(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&B.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=dt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,B.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=dt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),B.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),B.copy(e.boundingSphere.center)),B.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,B.z,s,t)}}else a.visible&&k.push(e,i,a,n,B.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ln(i[e],t,n,r)}function un(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),xe===!0&&gt.setGlobalState(M.clippingPlanes,n),r&&W.viewport(L.copy(r)),i.length>0&&dn(i,t,n),a.length>0&&dn(a,t,n),o.length>0&&dn(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function dn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&fn(o,t,n,s,l,c)}}function fn(e,t,n,r,i,a){e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function pn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function mn(e,t,n){t.isScene!==!0&&(t=V);let r=G.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=ft.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=ft.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ct.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,nn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return _n(e,s),d}else s.uniforms=ft.getUniforms(e),e.onBeforeCompile(s,M),d=ft.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=gt.uniform),_n(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=pn(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function hn(e,t,n,r,i){let a=G.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=mn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function gn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=xa.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function _n(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function vn(e,t,n,r,i){t.isScene!==!0&&(t=V),K.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:I.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ct.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=G.get(r),y=A.state.lights;if(xe===!0&&(Se===!0||e!==ue)){let t=e===ue&&r.id===le;gt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==gt.numPlanes||v.numIntersection!==gt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===pn(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?hn(r,t,i,s,h):mn(r,t,i));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(W.useProgram(S.program)&&(T=w=C=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(H,`projectionMatrix`,e.projectionMatrix),E.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(H,we.setFromMatrixPosition(e.matrixWorld)),rt.logarithmicDepthBuffer&&E.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(H,`sunShadowMap`,y.state.sunShadowMap,K),y.state.directionalShadowMap.length>0&&E.setValue(H,`directionalShadowMap`,y.state.directionalShadowMap,K),y.state.spotShadowMap.length>0&&E.setValue(H,`spotShadowMap`,y.state.spotShadowMap,K),y.state.pointShadowMap.length>0&&E.setValue(H,`pointShadowMap`,y.state.pointShadowMap,K)),i.isSkinnedMesh){E.setOptional(H,i,`bindMatrix`),E.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(H,`boneTexture`,e.boneTexture,K))}i.isBatchedMesh&&(E.setOptional(H,i,`batchingTexture`),E.setValue(H,`batchingTexture`,i._matricesTexture,K),E.setOptional(H,i,`batchingIdTexture`),E.setValue(H,`batchingIdTexture`,i._indirectTexture,K),E.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(H,`batchingColorTexture`,i._colorsTexture,K));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&yt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=ps()),w){if(E.setValue(H,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&yn(D,T),a&&r.fog===!0&&pt.refreshFogUniforms(D,a),pt.refreshMaterialUniforms(D,r,1,R,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=O,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}xa.upload(H,gn(v),D,K)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(xa.upload(H,gn(v),D,K),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(H,`center`,i.center),E.setValue(H,`modelViewMatrix`,i.modelViewMatrix),E.setValue(H,`normalMatrix`,i.normalMatrix),E.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];wt.update(n,S),wt.bind(n,S)}}return S}function yn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTarget=function(e,t=0,n=0){F=e,ce=t,P=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),L.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,W.viewport(L),W.scissor(de),W.setScissorTest(fe),le=-1;return}if(o.__webglFramebuffer===void 0)K.setupRenderTarget(e);else if(o.__hasExternalTextures)K.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);K.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&K.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,L.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else L.copy(me).multiplyScalar(1).floor(),de.copy(he).multiplyScalar(1).floor(),fe=ge;if(n!==0&&(r=se),W.bindFramebuffer(H.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(L),W.scissor(de),W.setScissorTest(fe),i){let r=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=G.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}le=-1};function bn(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=rt.textureFormatReadable(e.format),t.__typeReadable=rt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){b(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){W.bindFramebuffer(H.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=bn(o);if(u.__formatReadable===!1){b(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){b(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,St.convert(c),St.convert(l),a)}finally{let e=F===null?null:G.get(F).__webglFramebuffer;W.bindFramebuffer(H.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){W.bindFramebuffer(H.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let d=bn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,St.convert(l),St.convert(u),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let p=F===null?null:G.get(F).__webglFramebuffer;W.bindFramebuffer(H.FRAMEBUFFER,p);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ie(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(f),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.initTexture=function(e){e.isCubeTexture?K.setTextureCube(e,0):e.isData3DTexture?K.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?K.setTexture2DArray(e,0):K.setTexture2D(e,0),W.unbindTexture()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return C}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=I._getDrawingBufferColorSpace(e),t.unpackColorSpace=I._getUnpackColorSpace()}},hs=64,gs=36,_s=12,vs=6.75,ys=3,bs=_s/hs,xs=25,Ss=4e-4,Cs=`
uniform sampler2D tAir;
vec2 airCell(vec2 c){return texelFetch(tAir,ivec2(clamp(c,vec2(0.),vec2(63.,35.))),0).xy;}
vec2 airAt(vec3 p){
vec2 u=vec2(p.x/${_s.toFixed(2)} +.5,(p.y- ${ys.toFixed(2)})/${vs.toFixed(2)} +.5);
if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec2(0.);
vec2 g=u*vec2(${hs}.,${gs}.)-.5,i=floor(g),f=g-i;
return mix(mix(airCell(i),airCell(i+vec2(1,0)),f.x),mix(airCell(i+vec2(0,1)),airCell(i+vec2(1,1)),f.x),f.y);
}
`,ws=()=>new Float32Array(2304),Ts=class{texture;vx=ws();vy=ws();nextX=ws();nextY=ws();pressure=ws();divergence=ws();offset=new Float32Array(9216);pointer=null;last={x:0,y:0};atRest=!0;constructor(){this.texture=new W(this.offset,hs,gs,tt,re),this.texture.minFilter=this.texture.magFilter=_,this.texture.needsUpdate=!0}point(e,t){this.pointer||(this.last={x:e,y:t}),(this.pointer?.x!==e||this.pointer.y!==t)&&(this.pointer={x:e,y:t},this.atRest=!1)}release(){this.pointer=null}step(e){if(this.atRest)return;this.stir(e),this.carry(e),this.project();let t=Math.exp(-e*2.6),n=0;this.each(r=>{let i=this.offset[r*4]=(this.offset[r*4]+this.vx[r]*e)*t,a=this.offset[r*4+1]=(this.offset[r*4+1]+this.vy[r]*e)*t;n=Math.max(n,Math.abs(i),Math.abs(a),Math.abs(this.vx[r]),Math.abs(this.vy[r]))}),n<Ss&&this.settle(),this.texture.needsUpdate=!0}settle(){for(let e of[this.vx,this.vy,this.pressure,this.offset])e.fill(0);this.atRest=!0}each(e){for(let t=1;t<35;t++)for(let n=1;n<63;n++)e(t*hs+n,n,t)}stir(e){if(!this.pointer)return;let t=(this.pointer.x-this.last.x)/e,n=(this.pointer.y-this.last.y)/e;this.last={...this.pointer};let r=Math.hypot(t,n);if(r<.05)return;let i=Math.min(1,xs/r);t*=i,n*=i;let a=(this.pointer.x/_s+.5)*hs,o=((this.pointer.y-ys)/vs+.5)*gs;this.each((e,r,i)=>{let s=(r-a)**2+(i-o)**2;if(s>49)return;let c=Math.exp(-s/6)*.5;this.vx[e]+=(t-this.vx[e])*c,this.vy[e]+=(n-this.vy[e])*c})}carry(e){let{vx:t,vy:n}=this,r=Math.exp(-e*1.4);this.each((i,a,o)=>{let s=Math.min(62.99,Math.max(0,a-t[i]*e/bs)),c=Math.min(34.99,Math.max(0,o-n[i]*e/bs)),l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u,p=u*hs+l,m=e=>(e[p]*(1-d)+e[p+1]*d)*(1-f)+(e[p+hs]*(1-d)+e[p+hs+1]*d)*f;this.nextX[i]=m(t)*r,this.nextY[i]=m(n)*r}),[this.vx,this.nextX]=[this.nextX,this.vx],[this.vy,this.nextY]=[this.nextY,this.vy]}project(){let{vx:e,vy:t,pressure:n,divergence:r}=this;this.each(i=>{r[i]=(e[i+1]-e[i-1]+t[i+hs]-t[i-hs])*.5,n[i]*=.6});for(let e=0;e<6;e++)this.each(e=>n[e]=(n[e-1]+n[e+1]+n[e-hs]+n[e+hs]-r[e])*.25);this.each(r=>{e[r]-=(n[r+1]-n[r-1])*.5,t[r]-=(n[r+hs]-n[r-hs])*.5})}},Es=1.75,ec=.7,tc=3.4,nc=2.2,rc=.9,ic=.45,ac=1.15,oc=[`turn`,`height`,`back`,`look`,`fov`,`shift`,`lift`,`pan`],sc=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function cc(e,t,n){let r=sc((n-ec)/tc),i={...e};for(let n of oc)i[n]+=(t[n]-e[n])*r;let a=Math.min(ac,e.look*ic);return i.look-=a*sc(n/rc)*(1-r),i}var lc=e=>e>4.1,uc=2.35,dc=.25,fc=1.5,pc=1.3;function mc(e,t){return e.def.nodes.find(n=>n.id!==t&&e.nodes[n.id].strain>dc)?.id}function hc(e,t,n){e.seconds+=n;let{strain:r,down:i}=t.nodes[e.id];(e.over>0||i>0||r===0)&&(e.over+=n)}function gc(e,t,n){return!n||n.seconds<fc/3?t<nc?e:void 0:n.over<3.5?n.id:void 0}function _c(e,t,n){return n&&n.seconds>fc/3?n.over<pc?n.id:void 0:n||t<ec?e:void 0}function vc(e,t,n,r){let i=sc(r.seconds/fc),a=sc((r.over-pc)/tc),o={...e};for(let r of oc){let s=e[r]+(t[r]-e[r])*i;o[r]=s+(n[r]-s)*a}return o}var yc=e=>e.over>4.7,bc=[`turn`,`sway`,`walk`,`assemble`,`climb`],xc=2.7,Sc=.3,Cc=.25,wc=e=>(e*xc).toFixed(3),Tc=`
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
if(bone>2.5&&bone<4.5)swing(p,n,vec3(0.,${wc(.5)},0.),-.12-.95*lift*lift);
if(bone>.5&&bone<4.5)swing(p,n,vec3(0.,${wc(.92)},0.),hip+.04);
if(bone>6.5)swing(p,n,vec3(0.,${wc(1.13)},0.),.42-.22*sin(at));
if(bone>4.5)swing(p,n,vec3(0.,${wc(1.41)},0.),-.40*sin(at));
p.y+=.12+ ${wc(.018)}*cos(2.*at);
}
`,Ec={copies:5,apart:.62,step:.7},el=`
vec3 pixelled(vec3 p,float part,float bone,float size){
float edge=${Sc}*size;
vec2 q=vec2(p.x,p.y- ${Cc});
if(part<.5){
vec2 line=floor((q+.02)/${Sc})*${Sc},kept=floor((q+.02)/edge)*edge;
if(bone<1.5)p.x+=kept.x-line.x;
else p.y+=kept.y-line.y;
return p;
}
vec2 cell=floor(q/edge);
p.xy=(cell+.5)*edge+(q-(floor(q/${Sc})+.5)*${Sc})*size+vec2(0.,${Cc});
p.z*=sqrt(size);
float h=h1(cell+3.5),g=h1(cell.yx+9.5);
float late=(8.-cell.x*size)/16.*.75+h*.35;
float loose=smoothstep(0.,.25,late-.84-.34*sin(uT*.32));
return p+loose*vec3(-.3-1.1*h,(g-.5*smoothstep(0.,1.6,cell.y*edge))*1.9+.12*sin(uT*.9+h*20.),(h-.5)*2.);
}
`,tl=e=>`abs(motion - ${bc.indexOf(e)}.) < .5`,nl=`
void yaw(inout vec3 p,inout vec3 n,float angle){
float s=sin(angle),c=cos(angle);
p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s);
n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s);
}
${Tc}
${el}
vec3 posed(vec3 p,vec4 facing,float motion,float knob,float pick,out vec3 n,out float part,out float faint){
part=floor((facing.w+.5)/16.);
float bone=facing.w-part*16.;
n=facing.xyz/127.;
faint=1.;
if(${tl(`turn`)}){
yaw(p,n,bone>1.5?uT*-.05:.5+uT*.16);
}else if(${tl(`sway`)}){
yaw(p,n,.42+.2*sin(uT*.35));
}else if(${tl(`walk`)}){
if(part>2.5){
yaw(p,n,uT*-.06);
}else{
float copy=part>1.5?1.+floor(pick*${Ec.copies}.*.9999):0.;
walk(p,n,bone,knob*6.28319-copy*${Ec.step});
p.z+=1.-copy*${Ec.apart};
if(copy>.5)faint=.8*pow(.68,copy-1.);
yaw(p,n,-1.+.2*sin(uT*.22));
if(dot(n,n)<.01)p+=(cameraPosition-p)*.04;
}
}else if(${tl(`assemble`)}){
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
`,rl=()=>Array.from({length:8},()=>1),il=`
uniform vec2 uIris;
float spread(float away){
return min(uIris.y*max(abs(away-uIris.x)-.5,0.)/uIris.x,.16);
}
`,al=.1,ol=2.4,sl=4.2,cl=12,ll=class{uniforms;open=0;aim=new S(.5,.5,1,1);near=1/cl;speed=0;at=new z;held=new S;seen=new z;constructor(e){this.uniforms=e}step(e,t,n,r=.5){if(this.open+=(Number(n!==void 0)-this.open)*(1-Math.exp(-e*ol)),!n&&this.open<.004&&(this.open=0),n){this.at.copy(n);let t=this.open<.05?1:1-Math.exp(-e*sl),{held:i}=this;i.x+=(n.x-i.x)*t,i.y+=(n.y-i.y)*t,i.z+=(n.z-i.z)*t,i.w+=(r-i.w)*t}let{value:i}=this.uniforms.uIris;if(this.open>0){let{seen:n,aim:r}=this;n.copy(this.at).applyMatrix4(t.matrixWorldInverse);let i=Math.max(-n.z,t.near*2),a=this.near-1/i,o=(this.speed+sl*a)*e,s=Math.exp(-4.2*e);this.near=1/i+(a+o)*s,this.speed=(this.speed-sl*o)*s;let{x:c,y:l,z:u,w:d}=this.held;n.set(c,l,u).project(t);let f=d/(i*2*Math.tan(t.fov*Math.PI/360));r.set(n.x/2+.5,n.y/2+.5,f/t.aspect,f)}else this.near=1/cl,this.speed=0;i.set(1/this.near,al*this.open)}},ul=e=>e*18-117,dl=12.6,fl=12,pl=.02,ml=.011,hl=.44,gl=.84,_l=.5,vl=20,yl=.12,bl=3,xl=.17,Sl=.9,Cl=[.1,.2],wl=99,Tl=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function El(e,t){let[n,r]=[e.x-t.x,e.z-t.z],i=n*n+r*r;if(i<1e-6)return 0;let a=t.x*n+t.z*r,o=t.x*t.x+t.z*t.z-dl*dl,s=(Math.sqrt(Math.max(0,a*a-i*o))-a)/i;return Math.atan2(t.x+n*s,-(t.z+r*s))*180/Math.PI}var eu=class{light;calm;supplies=[];dark=1/0;constructor(e,t){this.light=e,this.calm=t}cut(e=0){this.dark=e}get powered(){return this.dark<yl?14:Math.min(14,Math.max(0,(this.dark-bl)/xl))}get darkness(){let e=0;for(let{x:t}of this.light)e+=t;return Math.max(0,1-e/14/gl)}step(e,t,n,r,i){this.supplies.length!==i.length&&(this.supplies=i.map((e,r)=>({angle:El(n[r],t),down:e,since:wl}))),this.supplies.forEach((r,a)=>{i[a]!==r.down&&Object.assign(r,{down:i[a],since:0}),r.since+=e,r.since>(r.down?wl:2)&&(r.angle=El(n[a],t))}),this.dark+=e,this.light.forEach((t,n)=>{let i=1,a=0,o=0,s=0;for(let e=0;e<this.supplies.length;e++){let t=this.supplies[e],c=Math.abs(ul(n)-t.angle);i*=1-this.outage(t,c)*(1-Tl((c-fl)/44));let l=1/(1+(c/vl)**4),u=r[e];a+=u.x*l,o+=Math.min(1,Math.max(0,u.z,(u.x-.75)*4))*l,s+=l}let c=this.supplyOf(n),l=pl+(gl+_l*a/s-pl)*i*c;t.x+=(l-t.x)*(1-Math.exp(-e*18));let u=this.dark-bl-n*xl,d=u>0&&u<Sl?1-u/Sl:0,f=Math.max(o/s,d)*i;t.y+=(f-t.y)*(1-Math.exp(-e*(d?18:2.5)))})}supplyOf(e){if(this.dark<yl)return 1.8;let t=this.dark-bl-e*xl;return t<0||t>Cl[0]&&t<Cl[1]?0:1}outage({down:e,since:t},n){let r=t-n*ml,i=r>0?e:!e;return!this.calm&&r>0&&r<hl&&Math.sin(r*29)<-.2&&(i=!i),+i}},tu=32767,nu=e=>Math.round(e/8*tu),ru=e=>e/tu*8;function iu(e,t){return e/t<.85?`tall`:t<480?`side`:`wide`}function au({at:[e,t,n]},r){return r===`tall`?new z(t*2.35,3.6-e*1.95,n*.8):r===`side`?new z(e*2.5,3.35-t*2.5,n*.5):new z(e*2.7,3.35-t*1.95,n*1.7)}var ou=Math.PI*2,su=(e,t)=>Math.floor(e()*t)/(t-1)-.5,cu=e=>e()-.5,lu={service(e){let t=()=>cu(e)*.92,n=()=>e()<.5?-.46:.46,r=e()<.16?[n(),n(),t()]:[n(),t(),t()],i=Math.floor(e()*3);return[r[i],r[(i+1)%3],r[(i+2)%3]]},store(e){let t=e()*ou;if(e()<.62){let n=e()<.6?.5:Math.sqrt(e())*.5;return[Math.cos(t)*n,su(e,4)*.92,Math.sin(t)*n]}return[Math.cos(t)*.5,cu(e)*.92,Math.sin(t)*.5]},queue(e){let t=e()*ou;return[(e()<.7?su(e,7):cu(e))*1.5,Math.cos(t)*.27,Math.sin(t)*.27]},client(e){let t=cu(e)*.04;return e()<.42?e()<.5?[e()<.5?-.4:.4,cu(e)*1.05,t]:[cu(e)*.8,e()<.5?-.525:.525,t]:[cu(e)*.64,e()<.75?su(e,7)*.8:cu(e)*1.05,t]},device(e){let t=Math.floor(e()*3)-1,n=e()<.5?su(e,6):cu(e);return[t*.36+cu(e)*.26,n,e()<.5?.14:-.14]},external(e){let t=e()*ou,n=Math.cos(t)*.48,r=Math.sin(t)*.48;return[[n,r,0],[0,n,r],[n,0,r]][Math.floor(e()*3)]}},X=.5,uu=Math.cos(X),du=Math.sin(X),fu={service:.92,store:.92,queue:.54,client:1.05,device:1,external:0},pu={wide:1.22,tall:.9,side:.95},mu=e=>pu[e];function hu(e,t,n,r){let i=e.nodes.map(e=>au(e,t)),a=mu(t),o=e.nodes.map(e=>lu[e.kind]);for(let e=0;e<r.length/4;e++){let t=e%o.length,[s,c,l]=o[t](n),u=i[t];r[e*4]=nu(u.x+(s*uu+l*du)*a),r[e*4+1]=nu(u.y+c*a),r[e*4+2]=nu(u.z+(l*uu-s*du)*a)}}var[gu,_u]=[Math.cos(X).toFixed(4),Math.sin(X).toFixed(4)],Z=`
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
const vec3 OCULUS=vec3(0.,12.9,-1.5);
const float OCULUS_R=5.6;
const vec3 MOONWARD=vec3(9.3,8.2,8.6);
vec3 amounts(vec3 stored){
stored=clamp(stored,0.,1.);
return stored*stored*stored*uLightScale;
}
${_t}
float reached(vec3 p){return length(p-vec3(0.,mix(2.,uAt,uWell),0.));}
float mains(vec3 p){
if(uWell>.5)return wellPower(p.y);
return smoothstep(0.,1.,uMains-clamp(atan(p.x,-p.z)/.314159+6.5,0.,13.));
}
${Tt}
vec3 lampLight(vec3 p){
float a=clamp(atan(p.x,-p.z)/.314159+6.5,0.,13.);
int i=int(min(a,12.));
vec2 near=mix(uLamps[i],uLamps[i+1],smoothstep(.25,.75,a-float(i)));
vec2 all=(uLamps[3]+uLamps[5]+uLamps[8]+uLamps[10])*.25;
vec2 l=mix(all,near,smoothstep(3.,9.,length(p.xz)));
vec3 light=uWarm*l.x*mix(vec3(1.),vec3(1.3,.66,.30),l.y);
float beyond=smoothstep(15.2,17.5,length(p.xz));
return beyond>0.?mix(light,uWarm*behindDoor(p),beyond):light;
}
vec3 skyLight(float a){return mix(uCool,uBeam,smoothstep(.10,.45,a/uLightScale.x))*a;}
vec3 lightFrom(vec3 a,vec3 p){
if(uWell>.5)return wellLight(a,p);
return skyLight(a.x)+lampLight(p)*a.y+uGlow*uHolo*a.z;
}
const vec3 TORCH=vec3(1.,.93,.80);
float cone(vec3 way){
float c=dot(way,uTorch.xyz);
return uTorch.w*(.56*smoothstep(.9915,.9985,c)+.40*smoothstep(.9745,.9815,c)+.04*smoothstep(.76,.975,c));
}
`,vu=`
uniform vec3 uMid[8],uBulk[8];
uniform int uStand;
vec3 facing(vec3 v){return vec3(v.x*${gu} -v.z*${_u},v.y,v.x*${_u} +v.z*${gu});}
vec3 unfacing(vec3 v){return vec3(v.x*${gu} +v.z*${_u},v.y,v.z*${gu} -v.x*${_u});}
`,yu=`
${vu}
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
`,bu=`
${Z}
vec3 fog(vec3 c,vec3 p,vec3 eye){
float far=max(length(p-eye)-9.,0.);
float air=1.-exp(-far*mix(.075,.035,smoothstep(0.,9.,p.y)));
return mix(c,uCool*.022,air);
}
${yu}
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
a*=1.-.72*uWell;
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
`,xu=`
float moonAt(vec3 p){
vec2 q=p.xz-OCULUS.xz+MOONWARD.xz/MOONWARD.y*(OCULUS.y-p.y);
float edge=smoothstep(OCULUS_R,OCULUS_R-.5,length(q));
vec2 g=abs(vec2(mod(q.x,2.2),mod(q.y+1.5,3.))-vec2(1.1,1.5));
return edge*smoothstep(.16,.42,g.x)*smoothstep(.16,.42,g.y);
}
`,Su=`
${Z}
${yu}
${xu}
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
${wt}
vec3 airLight(vec3 eye,vec3 r,float l){
if(uWell>.5)return wellAir(eye,r,l);
vec3 c=uBeam*beam(eye,r,l)*.018;
vec3 m=vec3(clamp(eye.x+r.x*12.,-3.,3.),3.3,0.)-eye;
float along=dot(m,r),away=max(length(m-r*along),.5);
c+=uGlow*uHolo*(atan((l-along)/away)+atan(along/away))/away*.017;
c+=blazing(eye,r,l)+torchlight(eye,r,l);
vec3 p=eye+r*l;
float mist=exp(-max(p.y,0.)*1.1)*smoothstep(9.,3.,length(p.xz))*fbm(p.xz*.5+vec2(uT*.05,uT*.03));
return c+(uCool*.012+uGlow*uHolo*.010)*mist*(1.+1.6*uRain);
}
`,Cu=(e=``,t=``,n=``)=>`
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
${n}
}
`,wu=`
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
if(uWell>.5)return vec3(normalize(p.xz+.001)*4.4,ceil((p.y-.7)/5.2)*5.2+.7).xzy;
float a=atan(p.x,-p.z),s=.314159;
a=(floor(a/s)+.5)*s;
return vec3(12.1*sin(a),.4,-12.1*cos(a));
}
vec2 across(vec3 p,vec3 n,out vec3 u,out vec3 v){
if(abs(n.y)>.7){u=vec3(1.,0.,0.);v=vec3(0.,0.,1.);return p.xz;}
u=normalize(cross(vec3(0.,1.,0.),n));
v=cross(n,u);
if(uWell>.5&&abs(length(p.xz)-5.)<.12){
float a=atan(p.x,-p.z),b=atan(-p.x,p.z);
return vec2((fwidth(a)<fwidth(b)+.001?a:b)*-5.093,p.y);
}
return vec2(dot(p,u),p.y/max(v.y,.3));
}
const float CAUSTICS=.9;
vec3 caustics(vec3 p,vec3 n){
if(uBeamSteps<1.)return vec3(0.);
vec3 to=vec3(p.x,0.,p.z);
if(uWell>.5&&p.y>15.){
vec2 at=vec2(atan(p.x,-p.z)*6.,p.y*.55)+(vec2(ns(p.xy*.7+uT*.11),ns(p.zy*.7-uT*.13))-.5)*1.4;
float b=abs(ns(at+uT*vec2(.16,.22))-ns(at*1.07+7.3-uT*vec2(.19,.12)));
return uCool*pow(1.-b,14.)*smoothstep(TOP-13.,TOP,p.y)*.55;
}
to=to*min(3.5/max(length(to),.01),1.)-p;
float far=length(to);
float reach=max(dot(n,to/far),0.)*smoothstep(9.,1.5,p.y)*smoothstep(17.,6.,far);
if(reach<.01)return vec3(0.);
vec2 q=vec2(atan(p.x,-p.z)*11.,p.y*.8)*mix(1.5,.8,smoothstep(0.,8.,p.y));
if(n.y<-.7)q=p.xz*1.3;
q+=(vec2(ns(q*.7+uT*.11),ns(q*.7-uT*.13))-.5)*1.4;
float a=abs(ns(q+uT*vec2(.16,.22))-ns(q*1.07+7.3-uT*vec2(.19,.12)));
float net=pow(1.-a,14.)+.5*pow(1.-a,4.);
return(uGlow*uHolo+uCool*mix(.25,.10,uWell))*net*reach*(1.+uStir*1.5);
}
vec3 struck(vec3 p,vec3 n){
if(uFlash<.01)return vec3(0.);
vec3 to=vec3(uStrike.x,8.9,uStrike.z)-p;
float d=length(to),a=max(dot(n,to/d),0.)*260./(d*d+12.);
if(p.y<7.6)a*=smoothstep(.12,.5,abs(length(p.xz+to.xz*(7.6-p.y)/to.y)-3.6));
return vec3(.72,.85,1.)*uFlash*a;
}
vec3 relit(vec3 stored,vec3 n,vec3 bumped){
stored.x*=tilt(n,bumped,mix(OCULUS,vec3(0.,TOP+4.,0.),uWell)-vP);
stored.y*=tilt(n,bumped,lampNear(vP)-vP);
if(uWell<.5)stored.z*=tilt(n,bumped,vec3(clamp(vP.x,-3.,3.),3.,0.)-vP);
return lightFrom(stored,vP)+struck(vP,bumped);
}
`,Tu=`
uniform float uRise[8];
float sunk(int k,float homeY,float tall){
return(homeY+tall*.5+.1)*(1.-smoothstep(.22,1.,uRise[k]));
}
`,Eu=`
vec3 working(float busy){
return mix(vec3(.62,.76,1.),vec3(1.,.74,.44),smoothstep(.6,.98,busy));
}
`,ed=`
varying vec4 vC;
void main(){
float a=smoothstep(.5,.12,length(gl_PointCoord-.5));
gl_FragColor=vec4(vC.rgb,1.)*vC.a*a;
}
`,td=`
varying vec4 vC;
void main(){
vec2 q=gl_PointCoord-.5;
float r=length(q);
if(r>.5)discard;
float shade=mix(.55+.45*smoothstep(.30,.46,r),1.1-r*.9-q.y*.35,vC.a);
gl_FragColor=vec4(vC.rgb*shade,smoothstep(.5,.38,r)*mix(.62,1.,vC.a));
}
`,nd=5.25,rd=nd*2,id=192,ad=rd/id,od=1/60,sd=3,cd=1.9,ld=(cd*od/ad)**2,ud=.24,dd=5,fd=.016,pd=.07,md=130,hd=.9,gd=Math.PI*nd**2/hd**2,_d=[5,9],vd=`
varying vec2 vU;
void main(){
vU=uv;
gl_Position=vec4(position.xy,0.,1.);
}
`,yd=`
varying vec2 vU;
uniform sampler2D tWater;
uniform vec4 uHand;
uniform vec3 uDrop;
uniform float uPush;
uniform vec3 uShower;
const float SIZE=${rd.toFixed(3)},E=1./${id}.;
float at(vec2 p,vec2 way,float here){
return length(p+way*SIZE)>${nd.toFixed(3)}?here:texture2D(tWater,vU+way).r;
}
float dent(float d,float r){d=d*d/(r*r);return(1.-d)*exp(-d);}
float luck(vec2 p){return fract(sin(dot(p+uShower.yz,vec2(12.9898,78.233)))*43758.5453);}
void main(){
vec2 p=(vU-.5)*SIZE,s=texture2D(tWater,vU).rg;
float around=at(p,vec2(E,0.),s.r)+at(p,vec2(-E,0.),s.r)+at(p,vec2(0.,E),s.r)+at(p,vec2(0.,-E),s.r);
float v=(s.g+(around-4.*s.r)*${ld.toFixed(5)})*.991;
float h=(s.r+v)*.9985;
vec2 a=p-uHand.xy,b=uHand.zw-uHand.xy;
float along=clamp(dot(a,b)/max(dot(b,b),1e-6),0.,1.);
h-=uPush*dent(length(a-b*along),${.17.toFixed(3)});
h-=uDrop.z*dent(length(p-uDrop.xy),${ud.toFixed(3)});
vec2 field=floor(p/${hd.toFixed(2)});
if(luck(field)<uShower.x){
vec2 hit=(field+.25+.5*vec2(luck(field+31.),luck(field+57.)))*${hd.toFixed(2)};
h-=${.011.toFixed(4)}*dent(length(p-hit),.09);
}
gl_FragColor=vec4(h,v,0.,1.);
}
`,bd=`
uniform sampler2D tWater;
float heightAt(vec2 p){
return texture2D(tWater,p/${rd.toFixed(3)} +.5).r*step(length(p),${5.1953125.toFixed(3)});
}
vec2 slopeAt(vec2 p){
const vec2 e=vec2(1./${id}.,0.);
vec2 u=p/${rd.toFixed(3)} +.5;
vec2 rise=vec2(
texture2D(tWater,u+e.xy).r-texture2D(tWater,u-e.xy).r,
texture2D(tWater,u+e.yx).r-texture2D(tWater,u-e.yx).r
)/${(2*ad).toFixed(5)};
return rise*smoothstep(${nd.toFixed(3)},${5.13.toFixed(3)},length(p));
}
`;function xd(e,t){let n=Math.min(1,(nd-ud*2)/Math.max(Math.hypot(e,t),1e-6));return[e*n,t*n]}var Sd=class{random;surface;unrest=0;rain=0;targets=[0,1].map(()=>new T(id,id,{type:t,format:Te,depthBuffer:!1}));quad;camera=new j(-1,1,1,-1,0,1);uniforms={tWater:{value:null},uHand:{value:new S},uDrop:{value:new z},uPush:{value:0},uShower:{value:new z}};drops=[];hand;last;owed=0;nextDrip=0;constructor(e){this.random=e,this.surface={value:this.targets[0].texture},this.quad=new v(new L(2,2),new R({uniforms:this.uniforms,vertexShader:vd,fragmentShader:yd,depthTest:!1,depthWrite:!1})),this.quad.frustumCulled=!1}compile(e){return e.setRenderTarget(this.targets[1]),e.compileAsync(this.quad,this.camera)}drop(e,t,n,r){let[i,a]=xd(e,t);this.drops.push({x:i,z:a,at:n,strength:r})}touch(e,t){this.hand=e===void 0||t===void 0||Math.hypot(e,t)>5.25?void 0:{x:e,z:t}}step(e,t,n){if(this.owed=Math.min(this.owed+n/od,sd),this.unrest=Math.max(this.unrest*Math.exp(-n*.9),this.rain*.6),t>this.nextDrip){let[e,n]=_d;if(this.nextDrip){let e=this.random()*Math.PI*2,n=Math.sqrt(this.random())*4.25;this.drop(Math.cos(e)*n,Math.sin(e)*n,t,.35)}this.nextDrip=t+e+this.random()*(n-e)}for(;this.owed>=1;this.owed--)this.advance(e,t,n)}advance(e,t,n){let{uniforms:r,hand:i,targets:a}=this,o=this.last??i;if(r.uPush.value=0,i&&o){let e=Math.min(1,Math.hypot(i.x-o.x,i.z-o.z)/n/dd);r.uHand.value.set(o.x,o.z,i.x,i.z),r.uPush.value=fd*e,this.unrest+=(1-this.unrest)*e*.05}this.last=i;let s=this.drops.findIndex(e=>e.at<=t),[c]=s<0?[]:this.drops.splice(s,1);r.uDrop.value.set(c?.x??0,c?.z??0,pd*(c?.strength??0)),c&&(this.unrest+=(1-this.unrest)*Math.min(1,c.strength*.4));let l=this.rain*md*od/gd;r.uShower.value.set(l,this.random()*50,this.random()*50),r.tWater.value=a[0].texture,e.setRenderTarget(a[1]),e.render(this.quad,this.camera),a.reverse(),this.surface.value=a[0].texture}},Cd=.35,wd=nd*2/cd+5,Td=4.9,Ed=`
uniform vec4 uShock[2];
uniform int uLying[2];
vec4 thrown(vec2 at,int k,float luck){
vec4 sum=vec4(0.);
for(int i=0;i<2;i++){
vec4 hit=uShock[i];
vec2 way=at-hit.xy;
float far=max(length(way),.01),t=hit.z-far/${cd.toFixed(2)} -luck*.14;
if(hit.w<=0.||t<=0.||(uLying[i]>>k&1)==0)continue;
float leap=hit.w*${3.3.toFixed(2)}*mix(.18,1.,luck*luck*luck)*pow(max(far,1.),-.3);
float whole=leap*${(2/Td).toFixed(4)},u=min(t,whole);
sum.y+=u*(leap- ${(Td/2).toFixed(3)}*u);
sum.xz+=way/far*leap*.16*(u/whole)*exp(-.8*(t-u));
sum.w=max(sum.w,hit.w*smoothstep(0.,.08,t)*exp(-2.4*t)*(.35+.65*luck));
}
return sum*smoothstep(${nd.toFixed(2)},${(nd-.3).toFixed(2)},length(at));
}
`,ef=class{rings;lying;constructor({uShock:e,uLying:t}){this.rings=e.value,this.lying=t.value}fall(e,t,n,r=1){let[i,a]=this.rings;this.set(i.w===0||a.w>0&&i.z>a.z?0:1,{x:e,z:t,since:0,lying:n},r)}step(e){for(let t of this.rings)t.z+=e,t.z>wd&&(t.w=0)}recall(e){this.rings.forEach((t,n)=>{let r=e[e.length-1-n];r&&r.since<wd?this.set(n,r,1):t.w=0})}set(e,{x:t,z:n,since:r,lying:i},a){this.rings[e].set(t,n,r-Cd,a),this.lying[e]=i.reduce((e,t)=>e|1<<t,0)}},tf=e=>Cd+e/cd,Q=(e,t)=>Array.from({length:e},(e,n)=>t(n));function nf(){return{uT:{value:0},uLines:{value:0},uWave:{value:0},uPulse:{value:99},uCool:{value:new z},uBeam:{value:new z},uWarm:{value:new z},uHolo:{value:0},uGlow:{value:new z(.75,.88,1)},uLightScale:{value:new z(1,1,1)},uWell:{value:0},uAt:{value:2},uNight:{value:1},uBeamSteps:{value:10},uStir:{value:0},uRain:{value:0},uSoaked:{value:0},uStill:{value:0},uFlash:{value:0},uStrike:{value:new S},uShock:{value:Q(2,()=>new S(0,0,0,0))},uLying:{value:Q(2,()=>0)},uBlaze:{value:new S(0,0,0,0)},uBlazeTint:{value:new z(1,.58,.24)},uTorch:{value:new S(0,0,-1,0)},uTorchAt:{value:new z},uPlan:{value:new S(0,0,0,0)},uMid:{value:Q(8,()=>new z)},uStand:{value:0},uBulk:{value:Q(8,()=>new z)},uN:{value:Q(8,()=>new S)},uC:{value:Q(8,()=>new z)},uRise:{value:Q(8,()=>1)},uKept:{value:Q(8,()=>new z(0,0,1))},uWhirl:{value:0},uBeat:{value:new z},uReach:{value:Q(8,()=>new S(0,1,0,0))},uEnds:{value:Q(10,()=>new z(99,99,0))},uF:{value:Q(10,()=>new z(0,0,1))},uOther:{value:new z},uMend:{value:Q(8,()=>0)},uAside:{value:Q(8,()=>new S)},uCopy:{value:Q(8,()=>new S)},uLost:{value:Q(8,()=>new n)},uCable:{value:Q(8,()=>0)},uBefore:{value:Q(8,()=>new z)},uAfter:{value:Q(8,()=>new z)},uBreak:{value:Q(8,()=>new S)},uPause:{value:Q(8,()=>new n(0,-1))},uIris:{value:new n(12,0)},uSear:{value:new n(-1,0)},uCharge:{value:Q(8,()=>0)},uTall:{value:Q(8,()=>0)},uLit:{value:Q(8,()=>1)},uOpen:{value:Q(8,()=>0)},uMains:{value:14},uLamps:{value:Q(14,()=>new n(1,0))},uDoors:{value:new S().setScalar(wn)},uDeep:{value:0},uNear:{value:0},uFiled:{value:0},uVeil:{value:0},uRush:{value:new z(.5,.5,0)},uAway:{value:0},uShade:{value:Q(8,()=>0)},uHandAt:{value:new z},uHandWay:{value:new z(0,0,-1)},uShown:{value:0},uMotion:{value:new n},uEmber:{value:new n(-1,-1)},uKnob:{value:new n},uSwap:{value:0},uParts:{value:rl()},uTower:{value:0},uCount:{value:1},uMix:{value:1},uForm:{value:0},uPx:{value:1}}}var rf={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendEquation:100},af=[.16,.52,.32],of=`
${Z}
${xu}
${Cs}
${il}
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
`;function sf(e){let t=U(11),n=new Float32Array(e*3),r=new Float32Array(e*2);for(let i=0;i<e;i++){let a=(i+.5)/e,o=a<af[0]?0:a<af[0]+af[1]?1:2,s=t()*Math.PI*2,c=o===1?Math.sqrt(t())*5.5:.35+t()*.95,l=o===0?[(t()-.5)*20,t()*10,11-t()*22]:[Math.cos(s)*c,o===1?t()*10.5:(t()-.5)*1.7,Math.sin(s)*c];n.set(l,i*3),r.set([o,t()],i*2)}return{position:n,kind:r}}function cf(e,t,n){let{position:r,kind:i}=sf(n),a=new V;a.setAttribute(`position`,new N(r,3)),a.setAttribute(`aKind`,new N(i,2));let o=new R({...rf,uniforms:{...e,tAir:{value:t.texture}},vertexShader:of,fragmentShader:ed}),s=new rt(a,o);return s.frustumCulled=!1,s}var lf=.28,uf=13,df=40;function ff(e,t,n,r=1){let i=Math.max(e.tall*1.55,e.wide*1.25/n)*r/(2*Math.tan(df*Math.PI/360))+e.wide/2,a=X+uf*Math.PI/180,[o,s]=[e.x+Math.sin(a)*i,e.z+Math.cos(a)*i],c=e.y+e.tall*.22,l=s/(s-e.z);return{turn:Math.atan2(o,s)*180/Math.PI,height:c,back:Math.hypot(o,s),look:c+(e.y-c)*l,fov:df,shift:t===`side`?.08:0,lift:.08,pan:o+(e.x-o)*l}}var pf=`
const vec2 OWN=vec2(${Math.cos(X).toFixed(5)},${Math.sin(X).toFixed(5)});
vec3 own(vec3 p){return vec3(p.x*OWN.x-p.z*OWN.y,p.y,p.x*OWN.y+p.z*OWN.x);}
`,mf=.1,hf=.05,gf=.3,_f=1.1,vf=e=>1+mf*Math.max(e-1,0);function yf(e,t,n){let r=t-e,i=n/_f*Math.max(1,Math.abs(r));return Math.abs(r)<=i?t:e+Math.sign(r)*i}function bf(e,t){let n=Math.floor(t),r=t-n,i=r*r*(3-2*r),a=n+i,o=vf(a)/a,s=e<n?1:i,c=e<n?0:gf*Math.sin(Math.PI*r),l=hf*Math.min(a-1,1);return[-.5+o*(e+s/2)+c,Math.max(o*s-l,0)]}function xf(e,t){let n=0;for(let r=2;r<=t;r++)e*(61+37*r)%1<1/r&&(n=r-1);return n}var Sf=`
vec2 storey(float i,float w){
float whole=floor(w),t=w-whole;
float grown=t*t*(3.-2.*t);
float all=whole+grown;
float tall=1.+ ${mf}*(all-1.);
float each=tall/all;
float own=i<whole?1.:grown;
float lift=i<whole?0.:${gf}*sin(3.14159*t);
float gap=${hf}*min(all-1.,1.);
return vec2(-.5+each*(i+own*.5)+lift,max(each*own-gap,0.));
}
float instanceOf(float seed,float n){
float mine=0.;
for(float m=2.;m<=n;m++)if(fract(seed*(61.+37.*m))<1./m)mine=m-1.;
return mine;
}
`,Cf=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},wf=.7;function Tf({down:e,standby:t},n,r,i){if(!Number.isFinite(e))return 0;let a=r<1&&e<=0?1-Cf((r-wf)/.30000000000000004):Cf((n-.15)/.45);return t>0?a*(1-Cf(i*2)):a}function Ef(e){return e.down>0?Math.max(0,1-e.down/bn(e)):1}function ep(e,t){let n=bn(e)-e.down;return e.instances+(t-e.instances)*Cf(n/_f)}var tp=`
${Z}
${Sf}
attribute float aOwner,aLevel,aInstance;
attribute vec4 aPatch,aBody;
uniform vec3 uC[8],uKept[8];
uniform float uMix,uForm,uAway,uTall[8],uCable[8];
varying vec3 vP,vN,vAt;
varying vec4 vPatch,vSeen;
${pf}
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
`,np=`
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
`,rp=class{mesh;constructor(e){this.mesh=new v(we(`position`,`normal`),new R({...rf,uniforms:e,vertexShader:tp,fragmentShader:np})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=2}},ip=[{out:1.87,y:7.68},{out:3.6,y:7.58}],ap=(ip[0].out+ip[1].out)/2,op=.62,sp=.24,cp=.07,lp=.3,up=26,dp=[.84,.94];function fp(e,t,n){let r=ip[Math.hypot(e.x,e.z)<ap?0:1],i=Math.atan2(e.x,e.z)+t*op/r.out;return n.set(Math.sin(i)*r.out,r.y,Math.cos(i)*r.out)}var pp=`

vec3 lampOver(vec3 aim,float side){
float outer=step(${ap.toFixed(3)},length(aim.xz));
float r=mix(${ip[0].out.toFixed(2)},${ip[1].out.toFixed(2)},outer);
float a=atan(aim.x,aim.z)+side*${op.toFixed(2)}/r;
return vec3(sin(a)*r,mix(${ip[0].y.toFixed(2)},${ip[1].y.toFixed(2)},outer),cos(a)*r);
}

const float HAND=${sp.toFixed(2)};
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
`,mp=new z,hp=new z;function gp(e,t,n,r){mp.subVectors(n,t),hp.subVectors(t,e.origin);let i=mp.lengthSq(),a=mp.dot(e.direction),o=mp.dot(hp),s=e.direction.dot(hp),c=O.clamp((a*s-o)/Math.max(i-a*a,1e-6),0,1);return e.at(Math.max(0,a*c+s),r),{along:c,gap:r.distanceTo(hp.copy(t).addScaledVector(mp,c))}}var _p=class{uniforms;lamp=new z;end=new z;at=new z;constructor(e){this.uniforms=e}step(e,t,n){let{uShade:r,uHandAt:i,uHandWay:a}=this.uniforms,{lamp:o,end:s,at:c}=this;if(n){let t=r.value.some(e=>e>0)?1-Math.exp(-e*up):1;i.value.copy(n.origin),a.value.lerp(n.direction,t).normalize()}r.value.forEach((r,i,a)=>{let l=t[i],u=0;if(n&&l.w>0){fp(l,0,o);let{along:e,gap:t}=gp(n,o,s.set(l.x,l.y,l.z),c);t<1.1&&(u=1-O.smoothstep(e,...dp))}let d=u>r?e/cp:e/lp;a[i]=r+O.clamp(u-r,-d,d)})}},vp={service:0,store:1,queue:2},yp=9;function bp(e,t,n,r=0){return{geometry:new ge(e,t,n),patch:(r,i)=>Math.abs(i.x)>.5?[r.z,r.y,n/2,t/2]:Math.abs(i.y)>.5?[r.x,r.z,e/2,n/2]:[r.x,r.y,e/2,t/2],level:e=>e.y/t+.5,offset:r,half:[e/2,t/2,n/2]}}function xp(e,t,n=!1){return{geometry:new me(e,e,t,48),patch:(n,r)=>Math.abs(r.y)>.5?[Math.hypot(n.x,n.z),0,e,yp]:[0,n.y,yp,t/2],level:r=>(n?-r.x/(2*e):r.y/t)+.5,half:n?[t/2,e,e]:[e,t/2,e]}}var Sp={service:()=>[bp(.9,.9,.9)],store:()=>[xp(.485,.9)],queue:()=>[xp(.255,1.5,!0)],client:()=>[bp(.79,1.04,.03)],device:()=>[-.36,0,.36].map(e=>bp(.25,.98,.26,e)),external:()=>[]},Cp=`
${Z}
${Tu}
${Sf}
attribute float aOwner,aLevel,aInstance;
attribute vec4 aPatch,aBody;
uniform vec3 uC[8];
uniform vec4 uAside[8],uCopy[8];
uniform float uMix,uForm,uAway,uLit[8],uTall[8],uCable[8],uOpen[8],uCharge[8];
varying vec3 vP,vN,vAt,vEye;
varying vec4 vPatch,vState,vBody;
varying float vLevel,vShow,vOpen,vId,vKept,vCharge;
${pf}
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
`,wp=`
${Z}
${il}
${Eu}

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

${pp}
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
`,Tp=class{mesh;constructor(e){this.mesh=new v(we(`position`,`normal`),new R({uniforms:e,vertexShader:Cp,fragmentShader:wp,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:201})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}};function Ep(e,t){let n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=new z,u=new z,d=new z(0,1,0),f=new z(0,0,1),p=e.nodes.map((e,n)=>({node:e,k:n,z:au(e,t).z})).sort((e,t)=>e.z-t.z);for(let{node:e,k:m}of p)for(let p of Sp[e.kind]()){let h=p.geometry.toNonIndexed(),g=h.getAttribute(`position`),_=h.getAttribute(`normal`);for(let h=0;h<g.count*e.max;h++){let v=h%g.count;s.push(Math.floor(h/g.count)),l.fromBufferAttribute(g,v),u.fromBufferAttribute(_,v),i.push(...p.patch(l,u)),a.push(p.level(l)),o.push(m),l.x+=p.offset??0,e.kind===`queue`&&(l.applyAxisAngle(f,-Math.PI/2),u.applyAxisAngle(f,-Math.PI/2)),l.applyAxisAngle(d,X).multiplyScalar(mu(t)),u.applyAxisAngle(d,X),c.push(...p.half.map(e=>e*mu(t)),vp[e.kind]??-1),n.push(l.x,l.y,l.z),r.push(u.x,u.y,u.z)}p.geometry.dispose(),h.dispose()}let m=new V,h=(e,t,n)=>m.setAttribute(e,new G(t,n));return h(`position`,n,3),h(`normal`,r,3),h(`aPatch`,i,4),h(`aBody`,c,4),h(`aLevel`,a,1),h(`aOwner`,o,1),h(`aInstance`,s,1),m.setIndex(function(e){let t=Array.from({length:e},(e,t)=>t);return[...t.map(e=>e-e%3+2-e%3),...t]}(n.length/3)),m}var em=()=>({at:new z,tint:new z(1,.58,.24),power:0}),tm={service:[.47,.46,.47],store:[.48,.46,.48],queue:[.76,.28,.28],client:[.42,.54,.11],device:[.5,.5,.2],external:[0,0,0]},nm=.95,rm={wide:1,side:.85,tall:.62},im=.045,am=.07,om=.05,[sm,cm]=[Math.cos(X),Math.sin(X)],lm=class{uniforms;still;power=0;at=new z;constructor(e,t){this.uniforms=e,this.still=t}step(e,t,n,r){let{uBlaze:i,uBlazeTint:a,uT:o}=this.uniforms,s=t.reduce((e,t)=>t.power>e.power?t:e),c=t=>1-Math.exp(-e*t);if(s.power>0){let e=this.power<.03?1:c(s.pace??5);this.at.lerp(s.at,e),a.value.lerp(s.tint,e)}this.power+=(s.power*rm[r]-this.power)*c(s.pace??4),this.power<.004&&s.power===0&&(this.power=0);let{x:l,y:u,z:d}=this.at,f=this.still?0:o.value,p=(e,t)=>im*Math.sin(f*e)*Math.sin(f*t+e),m=1+am*Math.sin(f*9.1)*Math.sin(f*5.3);i.value.set(l+p(6.7,10.9),u+p(8.3,4.1),d-nm+p(5.9,9.7),0),i.value.w=this.power*m;let{uTorch:h,uSoaked:g}=this.uniforms;(this.power>0||h.value.w>0||g.value>0)&&this.arrange(n,r)}arrange({def:e,nodes:t},n){let{uBulk:r,uMid:i,uStand:a,uC:o,uN:s,uRise:c,uCable:l}=this.uniforms,u=mu(n),d=0;e.nodes.forEach((e,n)=>{let{y:a,w:f}=s.value[n],p=t[e.id].down>0?1-a:c.value[n],m=u*p*(1-l.value[n]),h=vf(f),[g,_,v]=tm[e.kind];if(_*m*h<om)return;r.value[d].set(1/(g*m),1/(_*m*h),1/(v*m));let{x:y,y:b,z:x}=o.value[n],S=b+_*u*(h-1);i.value[d++].set(y*sm-x*cm,S,y*cm+x*sm)}),a.value=d}},um=3,dm=2.8,fm=1.5,pm=nd-.55,mm=.24,hm=1.35,gm=`
uniform float uWhirl;
vec3 whirl(vec4 seed,out float core){
float u=fract(seed.x*53.+uT*${(1/26).toFixed(4)}*mix(.75,1.25,seed.y));
float r=mix(${pm.toFixed(2)},.10,pow(u,.85));
float off=fract(seed.z*71.)+fract(seed.w*97.)-1.;
core=1.-abs(off);
off*=fract(seed.y*13.)<.17?2.1:mix(.62,.85,u);
float a=floor(fract(seed.y*29.)*3.)*2.0944+off- ${hm.toFixed(2)}*log(r/${pm.toFixed(2)})+uT*${mm.toFixed(2)};
return vec3(cos(a)*r,sin(a)*r,u);
}
vec2 whirlSlope(vec2 p){
float r=max(length(p),.02),a=atan(p.y,p.x);
vec2 out1=p/r,around=vec2(-out1.y,out1.x);
float ridge=-sin(3.*(a+ ${hm.toFixed(2)}*log(r/${pm.toFixed(2)})-uT*${mm.toFixed(2)}));
float hollow=r*exp(-r*r*1.1);
return uWhirl*smoothstep(${nd.toFixed(2)},${(nd-.9).toFixed(2)},r)
*((around+out1*${hm.toFixed(2)})*ridge*.085/max(r,.7)+out1*hollow*.55);
}
`,_m=e=>e.nodes.filter(e=>e.kind===`service`||e.kind===`store`),vm=e=>Math.max(um,Math.ceil(_m(e).length/2)),ym=e=>e*e*(3-2*e),bm=(e,t,n)=>t?Math.min(1,e+n/dm):Math.max(-.5/dm,e-n/fm);function xm(e,t,n){let r=new Set(_m(e).map(e=>e.id)),i=[...t.falls.map(e=>({...e,by:1})),...t.returns.map(e=>({...e,by:-1}))].filter(e=>r.has(e.id)&&e.at<n).sort((e,t)=>e.at-t.at),[a,o,s]=[-.5/dm,0,0];for(let{at:t,by:r}of[...i,{at:n,by:0}])a=bm(a,o>=vm(e),t-s),o+=r,s=t;return a}var Sm=class{uniforms;way=-1;there=!1;fire=em();constructor(e){this.uniforms=e,this.fire.at.set(0,.55,0),this.fire.tint.set(1,.4,.13)}get level(){return this.uniforms.uWhirl.value}clear(){this.way=-1,this.there=!1,this.uniforms.uWhirl.value=this.fire.power=0}step(e,{def:t,nodes:n},r){let i=_m(t).filter(({id:e})=>n[e].down>0&&n[e].standby<=0).length>=vm(t);this.way=r?xm(t,r.incident,r.at):bm(this.way,i,e);let a=this.there&&!i&&this.way>.5;this.there=i;let o=ym(Math.max(0,this.way));return this.uniforms.uWhirl.value=o,this.fire.power=o*.85,a}},Cm=5.6,wm=1.04,Tm=.34,Em=1.35,eh=1,th=.55,nh=.55,rh=.5,ih=`
uniform vec3 uBeat;
float beatAt(float t){
float first=uBeat.x-t;
if(uBeat.z>0.)first=mod(first,uBeat.z);
vec2 since=vec2(first,first- ${Tm.toFixed(2)});
vec2 glow=smoothstep(vec2(0.),vec2(.06),since)*exp(-5.5*max(since,0.));
return uBeat.y*(glow.x+.6*glow.y);
}
`,ah=`
float wakes(vec4 reach,float far){return reach.y*beatAt(reach.x+far*${(1/2.6).toFixed(3)});}
float passing(vec4 reach,float s){
float way=reach.z<0.?-s:s;
return(way>0.?reach.y:1.)*beatAt(reach.x+way*${(wm/Cm).toFixed(4)} +(way>0.?abs(reach.z):0.));
}
vec2 stuck(vec4 reach){
if(reach.w<=0.)return vec2(0.);
float hold=max(abs(reach.z),.01),since=uBeat.x-reach.x;
if(uBeat.z>0.)since=mod(since,uBeat.z);
float dies=step(reach.y,0.),rise=clamp(since/hold,0.,1.);
return vec2(step(0.,since)*rise*rise*exp(-mix(9.,3.5,dies)*max(since-hold,0.))*reach.w,dies);
}
`,oh=`
float along(vec3 ends,vec3 a,vec3 b,float t){
float whole=distance(a,b)*${(wm/Cm).toFixed(4)};
return ends.z*beatAt(min(ends.x+t*whole,ends.y+(1.-t)*whole));
}
`,sh=e=>!e.bypassed||e.breaker?0:e.backoff?.5:1;function ch(e,t,n,r=[]){let i=new Map(e.nodes.map((e,t)=>[e.id,t])),a=e.nodes.map((e,t)=>t===n?0:1/0),o=e.nodes.map(()=>-1),s=e.links.map(e=>{let[n,r]=[i.get(e.from),i.get(e.to)],[a,o]=[t[n],t[r]];return[n,r,Math.hypot(a.x-o.x,a.y-o.y,a.z-o.z)*wm/Cm]});for(let t of[!1,!0]){let n=a.map(e=>t&&e<1/0);for(let i=1;i<e.nodes.length;i++)for(let[e,i,c]of s)for(let[s,l]of t?[[e,i],[i,e]]:[[e,i]]){let e=a[s]+(r[s]??0)+c;n[l]||e>=a[l]||(a[l]=e,o[l]=s)}}return{reach:a,from:o}}function lh({uReach:e,uEnds:t,uC:n},{def:r,nodes:i},a){let o=r.nodes.map(({id:e})=>sh(i[e])),s=o.map(e=>e*nh),{reach:c,from:l}=ch(r,n.value,a,s),u=c.map((e,t)=>e+s[t]),d=r.nodes.map((e,t)=>{let n=[];for(let e=t;e>=0;e=l[e])o[e]>0&&n.push(e);return n}),f=d.map(e=>e.reduce((e,t)=>e*(1-rh*o[t]),1)),p=new Map(r.nodes.map((e,t)=>[e.id,t]));r.nodes.forEach(({id:t},n)=>{let i=l[n]>=0&&!r.links.some(e=>e.to===t&&p.get(e.from)===l[n]);e.value[n].set(c[n],f[n],i?-s[n]:s[n],o[n])});let m=[];return t.value.forEach((e,t)=>{let n=r.links[t];if(!n)return void e.set(99,99,0);let[i,a]=[p.get(n.from),p.get(n.to)],o=m[t]=l[i]===a?a:i;e.set(o===i?u[i]:99,o===a?u[a]:99,f[o])}),{reach:c,leaves:u,from:l,force:f,behind:d,enters:m}}function uh(e,t,n){let r=[...e.map(e=>({...e,up:!1})),...t.map(e=>({...e,up:!0}))].filter(e=>e.at<=n).sort((e,t)=>e.at-t.at||+e.up-t.up),[i,a]=[new Set,new Set],o=[],s=0;for(let{id:e,at:t,up:n}of r)n?(i.delete(e),o.push(e),s=t):(i.size===0&&(a.clear(),o=[]),i.add(e),a.add(e),o=o.filter(t=>t!==e));if(a.size!==0)return{fallen:a,...i.size===0&&{whole:{first:o[0],at:s}}}}var dh=class{uniforms;fire={...em(),pace:16};beating=!1;falls=[];returns=[];down=new Set;clock=0;now;since=-1/0;reach=new Map;way=[];lasts=0;shown;constructor(e){this.uniforms=e,this.fire.tint.set(.36,.57,.84)}clear(){this.rest(),this.down.clear(),this.reach.clear(),this.shown=void 0}rest(){this.falls.length=this.returns.length=0,this.now=void 0,this.since=-1/0,this.quiet()}quiet(){this.beating&&this.uniforms.uBeat.value.set(0,0,0),this.beating=!1,this.fire.power=0}leave({incident:e,at:t}){if(!(this.falls.length>0)){if(!this.beating)return this.rest();this.falls.push(...e.falls),this.returns.push(...e.returns),this.clock=t}}get busy(){return this.falls.length>0||this.shown!==void 0}asleep(e){return this.now?.fallen.has(e)?!(this.since>=(this.reach.get(e)??1/0)):!1}step(e,t,n,r){let{def:i}=t;if(n||(this.shown&&this.leave(this.shown),this.watch(e,t)),this.shown=n,!n&&this.falls.length===0)return!1;let a=n?n.at:this.clock,[o,s]=n?[n.incident.falls,n.incident.returns]:[this.falls,this.returns];this.now=uh(o,s,a);let{uBeat:c}=this.uniforms,l=this.since,u=this.now?.whole;if(this.since=u?a-u.at-Em:-1/0,!u||this.since<0)return this.quiet(),!1;if((l<0||n)&&this.plan(t,i.nodes.findIndex(e=>e.id===u.first)),this.since>this.lasts+Tm+eh)return n?this.quiet():this.rest(),!1;let d=this.now.fallen.size>=vm(i),f=d?1:th;c.value.set(this.since,f,0),this.beating=!0,this.carry(f);let p=Math.max(l,-1e-6);return i.nodes.forEach(({id:e},t)=>{let n=this.reach.get(e);p<n&&n<=this.since&&r(t,f)}),d&&p<this.lasts&&this.lasts<=this.since}watch(e,{def:t,nodes:n}){this.clock+=e;for(let{id:e}of t.nodes){let t=n[e].down>0;t!==this.down.has(e)&&(t?this.down.add(e):this.down.delete(e),(t?this.falls:this.returns).push({id:e,at:this.clock}))}}plan(e,t){let{reach:n,from:r}=lh(this.uniforms,e,t);e.def.nodes.forEach(({id:e},t)=>this.reach.set(e,n[t])),this.lasts=Math.max(...n),this.way=[];for(let e=n.indexOf(this.lasts);e>=0;e=r[e])this.way.unshift(e)}carry(e){let{way:t,since:n,lasts:r,fire:i}=this,{uReach:a,uC:o}=this.uniforms,[s,c]=[a.value,o.value],l=t.findIndex(e=>s[e].x>n),u=t.at(l),d=t[Math.max(0,(l<0?t.length:l)-1)],[f,p]=[s[d].x+Math.abs(s[d].z),s[u].x],m=l<0?1:Math.max(0,(n-f)/(p-f));i.at.lerpVectors(c[d],c[u],m),i.power=e*Math.min(1,n/.08)*Math.exp(-3*Math.max(0,n-r))}},fh=.8,ph=.55,mh=[1.1,.85,1.35,.6],hh=[0,.25,-.25,.5],gh=.62,_h=.6,vh=1.5,yh=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function bh({down:e,standby:t}){if(t===0)return{beside:0,lying:0};if(t<0)return{beside:yh(1-(9-e)/fh),lying:1};let n=yh(t/mn),r=1-Math.exp(-3*(9-t));return{beside:Math.min(n,yh(1-e/vn)),lying:Math.min(n,r)}}var xh=e=>_h*(1-Math.exp(-Math.max(0,e-cn)/vh)),Sh=.4;function Ch({lag:e,lost:t}){let n=xh(t);if(n===0)return{gone:n,way:0,missing:0};let r=1-(e-cn)/(t-cn);return{gone:n,way:r,missing:n*Math.min(1,(1-r)/.6)}}function wh(e,t,n){let r=mu(n)*fu.store,i=au(e.nodes.find(e=>e.id===t),n),a=e.nodes.filter(e=>e.id!==t).map(e=>au(e,n)),o=Math.max(Math.abs(i.x),...a.map(e=>Math.abs(e.x))),s=Math.max(i.y,...a.map(e=>e.y)),c=(e,t)=>{let n=0;for(let o of a){let a=2*gh*r-Math.abs(i.x+e-o.x),s=1.6*r-Math.abs(i.y+t-o.y);n+=Math.max(0,a)*Math.max(0,s)}return n+Math.max(0,Math.abs(i.x+e)-o)+Math.max(0,i.y+t-s)*.3},l={x:0,y:0,cost:1/0};for(let e of mh)for(let t of hh)for(let n of[1,-1]){let[i,a]=[n*e*r,t*r],o=c(i,a);o<l.cost-.01&&(l={x:i,y:a,cost:o})}return{x:l.x,y:l.y}}var Th=`
${Z}
${Cs}
${Eu}
${Tu}
${pp}
${Sf}
${il}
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
${nl}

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

${bd}
${gm}
${Ed}
${ih}
${ah}
uniform vec4 uReach[8];
vec3 arc(vec3 a,vec3 b,float t){return mix(a,b,t)+vec3(0.,.22,.5)*sin(t*3.1416);}
void main(){
vec3 spot=position*REACH,start=aFrom*REACH,rest0=aRest0*REACH,rest1=aRest1*REACH;
int k=gl_VertexID % int(uCount);
vec4 s=uN[k],aside=uAside[k];
vec3 c=uC[k],first=c-vec3(aside.xy,${ph.toFixed(2)}*aside.w);
vec3 rd=aSeed.xyz-.5;
vec3 l=spot-first;
bool wreck=aside.z>0.&&fract(aSeed.z*31.)<.3;
float gone=uLost[k].x,newest=l.y/max(uTall[k],.01)+.5+(aSeed.x-.5)*.22-1.+gone;
bool lost=!wreck&&aside.z>0.&&gone>.02&&newest>0.;
float home=lost?clamp((uLost[k].y-(newest/(gone+.11)*.88+aSeed.w*.12)*${(1-Sh).toFixed(2)})/${Sh.toFixed(2)},0.,1.):0.;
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
vec3 beside=vec3(uCopy[k].xy,${ph.toFixed(2)}),at;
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
`,Eh=`
${Cs}
${il}
${ih}
${oh}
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
`,eg=(e,t,n)=>Float32Array.from({length:t*n},e);function tg(e,t,n,r=!1){let i=new V;for(let[t,n]of Object.entries(e))i.setAttribute(t,n);let a=new R({...r?{alphaToCoverage:!0}:rf,uniforms:n,vertexShader:t,fragmentShader:r?td:ed}),o=new rt(i,a);return o.frustumCulled=!1,o}var ng=e=>new N(e,4,!0),rg=class{uniforms;group=new ye;dust;shells;outline;random=U(7);seeds;bodies=new Map;dots;to;knobs=[];starts=Q(10,()=>new z);ends=Q(10,()=>new z);def;homes=[];berths=[];constructor(e,t,n,r,i){this.uniforms=e;let{random:a}=this,o=n.particles;this.seeds=new Uint16Array(o*4);for(let e=0;e<o*4;e++)this.seeds[e]=a()*65535;this.to=ng(new Int16Array(o*4));let s={...e,tAir:{value:t.texture}},c=tg({position:this.to,aFrom:this.to,aRest0:this.to,aFacing0:this.to,aRest1:this.to,aFacing1:this.to,aSeed:new N(this.seeds,4,!0)},Th,{...s,uSize:{value:r},tWater:i},!0);this.dots=c.geometry;let l=tg({position:new N(eg(a,n.packets,3),3),aLink:new N(Float32Array.from({length:n.packets},(e,t)=>t%10),1)},Eh,{...s,uA:{value:this.starts},uB:{value:this.ends}});this.dust=cf(e,t,n.dust),this.shells=new Tp(e),this.outline=new rp(e),l.renderOrder=this.dust.renderOrder=2,this.group.add(c,this.shells.mesh,this.outline.mesh,l,this.dust)}place(e,{info:t,rest:n,facing:r}){this.fill(`aRest${e}`,n,ng),this.fill(`aFacing${e}`,r,e=>new N(e,4)),this.knobs[e]=t.knob,this.uniforms.uKnob.value.setComponent(e,an(t.knob)),this.uniforms.uMotion.value.setComponent(e,bc.indexOf(t.motion)),this.uniforms.uEmber.value.setComponent(e,t.warm?t.parts.indexOf(t.warm):-1)}fill(e,t,n){let r=this.dots.getAttribute(e);r===this.to?this.dots.setAttribute(e,n(t)):(r.array=t,r.needsUpdate=!0)}turn(e,t){let{value:n}=this.uniforms.uKnob;n.set(gn(n.x,this.knobs[0],t,e),gn(n.y,this.knobs[1],t,e))}leave(){let e=this.to.array,t=this.dots.getAttribute(`aFrom`).array,n=t===e?e.slice():t;n.set(e);let r=this.def.nodes.length,{uN:i,uC:a,uTall:o}=this.uniforms,s=i.value.map(({w:e},t)=>{let n=Math.round(e);return{whole:n,layers:Array.from({length:n},(e,t)=>bf(t,n)),y:a.value[t].y,tall:o.value[t]}});for(let t=0;t<e.length/4;t++){let{whole:i,layers:a,y:o,tall:c}=s[t%r];if(i<2)continue;let[l,u]=a[xf(this.seeds[t*4+1]/65535,i)];n[t*4+1]=nu(o+l*c+(ru(e[t*4+1])-o)*u)}this.fill(`aFrom`,n,ng)}get flow(){return this.uniforms.uF.value}get empty(){return!this.def}prepare(e,t){let n=this.bodies.get(e.slug);if(n?.layout===t)return n;n?.glass.dispose();let r=this.seeds.length/4,i=new Int16Array(r*4);hu(e,t,this.random,i);let a={layout:t,to:i,glass:Ep(e,t)};return this.bodies.set(e.slug,a),a}stand(e){let t=this.uniforms.uAside.value[e],n=this.homes[e],r=this.berths[e],i=r.x*t.w,a=r.y*t.w;if(i===t.x&&a===t.y)return;t.x=i,t.y=a;let o=this.uniforms.uC.value[e];o.set(n.x+i,n.y+a,n.z+ph*t.w);let{id:s}=this.def.nodes[e];this.def.links.forEach(({from:e,to:t},n)=>{e===s&&this.starts[n].copy(o),t===s&&this.ends[n].copy(o)})}detour(e,t,n){return this.starts[9].copy(e),this.ends[9].copy(t),this.flow[9].y=2+n,this.flow[9]}set keeping(e){this.outline.mesh.visible=e}show(e,t,n){if(e.nodes.length>8||e.links.length>=10)throw Error(`${e.slug} is too big for the hall`);let{to:r,glass:i}=this.prepare(e,t);n&&this.leave(),this.to.array=r,this.to.needsUpdate=!0,this.shells.mesh.geometry=this.outline.mesh.geometry=i;let a=new Map(e.nodes.map(e=>[e.id,au(e,t)]));this.def=e,this.homes=[...a.values()],this.berths=e.nodes.map(n=>wh(e,n.id,t)),this.uniforms.uCount.value=e.nodes.length,e.nodes.forEach((n,r)=>{this.uniforms.uC.value[r].copy(a.get(n.id)),this.uniforms.uN.value[r].set(0,0,0,n.min),this.uniforms.uRise.value[r]=1,this.uniforms.uKept.value[r].set(0,0,n.min),this.uniforms.uAside.value[r].set(0,0,0,0),this.uniforms.uCopy.value[r].set(this.berths[r].x,this.berths[r].y,0,0),this.uniforms.uTall.value[r]=fu[n.kind]*mu(t),this.uniforms.uCable.value[r]=0,this.uniforms.uBreak.value[r].set(0,0,0,0),this.uniforms.uPause.value[r].set(0,-1),n.kind===`queue`&&(this.uniforms.uBefore.value[r].copy(a.get(e.links.find(e=>e.to===n.id).from)),this.uniforms.uAfter.value[r].copy(a.get(e.links.find(e=>e.from===n.id).to)))});for(let t=0;t<10;t++){let n=e.links[t];this.starts[t].copy(n?a.get(n.from):this.ends[t].set(0,0,0)),n&&this.ends[t].copy(a.get(n.to)),this.flow[t].set(0,+!!n?.async,this.flow[t].z)}}},ig=.35,ag=.17,og=3,sg=1.2,cg=.12;function lg(e){if(e<0||e>sg)return 0;let t=e>ag?.7*Math.exp((ag-e)/.09):0;return Math.exp(-e/.06)+t+.16*Math.exp(-e/.35)}var ug=new z(1.5,1.85,2.5),dg=6,fg=`
vec2 jag(float t,float n){
float i=floor(t),f=t-i;
return mix(vec2(h1(vec2(i,n)),h1(vec2(i,n+5.3))),vec2(h1(vec2(i+1.,n)),h1(vec2(i+1.,n+5.3))),f)-.5;
}
`,pg=`
${Z}
${fg}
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
if(branch>${dg}.-.5){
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
float pixel=length(eye)/uPx,thin=branch<.5?1.:branch>${dg}.-.5?.7:.55*(1.-t);
vec3 side=normalize(cross(ahead,eye)+1e-5);
p+=side*position.y*max(.16*thin,pixel*2.5);
vAcross=position.y;
vThin=thin;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,mg=`
uniform float uBolt;
varying float vAcross,vThin;
void main(){
float r=abs(vAcross),core=smoothstep(.22,.04,r)*9.+pow(1.-r,3.)*.9;
gl_FragColor=vec4(vec3(.74,.86,1.)*core*vThin,core)*uBolt;
}
`,hg=class{uniforms;mesh;since=1/0;bolt={value:0};faint=!1;constructor(e){this.uniforms=e;let t=[],n=[];for(let e=0;e<=dg;e++){let r=e?18:72;for(let i=0;i<=r;i++){let a=t.length/3;t.push(i/r,-1,e,i/r,1,e),i<r&&n.push(a,a+1,a+2,a+1,a+3,a+2)}}let r=new V;r.setAttribute(`position`,new G(t,3)),r.setIndex(n),this.mesh=new v(r,new R({...rf,uniforms:{...e,uBolt:this.bolt},vertexShader:pg,fragmentShader:mg,side:2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.visible=!1}strike({x:e,y:t,z:n}){let{uRain:r,uStrike:i,uT:a}=this.uniforms;return r.value<.35||this.since<og?!1:(i.value.set(e,t,n,a.value*7.3%97),this.since=0,this.faint=!1,!0)}hold(e,t){let{uRain:n,uStrike:r}=this.uniforms,i=e!==void 0&&n.value>=.35;if(this.since=i?t:1/0,this.faint=!0,!i)return!1;let{x:a,y:o,z:s}=e;return(r.value.x!==a||r.value.z!==s)&&r.value.set(a,o,s,7.3),!0}step(e){let t=lg(this.since);this.bolt.value=t,this.uniforms.uFlash.value=this.faint?t*cg:t,this.mesh.visible=t>.03,this.since+=e}},gg=14,_g=.62,vg=.5,yg=.9,bg=4,xg=30,Sg=1.6,Cg=2.1,wg=new Set([`service`,`store`,`queue`]),[Tg,Eg]=[Math.cos(X),Math.sin(X)],e_=(e,t,n)=>{let r=O.clamp((e-t)/(n-t),0,1);return r*r*(3-2*r)},t_=(e,t,n)=>e_(e,ig*.8,.85)*Math.min(1,vg*e_(t,_g,1)+.5*e_(n,0,.55)),n_=`
${Z}
${fg}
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
`,r_=`
varying float vAcross,vLight;
void main(){
float r=abs(vAcross),core=smoothstep(.45,.1,r)*2.6+pow(1.-r,2.)*.55;
gl_FragColor=vec4(mix(vec3(.34,.44,1.),vec3(.80,.87,1.),smoothstep(.6,.1,r))*core*vLight,core*vLight);
}
`,i_=`
vec3 facing(vec3 v){return vec3(v.x*${Tg.toFixed(4)} -v.z*${Eg.toFixed(4)},v.y,v.x*${Eg.toFixed(4)} +v.z*${Tg.toFixed(4)});}
vec3 back(vec3 v){return vec3(v.x*${Tg.toFixed(4)} +v.z*${Eg.toFixed(4)},v.y,v.z*${Tg.toFixed(4)} -v.x*${Eg.toFixed(4)});}
`,a_=class{uniforms;mesh;fire=em();slots=Q(3,()=>-1);bodies=Q(3,()=>new S);halves=Q(3,()=>new S(1,1,1,0));hand=new S;held={value:0};plane=new e;middle=new z;spot=new z;constructor(e){this.uniforms=e;let t=[],n=[];for(let e=0;e<33;e++)for(let r=0;r<=gg;r++){let i=t.length/3;t.push(r/gg,-1,e,r/gg,1,e),r<gg&&n.push(i,i+1,i+2,i+1,i+3,i+2)}let r=new V;r.setAttribute(`position`,new G(t,3)),r.setIndex(n),this.mesh=new v(r,new R({...rf,uniforms:{...e,uBody:{value:this.bodies},uHalf:{value:this.halves},uHand:{value:this.hand},uHeld:this.held},vertexShader:i_+n_,fragmentShader:r_,side:2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.visible=!1,this.fire.tint.set(.46,.6,1)}clear(){this.slots.fill(-1),this.uniforms.uCharge.value.fill(0),this.fire.power=0,this.mesh.visible=!1}step(e,{def:t},n,r,i){let{uCharge:a,uN:o,uRain:s,uForm:c,uAway:l,uRise:u,uCable:d}=this.uniforms,f=a.value,p=c.value*(1-l.value),m=!1;t.nodes.forEach((t,n)=>{let{x:i,y:a,z:c}=o.value[n],l=wg.has(t.kind)&&r>Sg&&u.value[n]===1?t_(s.value,i,c)*p*Math.max(0,1-4*a)*(1-d.value[n]):0,h=r<=Sg?xg:l>f[n]?yg:bg;f[n]+=(l-f[n])*(1-Math.exp(-e*h)),l===0&&f[n]<.004&&(f[n]=0),m||=f[n]>0}),this.mesh.visible=m,this.fire.power=0,this.hand.w=0,m&&this.arrange(t.nodes,n,i)}arrange(e,t,n){let{slots:r,bodies:i,halves:a,hand:o,middle:s,fire:c}=this,{uCharge:l,uC:u,uN:d}=this.uniforms,f=l.value;r.forEach((e,t)=>{(e<0||!f[e])&&(r[t]=-1)});for(let e=r.indexOf(-1);e>=0;e=r.indexOf(-1)){let t=-1;if(f.forEach((e,n)=>{e>(f[t]??0)&&!r.includes(n)&&(t=n)}),t<0)break;r[e]=t}let p=mu(t);r.forEach((t,r)=>{let l=i[r];if(l.w=0,t<0)return;let{kind:m}=e[t],[h,g,_]=tm[m],v=vf(d.value[t].w),{x:y,y:b,z:x}=u.value[t];s.set(y,b+g*p*(v-1),x),l.set(s.x,s.y,s.z,f[t]);let S=a[r];if(S.set(h*p,g*p*v,_*p,Number(m===`store`)),l.w*l.w*.4>c.power&&(c.power=l.w*l.w*.4,c.at.copy(s)),!n)return;let C=S.x*1.15;if(this.plane.setFromNormalAndCoplanarPoint(n.direction,s),this.plane.constant+=C,!n.intersectPlane(this.plane,this.spot))return;let w=Math.sqrt(this.spot.distanceToSquared(s)-C*C)-S.x,T=Math.sqrt(l.w)*(1-e_(w,Cg*.55,Cg));T<=o.w||(o.set(this.spot.x,this.spot.y,this.spot.z,T),this.held.value=r)})}},o_=12,s_=`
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
`,c_=`
varying vec4 vC;
varying float vAcross;
void main(){
float a=1.-vAcross*vAcross;
gl_FragColor=vC*a*a;
}
`;function l_(e,t,n,r){let i=new x,a=[],o=[];for(let e=0;e<=o_;e++){a.push(e/o_,-1,0,e/o_,1,0);let t=e*2;e<o_&&o.push(t,t+1,t+2,t+1,t+3,t+2)}i.setAttribute(`position`,new G(a,3)),i.setIndex(o),i.setAttribute(`aOwn`,t),i.instanceCount=e;let s=new v(i,new R({...rf,uniforms:r,vertexShader:n,fragmentShader:c_,side:2}));return s.frustumCulled=!1,s.renderOrder=2,s.visible=!1,s}var u_=`
${s_}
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
`,d_=class{mesh;much={value:0};gate=new z;constructor(e,t){let n=U(67),r=Float32Array.from({length:t*2},(e,t)=>t%2?n():t/2);this.mesh=l_(t,new ve(r,2),u_,{uPx:e.uPx,uT:e.uT,uMuch:this.much,uGate:{value:this.gate}})}step(e,t){let{much:n}=this;return t&&this.gate.copy(t),n.value+=(Number(!!t)-n.value)*(1-Math.exp(-e*(t?.7:3))),!t&&n.value<.01&&(n.value=0),this.mesh.visible=n.value>0,n.value}},f_=`
${bu}
${wu}
${bd}
${gm}
${fn}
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
float r=length(p),water=step(r,${(nd+.05).toFixed(2)});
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
`,p_=15.2,m_=.07;function h_(e,t){let n=-1;for(let r=0;r<24;r++){let i=r/24*Math.PI*2,a=p_/Math.cos(Math.PI/24);t.set(Math.sin(i)*a,0,Math.cos(i)*a).applyMatrix4(e.matrixWorldInverse),t.z>-e.near||(n=Math.max(n,t.applyMatrix4(e.projectionMatrix).y))}return Math.min(1,Math.max(0,n*.5+.5+m_))}var g_=2.1,__=new f().makeScale(1,-1,1),v_=class{uniforms;mesh;water=new Sd(U(5));target=new T(4,4,{type:t,generateMipmaps:!0,minFilter:ut});mirror=new E;resolution=new n(1,1);scratch=new z;scale=1;finer=1;material;constructor(e,t){this.uniforms=e,this.mirror.matrixAutoUpdate=!1,this.mirror.matrixWorldAutoUpdate=!1,this.material=new R({uniforms:{...e,...t.textures,tReflection:{value:this.target.texture},uRes:{value:this.resolution},tWater:this.water.surface},side:2,vertexShader:Cu(),fragmentShader:f_}),this.mesh=new v(t.parts.floor,this.material)}wear({parts:e,textures:t}){this.mesh.geometry!==e.floor&&(this.mesh.geometry=e.floor,Object.assign(this.material.uniforms,t),this.material.uniformsNeedUpdate=!0)}resize(e,t,n){this.scale=n,this.resolution.set(e,t),this.fit()}set close(e){let t=e?g_:1;t!==this.finer&&(this.finer=t,this.fit())}fit(){let{x:e,y:t}=this.resolution,n=this.scale*this.finer;this.target.setSize(Math.max(2,Math.floor(e*n)),Math.max(2,Math.floor(t*n)))}prime(e,t,n){t!==this.mesh&&(e.setRenderTarget(this.target),e.render(t,n))}reflect(e,t,n,r){let{mirror:i,uniforms:a}=this;i.matrixWorld.multiplyMatrices(__,n.matrixWorld),i.matrixWorldInverse.multiplyMatrices(n.matrixWorldInverse,__),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrixInverse.copy(n.projectionMatrixInverse),i.layers.mask=n.layers.mask;let o=a.uPx.value;a.uPx.value=o*this.scale*this.finer;let s=[this.mesh,...r].filter(e=>e.visible);for(let e of s)e.visible=!1;let{target:c}=this;c.scissorTest=!0,c.scissor.set(0,0,c.width,Math.ceil(c.height*h_(n,this.scratch))),e.setRenderTarget(c),e.render(t,i);for(let e of s)e.visible=!0;a.uPx.value=o}},y_={wide:[.52,.37],tall:[.7,.27],side:[.64,.3]},b_=1.6,x_=5.2,S_=.17,C_=.45,w_=e=>1-Math.exp(-e/b_),T_=`
uniform vec3 uFrom[3],uTo[3];
uniform vec3 uGate[3];
uniform vec2 uPlace;
uniform float uT,uPx;
vec3 arc(vec3 a,vec3 b,float t){return mix(a,b,t)+vec3(0.,.22,.5)*sin(t*3.1416);}
`,E_=`
attribute float aDoor;
${T_}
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
`,e1=`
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
`,t1=`
${s_}
${T_}
attribute vec2 aOwn;
const float COMES=.32,LIFE=2.9;
vec3 start,speed,a,b;
vec3 way(float t){
if(t<COMES)return arc(a,b,uPlace.x*max(t,0.)/COMES);
t-=COMES;
vec3 p=start+speed*t-vec3(0.,${(x_/2).toFixed(2)}*t*t,0.);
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
float lands=(speed.y+sqrt(speed.y*speed.y+ ${(x_*2).toFixed(1)}*(start.y-.03)))/${x_.toFixed(1)};
float on=band(p,ahead,.016*(1.-.7*tail),uPx,away);
on*=step(h(i+9.7),uGate[k].z)*uGate[k].x*smoothstep(0.,.1,at)*smoothstep(lands+.12,lands-.02,falls);
float young=exp(-falls*1.5),head=pow(1.-tail,1.8);
vec3 tint=t<COMES?vec3(.6,.82,1.):mix(vec3(1.,.2,.05),vec3(1.,.8,.5),young);
vC=vec4(tint,1.)*on*head*(t<COMES?.9:1.7+2.8*young);
}
`,n1=class{uniforms;still;iris;sparks;from=Q(3,()=>new z);to=Q(3,()=>new z);state=Q(3,()=>new z(0,1,0));place=new n;random=U(29);sincePatter=0;fire=em();constructor(e,t,n){this.uniforms=e,this.still=n;let r={uFrom:{value:this.from},uTo:{value:this.to},uGate:{value:this.state},uPlace:{value:this.place},uT:e.uT,uPx:e.uPx},i=U(53),a=Float32Array.from({length:t*2},(e,t)=>t%2?i():t/2);this.sparks=l_(t,new ve(a,2),t1,r);let o=new x;o.setAttribute(`position`,new G([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),o.setIndex([0,1,2,1,3,2]);let s=Float32Array.from({length:3},(e,t)=>t);o.setAttribute(`aDoor`,new ve(s,1)),o.instanceCount=3,this.iris=new v(o,new R({...rf,uniforms:r,vertexShader:E_,fragmentShader:e1,side:2})),this.iris.frustumCulled=!1,this.iris.renderOrder=2,this.iris.visible=!1}clear(){for(let e of this.state)e.set(0,1,0)}step(e,t,n,r){let{state:i,from:a,to:o,uniforms:s,still:c}=this,{uMix:l,uForm:u,uAway:d,uLit:f,uC:p}=s,{def:m,doors:h,refused:g,share:_}=t,v=l.value>.85&&u.value>.85?Math.max(0,1-d.value*4):0,y=t=>c?1:1-Math.exp(-e*t);this.place.fromArray(y_[n]);let b=0,x=0,S=0,C=0,{fire:w}=this,T=y_[n][0];for(w.at.setScalar(0),m.links.forEach((t,n)=>{if(!h[n]||b===3)return;let[r,s]=[t.from,t.to].map(e=>m.nodes.findIndex(t=>t.id===e));a[b].copy(p.value[r]),o[b].copy(p.value[s]);let l=i[b],u=Math.min(1,f.value[r],f.value[s]),d=_===void 0?0:v*u;l.x+=c?d-l.x:O.clamp(d-l.x,-e/C_,e/C_),l.y+=((_??1)-l.y)*y(5),l.z+=(w_(g[n])-l.z)*y(6);let E=l.z*l.x;E>S&&([S,x]=[E,b]),C+=E,w.at.addScaledVector(a[b],E*(1-T)).addScaledVector(o[b],E*T),b++});b<3;b++)i[b].set(0,1,0);if(C>0&&w.at.divideScalar(C),w.power=S,this.iris.visible=i.some(e=>e.x>.01),this.sparks.visible=!c&&S>.01,this.sincePatter+=e,!this.sparks.visible||this.sincePatter<S_||(this.sincePatter=0,this.random()>S*1.5))return;let[E,D]=[a[x],o[x]],ee=(Math.sign(E.x-D.x)||1)*this.random()*2.6;r((E.x+D.x)/2+ee+this.random()-.5,(E.z+D.z)/2+this.random()*3.2-.6)}},r1=1.5,i1=class{order;place;swap=0;shown;front=0;wanted;next;constructor(e,t){this.order=e,this.place=t}want(e){e!==this.wanted&&(this.wanted=e,this.next=void 0,e!==this.shown?.name&&this.order(e))}deliver(e){e.name===this.wanted&&e.name!==this.shown?.name&&(this.next=e)}step(e,t){let n=this.front;if(this.swap!==n){let r=this.wanted===this.shown?.name?1:2,i=t?1:e/r1*r;this.swap=n?Math.min(1,this.swap+i):Math.max(0,this.swap-i);return}if(!this.next)return;let r=this.shown?1-this.front:this.front;this.place(r,this.next),this.front=r,this.shown=this.next,this.next=void 0,t&&(this.swap=r)}},a1=6e3,o1=()=>new Worker(new URL(`/_astro/worker-CYRwUNVJ.js`,``+import.meta.url),{type:`module`}),s1=class{deliver;begin;thread;open=0;rest;constructor(e,t=o1){this.deliver=e,this.begin=t}order(e){clearTimeout(this.rest),this.open++,this.thread||(this.thread=this.begin(),this.thread.onmessage=({data:e})=>{--this.open===0&&(this.rest=setTimeout(()=>this.stop(),a1)),this.deliver(e)}),this.thread.postMessage(e)}stop(){this.thread?.terminate(),this.thread=void 0}},c1=80,l1=7,u1=[.8,6.2],d1=16,f1=3.4,p1=2.4,m1=1,h1=.7;function g1(e,t){let n=Math.max(0,t)*h1,r=Math.abs(e)-n;if(r<=0)return e;let i=Math.max(0,t)-n;return Math.sign(e)*(n+(i&&i*(1-Math.exp(-r/i))))}var _1=e=>Math.max(0,e)*1.3,v1=30,y1={back:10.4,height:2.3,wider:5};function b1(e,t,n){let r=Math.min(1,Math.max(0,(Math.abs(180-((t+180)%360+360)%360)-v1)/32)),i=r*r*(3-2*r),a=Math.max(0,e.back-y1.back)*i,o=Math.min(1,Math.max(0,(e.back-7)/2));return{back:e.back-a,fov:e.fov+(a>0?y1.wider*i:0),height:n+Math.max(0,y1.height-n)*i*o}}var x1=(e,t,n)=>Math.min(n,Math.max(t,e)),S1=class{reducedMotion;turn=0;height=0;held=!1;asked={turn:0,height:0};before=0;speed=0;from;constructor(e){this.reducedMotion=e}grab(){this.held=!0,this.speed=0,this.before=this.asked.turn,this.from=void 0}drag(e,t){this.asked.turn-=e*c1,this.asked.height+=t*l1}release(){this.held=!1}forget(){this.asked={turn:0,height:0},this.turn=this.height=this.speed=this.before=0,this.from=void 0}nudge(e){this.from=void 0,this.asked.turn+=e}step(e,t,n=!1,[r,i]=u1){let{asked:a}=this;if(this.from??=t.turn,this.held){let n=(a.turn-this.before)/e;this.speed+=(n-this.speed)*(1-Math.exp(-e*20)),this.before=a.turn,this.from=t.turn}else if(Math.abs(t.turn-this.from)>m1){let t=this.reducedMotion?0:Math.exp(-e*p1);a.turn*=t,a.height*=t,this.speed=0}else this.reducedMotion||(a.turn+=this.speed*e,this.speed*=Math.exp(-e*f1));if(n){let e=Math.round(a.turn/360)*360;a.turn-=e,this.before-=e,this.turn-=e}let[o,s]=[33+t.turn,33-t.turn],[c,l]=[t.height-r,i-t.height];n||(a.turn=x1(a.turn,-_1(o),_1(s))),a.height=x1(a.height,-_1(c),_1(l));let u=a.turn<0?o:s,d=a.height<0?c:l,f=this.reducedMotion?1:1-Math.exp(-e*d1);this.turn+=((n?a.turn:g1(a.turn,u))-this.turn)*f,this.height+=(g1(a.height,d)-this.height)*f}},C1=1e3/60,w1=1e3/30,T1=3e3,E1=9e4,e0=1,t0=600,n0=class{tick=-1/0;drawn=-1/0;until=-1/0;due(e,t,n=!0){let r=e-this.tick;this.tick=e,t&&(this.until=e+t0);let i=e-this.drawn+r<=(n?C1:w1)+e0;return e>this.until&&i?!1:(this.drawn=e,!0)}},r0=class{last=0;notice(e){this.last=e}on(e,t){return e-this.last<(t?E1:T1)}},i0=1.9,a0=`
uniform vec4 uDrops[14];
uniform int uWet;
uniform float uAspect;
vec2 aroundDrops(vec2 uv){
if(uWet<1)return uv;
vec4 d=uDrops[gl_InstanceID];
vec2 low=vec2(-${i0},-${i0}),high=vec2(${i0},${i0}*(1.+d.w));
return(d.xy+mix(low,high,uv)*d.z)/vec2(uAspect,1.);
}
`,o0=.032,s0=.019,c0=.7,l0=class{uniforms={uDrops:{value:Q(14,()=>new S)},uWet:{value:0},uFine:{value:.2}};drops=[];random=U(59);owed=0;level=0;step(e,t,n,r){let{drops:i,random:a,uniforms:o}=this;if(this.level+=(Number(t>.02)-this.level)*(1-Math.exp(-e/c0)),t<=.02&&this.level<.03){i.length=o.uWet.value=this.owed=this.level=0;return}let s=Math.round(4+10*t);for(this.owed+=t>.02?e*(.7+3*t):0;this.owed>=1;){if(this.owed--,i.length>=s)continue;let e=a()*n,t=.12+a()*.86;Math.hypot((e/n-r.x)/r.z,(t-r.y)/r.w)>1&&this.add(e,t,.009+.021*a()**1.6)}for(let n of i){if(n.age+=e,n.speed===0){n.r+=e*t*.0016*(.5+n.own),n.r>o0&&(n.speed=.01);continue}let r=(.09+13*(n.r-s0))*(1+.8*Math.sin(n.y*34+n.own*40));n.speed+=(r-n.speed)*(1-Math.exp(-e*5));let o=n.speed*e;n.y-=o,n.x+=Math.sin(n.y*21+n.own*50)*o*.28,n.r-=o*.011,n.sheds-=o,n.sheds<0&&i.length<14&&(n.sheds=.07+.08*a(),this.add(n.x,n.y+n.r*3.4,.004+.003*a())),n.r<s0&&(n.speed=0)}this.join();for(let e=i.length-1;e>=0;e--)(i[e].r<=0||i[e].y<-.06)&&i.splice(e,1);o.uWet.value=i.length,i.forEach(({x:e,y:t,r:n,speed:r,age:i},a)=>{let s=1-Math.exp(-i*16)+.35*Math.exp(-i*9)*Math.sin(i*26),c=n*Math.max(.05,s)*Math.sqrt(this.level);o.uDrops.value[a].set(e,t,c,.15+Math.min(1.1,r*6))})}add(e,t,n){this.drops.push({x:e,y:t,r:n,speed:0,age:0,sheds:.05,own:this.random()})}join(){for(let e of this.drops)if(e.speed!==0)for(let t of this.drops)t===e||t.r<=0||t.y>e.y||Math.hypot(t.x-e.x,t.y-e.y)>(e.r+t.r)*.9||(e.r=Math.min(.044,Math.hypot(e.r,t.r*.75)),t.r=0)}},u0=5,d0=`
varying vec2 vU;
void main(){
vU=uv;
gl_Position=vec4(position.xy,0.,1.);
}
`,f0=`
${a0}
varying vec2 vU;
void main(){
vU=aroundDrops(uv);
gl_Position=vec4(vU*2.-1.,0.,1.);
}
`,p0=`
${Su}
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
`,m0=`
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
`,h0=`
${m0}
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
`,g0=`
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
`,_0=`
varying vec2 vU;
uniform sampler2D tAirLight;
uniform vec2 uAirSize;
void main(){
vec2 corner=(vU*(uAirSize+1.)-.5)/uAirSize,one=1./uAirSize;
vec3 c=texture2D(tAirLight,corner+one).rgb+texture2D(tAirLight,corner-one).rgb;
c+=texture2D(tAirLight,corner+one*vec2(1,-1)).rgb+texture2D(tAirLight,corner+one*vec2(-1,1)).rgb;
gl_FragColor=vec4(c*.25,1.);
}
`,v0=`
${m0}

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
uniform vec3 uRush;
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
c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
float grain=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233))+floor(uT*24.)*3.7)*43758.5453)-.5;
gl_FragColor=vec4(c+grain*.045*(1.-c*.6),1.);
}
`,y0=(e={})=>new T(4,4,{type:t,depthBuffer:!1,...e}),b0=e=>y0(e?{format:se,type:o}:{}),x0=(e,t,n=d0)=>new R({uniforms:e,vertexShader:n,fragmentShader:t,depthTest:!1,depthWrite:!1}),S0=.005,C0=100,w0=192,T0=class{uniforms;main;drops=new l0;refocused=1;downs;ups;airLight;glass;halved=y0();blurred=y0();quad=new v(new L(2,2));camera=new j(-1,1,1,-1,0,1);down=x0({tSource:{value:null},uTexel:{value:new n},uFirst:{value:0}},`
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
`);up=x0({tSource:{value:null},tBase:{value:null},uTexel:{value:new n}},`
varying vec2 vU;
uniform sampler2D tSource,tBase;
uniform vec2 uTexel;
void main(){
vec3 c=vec3(0.);
for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)
c+=texture2D(tSource,vU+vec2(x,y)*uTexel).rgb*(x==0?2.:1.)*(y==0?2.:1.);
gl_FragColor=vec4(c/16.*.85+texture2D(tBase,vU).rgb,1.);
}
`);air;halve;soft;gather;lens;wetLens;patches=new v(new x);focus;constructor(e,t,r){this.uniforms=e,this.downs=Q(u0,()=>b0(r)),this.ups=Q(4,()=>b0(r)),this.airLight=b0(r),this.glass=b0(r),this.glass.texture.generateMipmaps=!0,this.glass.texture.minFilter=ut,this.main=y0({depthBuffer:!0,samples:t.msaa,depthTexture:new K(4,4,be)}),this.air=x0({...e,tDepth:{value:this.main.depthTexture},uUnproject:{value:new f},uCamera:{value:new f}},p0),this.quad.frustumCulled=!1,this.focus={tDepth:{value:this.main.depthTexture},uFocus:{value:12},uSoft:{value:0},uWide:{value:0},uAim:{value:new S(.5,.5,1,1)},uClip:{value:new n(.1,90)}},this.halve=x0({...this.focus,tScene:{value:this.main.texture},uTexel:{value:new n}},h0),this.soft=x0({tHalf:{value:this.halved.texture},uReach:{value:new n}},g0);let i={uAirSize:{value:new n(1,1)}};this.gather=x0({...i,tAirLight:{value:this.airLight.texture}},_0);let a={...this.focus,...this.drops.uniforms,tGlass:{value:this.glass.texture},tGlow:{value:this.downs[2].texture},tScene:{value:this.main.texture},tSoft:{value:this.blurred.texture},tBloom:{value:this.ups[0].texture},...i,tGathered:{value:this.halved.texture},uHalfSize:{value:new n(1,1)},uT:e.uT,uVeil:e.uVeil,uRush:e.uRush,uAspect:{value:1}};this.wetLens=x0(a,v0,f0),this.lens=x0({...a,uWet:{value:0}},v0,f0),this.patches.material=this.wetLens;let{index:o,attributes:s}=this.quad.geometry;this.patches.geometry.setIndex(o),this.patches.geometry.setAttribute(`position`,s.position),this.patches.geometry.setAttribute(`uv`,s.uv),this.patches.frustumCulled=!1}compile(e){let{halve:t,soft:n,air:r,gather:i,down:a,up:o,lens:s}=this;return Promise.all([t,n,r,i,a,o,s].map(t=>(this.quad.material=t,e.setRenderTarget(t===s?null:this.halved),e.compileAsync(this.quad,this.camera))))}passes(e){let{halve:t,soft:n,air:r,gather:i,down:a,up:o,lens:s}=this;return[()=>this.pass(e,t,this.halved),()=>this.pass(e,n,this.blurred),()=>this.pass(e,r,this.airLight),()=>this.pass(e,i,this.halved),()=>this.pass(e,a,this.downs[0]),()=>this.pass(e,o,this.ups[0]),()=>{this.pass(e,s,null),e.clear()}].map(t=>()=>{e.setRenderTarget(this.main),t()})}resize(e,t,n){this.main.samples!==n&&(this.main.samples=n,this.main.dispose());let r=(e,t)=>Math.max(2,e>>t);this.main.setSize(e,t),this.downs.forEach((n,i)=>n.setSize(r(e,i+1),r(t,i+1))),this.ups.forEach((n,i)=>n.setSize(r(e,i+1),r(t,i+1)));let i=Math.max(2,Math.floor(e/3)),a=Math.max(2,Math.floor(t/3));this.airLight.setSize(i,a),this.glass.setSize(Math.max(2,Math.round(w0*e/t)),w0),this.drops.uniforms.uFine.value=w0/t;for(let n of[this.halved,this.blurred])n.setSize(r(e,1),r(t,1));this.halve.uniforms.uTexel.value.set(1/e,1/t),this.gather.uniforms.uAirSize.value.set(i,a),this.lens.uniforms.uHalfSize.value.set(this.halved.width,this.halved.height),this.lens.uniforms.uAspect.value=e/t}render(e,t,n,r,i,a=null){let{down:o,up:s,air:c,gather:l,lens:u,halved:d,airLight:f}=this;this.focus.uClip.value.set(t.near,t.far);let p=i?.open??0;this.focus.uFocus.value=n+(this.uniforms.uIris.value.x-n)*p,this.focus.uWide.value=p,i&&this.focus.uAim.value.copy(i.aim);let m=S0*(1+.5*p);this.soft.uniforms.uReach.value.set(m*d.height/d.width,m),this.refocused=r?Math.min(1,this.refocused+1/C0):0,this.focus.uSoft.value=this.refocused*O.smoothstep(this.uniforms.uWave.value,20,50),this.focus.uSoft.value>0&&(this.pass(e,this.halve,this.halved),this.pass(e,this.soft,this.blurred)),c.uniforms.uUnproject.value.copy(t.projectionMatrixInverse),c.uniforms.uCamera.value.copy(t.matrixWorld),this.pass(e,c,f),d.viewport.set(0,0,f.width+1,f.height+1),this.pass(e,l,d),d.viewport.set(0,0,d.width,d.height),this.drops.uniforms.uWet.value>0&&(o.uniforms.tSource.value=this.main.texture,o.uniforms.uTexel.value.set(.3/this.glass.width,.3/this.glass.height),o.uniforms.uFirst.value=0,this.pass(e,o,this.glass));let h=this.main;this.downs.forEach((t,n)=>{o.uniforms.tSource.value=h.texture,o.uniforms.uTexel.value.set(1/h.width,1/h.height),o.uniforms.uFirst.value=+!n,this.pass(e,o,t),h=t});for(let t=3;t>=0;t--)s.uniforms.tSource.value=h.texture,s.uniforms.tBase.value=this.downs[t].texture,s.uniforms.uTexel.value.set(1/h.width,1/h.height),h=this.ups[t],this.pass(e,s,h);this.pass(e,u,a);let g=this.drops.uniforms.uWet.value;if(!g)return;this.patches.geometry.instanceCount=g;let _=e.autoClear;e.autoClear=!1,e.render(this.patches,this.camera),e.autoClear=_}pass(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.quad,this.camera)}},E0=467e4,ev={high:{dpr:1.5,pixels:E0,particles:11e4,packets:5200,dust:2600,rain:1400,reflectionScale:.34,reflectionEvery:1,msaa:4,beamSteps:12,softFocus:!0},phone:{dpr:1.4,pixels:E0,particles:36e3,packets:2600,dust:900,rain:420,reflectionScale:.3,reflectionEvery:3,msaa:0,beamSteps:5,softFocus:!1},low:{dpr:.6,pixels:E0,particles:18e3,packets:1600,dust:300,rain:0,reflectionScale:.25,reflectionEvery:6,msaa:0,beamSteps:0,softFocus:!1}};function tv(e,t){return/swiftshader|llvmpipe|softpipe|basic render|software/i.test(e)?`low`:t?`phone`:`high`}function nv(e,t){e.dpr=Math.min(e.dpr,t),e.pixels=E0*(t/1.5)**2}var rv=[e=>e.softFocus=!1,e=>e.beamSteps=0,e=>e.reflectionEvery=Math.max(e.reflectionEvery,4),e=>nv(e,1),e=>nv(e,.75)],iv=rv.length;function av(e,t=0){let n={...ev[e]};for(let e of rv.slice(0,t))e(n);return n}var ov=({dpr:e,pixels:t},n,r,i)=>Math.min(i,e,Math.sqrt(t/(n*r))),sv=1.4,cv=({msaa:e},t)=>t>=sv?Math.min(e,2):e,lv=45,uv=57,dv=2e3,fv=6,pv=250,mv=class{rung;onChange;frames=[];elapsed=0;slow=0;before=0;useless=0;calm=0;regained=-1;best=0;done=!1;constructor(e,t){this.rung=e,this.onChange=t}go(e){this.calm=this.slow=0,this.rung=e,this.onChange(e)}frame(e){if(this.done)return;if(e>pv){this.frames=[],this.elapsed=0;return}if(this.frames.push(e),this.elapsed+=e,this.elapsed<dv)return;let t=this.frames.sort((e,t)=>e-t).slice(0,Math.max(1,Math.floor(this.frames.length*.95))),n=1e3*t.length/t.reduce((e,t)=>e+t,0);if(this.frames=[],this.elapsed=0,this.before&&(this.useless=n<this.before*1.05?this.useless+1:0,this.before=0,this.useless>=2))this.done=!0,this.go(this.rung-2);else if(n>=lv){if(this.slow=0,this.calm=n>=uv?this.calm+1:0,this.calm<fv||this.rung<=this.best)return;this.regained=this.rung-1,this.useless=0,this.go(this.regained)}else this.calm=0,++this.slow<2||(this.slow=0,this.rung>=iv?this.done=!0:(this.before=n,this.rung===this.regained&&(this.best=this.rung+1),this.go(this.rung+1)))}},hv=`hall.quality`,gv=12096e5;function _v(e){try{let t=JSON.parse(localStorage.getItem(hv)??`null`);return!t||t.gpu!==e||!(Date.now()-t.at<gv)?0:Number.isInteger(t.rung)?Math.min(iv,Math.max(0,t.rung-1)):0}catch{return 0}}function vv(e,t){try{localStorage.setItem(hv,JSON.stringify({gpu:e,rung:t,at:Date.now()}))}catch{}}var yv=9,bv=.72,xv=.84,Sv=1.3,Cv=1.4,wv=new z(.62,.8,1),Tv=new z(1,.5,.17),Ev={close:0,thrown:0},ey=e=>1-Math.exp(-e/yv),ty=({pause:e,next:t})=>e>0?Math.log2(+e)+Math.min(.999,1-t/e):-1,ny=.4;function ry({pause:e,next:t}){if(e<=0)return{close:0,thrown:0};let n=e-t,r=Math.max(0,1-t/ny)**2;return{close:Math.max(r,Math.exp(-n*9)),thrown:n*2*Math.exp(1-n*2)}}var iy=`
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
`,ay=`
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
`,oy=`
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
`,sy=class{uniforms;still;mesh;ring;size=0;place=new S;state=new S;end=new z;grip=new S;held;fire=em();queue=-1;inside=0;constructor(e,t,n){this.uniforms=e,this.still=n;let r=U(41),i=Float32Array.from({length:t*4},()=>r());this.mesh=tg({position:new N(new Float32Array(t*3),3),aSeed:new N(i,4)},iy,{uPx:e.uPx,uT:e.uT,uKnot:{value:this.place},uState:{value:this.state},uGrip:{value:this.grip}}),this.mesh.renderOrder=2,this.mesh.visible=!1;let a=new V;a.setAttribute(`position`,new G([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),a.setIndex([0,1,2,1,3,2]),this.ring=new v(a,new R({...rf,uniforms:this.mesh.material.uniforms,vertexShader:ay,fragmentShader:oy})),this.ring.frustumCulled=!1,this.ring.renderOrder=3,this.ring.visible=!1}get grasp(){return this.grip.w}get reachable(){return this.mesh.visible&&this.state.y===0&&this.state.w<.5?this.queue:void 0}clear(){this.size=this.inside=this.state.y=this.state.w=this.fire.power=0,this.grip.set(0,0,0,0),this.queue=-1,this.mesh.visible=this.ring.visible=!1}step(e,{def:t,nodes:n}){let{state:r,uniforms:i,place:a,end:o}=this,s=e=>n[t.nodes[e].id].again;this.size<.02&&(this.queue=t.nodes.reduce((e,t,r)=>n[t.id].again>(e<0?.1:s(e))?r:e,-1));let c=this.queue;if(this.fire.power=0,c<0)return void(this.mesh.visible=this.ring.visible=!1);let l=n[t.nodes[c].id],u=n[t.links.find(e=>e.from===t.nodes[c].id).to],d=t=>1-Math.exp(-e*t);if((l.breaker||!l.bypassed)&&!this.still){if(r.y+=e/Sv,r.y>=1)return this.clear()}else r.y=0,this.size+=(ey(l.again)-this.size)*d(this.still?60:5);let f=Number(l.backoff&&!l.breaker);r.w+=(f-r.w)*d(this.still?60:4);let p=u.down>0?0:1-.65*r.w;this.inside+=(p-this.inside)*d(this.still?60:4.5);let{close:m,thrown:h}=this.still||u.down<=0?Ev:ry(l),g=xv+.16000000000000003*this.inside-r.w*(.1-.12*m+.06*h),_=Math.sin(g*Math.PI);o.copy(i.uC.value[c]).lerp(i.uAfter.value[c],g);let v=1+r.w*(.3*h-.5*m),y=bv*Math.sqrt(this.size)*(1-.45*this.inside)*v;a.set(o.x,o.y+_*.22,o.z+_*.5,y),r.x=this.size,r.z=Math.min(1,this.size*8)*(1+r.w*(.55*m-.25))*i.uCable.value[c]*Math.min(1,i.uLit.value[c])*(1-Math.min(1,i.uAway.value*4)),this.mesh.visible=this.size>.02&&r.z>.01;let{grip:b}=this,x=this.held===t.nodes[c].id;b.x=bv*Math.sqrt(ey(hn(t,t.nodes[c].id))),b.w+=(Number(x&&!this.still)-b.w)*d(9);let S=(1-r.w)*(1-this.inside)*(1-r.y);b.y=r.z*S*(.42+.58*Math.max(b.w,Number(x))),this.ring.visible=this.mesh.visible&&b.y>.01,b.z+=(Number(!this.still)*(1-Math.exp(-l.shed/Cv))-b.z)*d(6),this.fire.at.set(a.x,a.y,a.z),this.fire.tint.copy(wv).lerp(Tv,Math.min(1,this.size*1.4)*(1-.9*r.w)),this.fire.power=this.size*r.z*(1-r.y)}},cy=[0,10,20,32,46,62],ly=[0,-9,7,14],uy=2,dy=.6,fy=5,py=90,my=3,hy=(e,t)=>fy*Math.hypot(e,t*2),gy=ly.flatMap(e=>cy.flatMap(t=>(t?[t,-t]:[0]).map(t=>({dx:t,dy:e,far:hy(t,e)})))),_y=(e,t,n,r)=>Math.max(0,Math.min(t,r)-Math.max(e,n));function vy(e,t,n,r,i,a){let{x:o,y:s,wide:c,tall:l}=e[n],u=o+r-c/2-my,d=o+r+c/2+my,f=s+i,p=s+i+l,m=hy(r,i);m+=40*(Math.max(0,-u)+Math.max(0,d-a));for(let t=0;t<e.length;t++){let r=e[t];if(t===n||!r.wide)continue;let i=r.x+r.dx,a=r.y+r.dy,o=_y(u,d,i-r.wide/2,i+r.wide/2);o&&(m+=uy*o*_y(f,p,a,a+r.tall))}for(let e=0;e<t.length;e++){if(e===n)continue;let r=t[e],i=_y(u,d,r.x-r.halfWidth,r.x+r.halfWidth);i&&(m+=dy*i*_y(f,p,r.y-r.halfHeight,r.y+r.halfHeight))}return m}function yy(e,t,n){for(let r=0;r<2;r++)e.forEach((r,i)=>{if(!r.wide)return;let a=(r,a)=>vy(e,t,i,r,a,n),o=a(r.dx,r.dy)-(r.dx||r.dy?py:0);for(let{dx:e,dy:t,far:n}of gy){if(n>=o-1)continue;let i=a(e,t);i<o-1&&([o,r.dx,r.dy]=[i,e,t])}})}var by=1.5,xy=2,Sy=2.5,Cy=.9,wy=class{level=0;step(e,t,n,r){if(t.down<=0)return this.level>0&&(this.level=Math.min(1,this.level+e*xy)),this.level<1?this.level>0:(r<.02&&(this.level=0),!1);let i=t.standby>0?0:Ef(t);return this.level>i?this.level=Math.max(i,this.level-e*Sy):n&&r>Cy&&(this.level=Math.min(i,this.level+e*by)),!1}},Ty=7.2;function Ey(e,t){return e.kind===`queue`?1-Math.exp(-t.queued/Ty):Math.min(1,t.throughput/(e.capacity*Math.max(1,t.instances)))}function e2({def:e,nodes:t},n){return e.links.some(({from:e,to:r})=>{let i=t[r];return e===n&&(i.down>0||rn(i))})}function t2(e,t){let n=e.nodes[t];return n.bypassed?Number(n.open===0&&e2(e,t)):rn(n)?Math.min(1,.4+n.wait):0}function n2(e,t){let n=Math.min(1,(1-e)*4);t.set(.75+n*.25,.88-n*.6,1-n*.85)}var r2=1.7,i2=[`uN`,`uRise`,`uCable`,`uKept`,`uF`,`uGlow`,`uBlaze`,`uBlazeTint`,`uMid`,`uBulk`,`uStand`],a2=e=>typeof e==`number`?e:e.clone(),o2=e=>Array.isArray(e)?e.map(a2):a2(e),s2=class{uniforms;still;knot;blaze;values=[];twin;piled=!1;level=0;alarm=0;constructor(e,t,n){this.uniforms=e,this.still=n,this.knot=new sy(e,t,n),this.blaze=new lm(e,n)}show(e){e&&!this.shows&&(this.values=i2.map(e=>o2(this.uniforms[e].value))),this.twin=e}clear(){this.twin=void 0,this.level=0,this.piled=!1,this.knot.clear()}get shows(){return this.twin!==void 0||this.level>0}draw(e){this.knot.mesh.visible=this.piled,this.during(e),this.knot.mesh.visible=!1}swap(){i2.forEach((e,t)=>{let n=this.uniforms[e];[n.value,this.values[t]]=[this.values[t],n.value]})}during(e){if(!this.shows)return e();this.swap(),e(),this.swap()}step(e,t,n){if(!this.shows)return;let r=t=>this.still?1:1-Math.exp(-e*t);if(this.level+=(Number(!!this.twin)-this.level)*r(this.twin?1.6:1.1),!this.twin&&this.level<.01)return this.clear();let i=this.twin?.world??t;this.during(()=>{this.read(e,i,r),this.knot.step(e,i),this.piled=this.knot.mesh.visible,this.knot.mesh.visible=!1,this.blaze.step(e,[this.knot.fire],i,n)})}read(e,t,n){let{def:r,nodes:i}=t,{uN:a,uRise:o,uCable:s,uKept:c,uF:l,uLit:u,uAside:d,uGlow:f}=this.uniforms;r.nodes.forEach((r,l)=>{let u=i[r.id],f=a.value[l],p=this.still?1:e/.5;s.value[l]+=O.clamp(Number(u.bypassed)-s.value[l],-p,p),f.x+=(Ey(r,u)-f.x)*n(7),f.z+=(t2(t,r.id)-f.z)*n(3.5);let m=o.value;m[l]=u.down>0?1:f.y>.95&&m[l]===1&&!this.still?0:Math.min(1,m[l]+e/r2),f.y+=(Number(u.down>0)-f.y)*n(3),f.w=u.down>0||m[l]===0||this.still?u.instances:yf(f.w,u.instances,e);let h=u.down>0?ep(u,r.min):f.w;c.value[l].set(Tf(u,f.y,m[l],d.value[l].w),Ef(u),h)}),t.flow.forEach((e,t)=>{let a=l.value[t],{from:o,to:s}=r.links[t],[c,d]=[i[o],i[s]],f=c.down>0&&d.down>0||c.open>0||d.open>0,p=e=>u.value[r.nodes.findIndex(t=>t.id===e)];a.x+=(e-a.x)*n(7),a.z+=((f?0:p(o)*p(s))-a.z)*n(4)}),n2(t.success,f.value),this.alarm=Math.min(1,(1-t.success)*4)}},c2=1.35,l2=.6,u2=3,d2=12,f2=.9,p2=3;function m2(e,t){let n=t=>{let r={ids:[t],share:1};for(let i of e.links){if(i.from!==t)continue;let e=n(i.to),[a,o]=[[t,...e.ids],i.share*e.share],s=a.length-r.ids.length;(s>0||s===0&&o>r.share)&&(r={ids:a,share:o})}return r};return n(t).ids}var h2=e=>e*e*(3-2*e);function g2(e,t,n,r){let i=Math.sin(r*Math.PI);return e.x=t.x+(n.x-t.x)*r,e.y=t.y+(n.y-t.y)*r+i*.22,e.z=t.z+(n.z-t.z)*r+i*.5,e}var _2=class{route;spent=new Map;answers;answered;done;failed;closing=!1;over=!1;back=0;closed=0;leg=0;way=0;stay=0;held=0;constructor(e,t){let{links:n}=e.def;this.route=m2(e.def,t);let{route:r}=this,i=r.findIndex((t,i)=>n.some((n,a)=>e.later[a]&&n.from===t&&n.to===r[i+1]));this.answers=i<0?r.length-1:i}get here(){return this.route[this.way>.6?this.leg+1:this.leg]}get link(){if(this.replying){let e=this.answers-Math.floor(this.back);return[this.route[e-1],this.route[e]]}return this.way>0?[this.route[this.leg],this.route[this.leg+1]]:void 0}takes(e,t){let n=this.route.indexOf(e);return n>=0&&this.route[n+1]===t&&(this.failed===void 0||n<this.leg)}shines(e){return this.failed===void 0?this.route.includes(e):this.passed(e)}get replying(){return this.back>0&&this.back<this.answers}passed(e){let t=this.route.indexOf(e);return t>=0&&t<=this.leg}step(e,t){if(this.replying){if(this.back=Math.min(this.back+e/f2,this.answers),this.replying)return;this.answered=Math.max(t.latency,this.total(this.answers))}if(this.closing){this.closed+=e,this.over=this.closed>p2;return}if(this.way>0){if(this.way+=e/c2,this.way<1)return;this.leg++,this.way=this.stay=this.held=0}this.stay+=e;let n=this.route[this.leg],r=this.route[this.leg+1],{wait:i,down:a,bypassed:o}=t.nodes[n];if(o){this.way=1e-6;return}let s=r!==void 0&&t.nodes[r].bypassed,c=s&&t.nodes[r].open>0;s&&(r=this.route[this.leg+2]);let l=a>0||r!==void 0&&t.nodes[r].down>0;if(l&&!c&&(this.held+=e),c?this.stay>=l2:s&&this.held>3){this.spent.set(n,yn+i+Math.min(this.held,3));let e=t.nodes[this.route[this.leg+1]].fallback?dn(t.def,this.route[this.leg+1]):void 0;if(e!==void 0&&t.nodes[e].down<=0){this.route=[...this.route.slice(0,this.leg+1),e],this.answers=this.leg+1,this.way=1e-6;return}this.failed=this.total(this.leg),this.closing=!0}else this.stay>d2&&(this.over=!0),l||this.stay<l2+Math.min(i,u2)||(this.leg>0&&!this.spent.has(n)&&this.spent.set(n,yn+i+this.held),r||(this.closing=!0,this.done=this.total(this.leg)),this.leg===this.answers&&this.answered===void 0&&this.leg>0?this.back=1e-6:r&&(this.way=1e-6))}total(e){return this.route.slice(0,e+1).reduce((e,t)=>e+(this.spent.get(t)??0),0)}at(e,t){let n=this.route[this.leg],r=this.route[this.leg+1]??n;return g2(e,t(n),t(r),h2(Math.min(1,this.way)))}answerAt(e,t){if(!this.replying)return;let[n,r]=this.link;return g2(e,t(n),t(r),1-this.back%1)}},v2={wide:{behind:1.5,above:.45,front:4.7,ahead:.35},side:{behind:1.2,above:.3,front:5,ahead:.3},tall:{behind:0,above:.9,front:5.6,ahead:0}};function y2({x:e,y:t,z:n},r){let{behind:i,above:a,front:o,ahead:s}=v2[r],[c,l]=[e-i,n+o];return{turn:Math.atan2(c,l)*180/Math.PI,height:Math.max(.9,t+a),back:Math.hypot(c,l),look:t,fov:r===`side`?40:46,shift:0,lift:.05,pan:e+s}}var b2=class{position=new z;turn=new B;fov=45;shift=0;lift=0;copy(e){return this.position.copy(e.position),this.turn.copy(e.turn),Object.assign(this,{fov:e.fov,shift:e.shift,lift:e.lift})}},x2=25.6,S2=9.5,[C2,w2]=[14.6,1.6],T2=1.55,E2=60,e4=3.3,t4=12,n4=.0015,r4=14,i4=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},a4=new z(0,1,0),o4=e=>Math.max(C2,Math.hypot(e.position.x,e.position.z)+w2),s4=class{curve=new Se(new z,new z,new z,new z);marks=new Float32Array(15);a=new z;b=new z;length=0;measure(){this.curve.getPoint(0,this.a),this.length=0;for(let e=1;e<=r4;e++)this.curve.getPoint(e/r4,this.b),this.marks[e]=this.length+=this.a.distanceTo(this.b),this.a.copy(this.b)}at(e,t){let{marks:n}=this,r=1;for(;r<r4&&n[r]<e;)r++;let i=(e-n[r-1])/Math.max(n[r]-n[r-1],1e-4);this.curve.getPoint((r-1+Math.min(1,Math.max(0,i)))/r4,t)}},c4=class{from;to;at;speed=0;hurried=!1;out=new s4;way=new s4;constructor(e,t,n=0){this.from=e,this.to=t,this.at=n}hurry(){this.hurried=!0}step(e,t){let n=this.hurried?t4:e4,r=this.at-t,i=(this.speed+n*r)*e,a=Math.exp(-n*e);this.at=Math.min(1,Math.max(0,t+(r+i)*a)),this.speed=(this.speed-n*i)*a,Math.abs(this.at-t)<n4&&Math.abs(this.speed)<.02&&(this.at=t)}get metres(){return this.at*(this.out.length+this.way.length)}get place(){return this.metres<this.out.length?this.from:this.to}get veil(){let e=this.metres-this.out.length,[t,n]=this.dark,r=e<0?this.out.length:this.way.length;return 1-i4(Math.abs(e),t,Math.min(n,r*.7))}get legs(){let{length:e}=this.out;return[Math.min(1,this.metres/e),Math.max(0,(this.metres-e)/this.way.length)]}},l4=class extends c4{door;dark=[.5,5.5];outward=new B;inward=new B;constructor(e,t,n,r=0){super(e,t,r),this.door=n,this.outward.setFromAxisAngle(a4,-O.degToRad(n))}lay(e,t){let n=O.degToRad(this.door),[r,i]=[Math.sin(n),-Math.cos(n)],{v0:a,v1:o,v2:s,v3:c}=this.out.curve;a.copy(e.position),c.set(r*x2,T2,i*x2),s.set(r*9.5,1.35,i*9.5),o.lerpVectors(a,s,.42).setY(Math.min(a.y,.85)),this.out.measure();let l=o4(t),{v0:u,v1:d,v2:f,v3:p}=this.way.curve;u.set(0,T2,l+S2),d.set(0,T2,l-.5),p.copy(t.position),f.set(p.x*1.12,p.y,p.z*1.12),this.way.measure()}stand(e,t,n){let[r,i]=this.legs;if(i<=0){this.out.at(this.metres,n.position),n.turn.slerpQuaternions(e.turn,this.outward,i4(r,.02,.5));let t=1-i4(r,0,.4);n.shift=e.shift*t,n.lift=e.lift*t,n.fov=O.lerp(e.fov,E2,i4(r,.1,.8));return}this.way.at(this.metres-this.out.length,n.position);let a=i4(i,.3,1);n.turn.slerpQuaternions(this.inward,t.turn,a),n.shift=t.shift*a,n.lift=t.lift*a,n.fov=O.lerp(E2,t.fov,i4(i,.1,1))}},u4=3,[d4,f4]=[.12,xt-.45],p4=66,m4=80,h4=class extends c4{dark=[.15,2.4];steep=new B;heading=new z;lay(e,t){let n=this.to===`shaft`,r=n?e:t,{heading:i}=this;i.copy(r.position).setY(0).normalize();let[a,o]=[i.x*u4,i.z*u4],s=Math.atan2(i.x,i.z);this.steep.setFromEuler(new te(O.degToRad(n?-80:m4),s,0,`YXZ`));let{v0:c,v1:l,v2:u,v3:d}=this.out.curve,{v0:f,v1:p,v2:m,v3:h}=this.way.curve;c.copy(e.position),h.copy(t.position),n?(d.set(a,d4,o),u.set(a*1.1,3.4,o*1.1),l.lerpVectors(c,u,.45).setY(Math.max(c.y,3.4)+.5),f.set(a,f4,o)):(d.set(a,f4,o),u.set(a,f4-5,o),l.copy(c).setY(Math.min(c.y+3,f4)),f.set(a,d4,o));let g=(h.y-f.y)*.45;p.set(a,f.y+g,o),m.copy(h).setY(h.y-g*.5),n||(p.set(a,1.6,o),m.lerpVectors(f,h,.6).setY(Math.max(h.y,1.2))),this.out.measure(),this.way.measure()}stand(e,t,n){let[r,i]=this.legs,{lerp:a}=O;if(i<=0){this.out.at(this.metres,n.position),n.turn.slerpQuaternions(e.turn,this.steep,i4(r,.08,.85));let t=1-i4(r,0,.5);n.shift=e.shift*t,n.lift=e.lift*t,n.fov=a(e.fov,p4,i4(r,.1,.8));return}this.way.at(this.metres-this.out.length,n.position);let o=i4(i,.2,1);n.turn.slerpQuaternions(this.steep,t.turn,o),n.shift=t.shift*o,n.lift=t.lift*o,n.fov=a(p4,t.fov,i4(i,.1,1))}},g4=(e,t,n=0)=>e===`shaft`||t===`shaft`?new h4(e,t,n):new l4(e,t,yt(e,t),n),[_4,v4]=[1.75,3.4],y4=2.4,b4=`
varying vec3 vP,vQ,vN;
void main(){
vQ=position;
vN=normal;
vP=(modelMatrix*vec4(position,1.)).xyz;
gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`,x4=`
${bu}
uniform sampler2D tConcrete;
uniform vec3 uTint;
varying vec3 vP,vQ,vN;
void main(){
vec2 q=abs(vN.y)>.5?vQ.xz:vQ.zy;
float tone=texture2D(tConcrete,q*.25).g-.5;
float k=(floor(vQ.z/${y4.toFixed(1)})+.5)*${y4.toFixed(1)},off=vQ.z-k;
float strip=smoothstep(.045,.03,abs(off))*step(-.5,vN.y);
float edge=min(${_4.toFixed(2)} -abs(vQ.x)+step(.5,abs(vN.x))*9.,min(vQ.y,${v4.toFixed(1)} -vQ.y)+step(.5,abs(vN.y))*9.);
vec3 c=vec3(.34,.33,.315)*clamp(1.+tone*2.2,.2,1.8)*(.05+.34/(1.+off*off*5.))*(.45+.55*smoothstep(0.,.5,edge));
gl_FragColor=vec4((c+strip*1.5)*uTint,1.);
}
`,S4=`
void main(){gl_FragColor=vec4(.002,.003,.005,1.);}
`,C4=class{group=new ye;tint=new z(1,1,1);way;door;concrete;constructor(e,t){this.concrete=t;let n=S2+1.5,r=new ge(_4*2,v4,n).translate(0,v4/2,n/2);r.setIndex([...r.getIndex().array].slice(0,24)),this.way=new v(r,new R({side:1,uniforms:{...e,tConcrete:this.concrete,uTint:{value:this.tint}},vertexShader:b4,fragmentShader:x4})),this.door=new v(new L(2.06,2.9).translate(0,1.45,0),new R({side:2,vertexShader:b4,fragmentShader:S4})),this.group.add(this.way,this.door);for(let e of this.group.children)e.frustumCulled=!1;this.hide()}hide(){this.way.visible=this.door.visible=!1}leave(e){let t=O.degToRad(e);this.way.visible=!1,this.door.visible=!0,this.door.position.set(Math.sin(t)*(x2+.33),0,-Math.cos(t)*(x2+.33)),this.door.rotation.y=-t}arrive(e,t){this.door.visible=!1,this.way.visible=!0,this.way.position.z=e,this.tint.fromArray(t)}},w4=3,T4=.55,E4=.16,e3={wide:1,tall:.5,side:.8},t3=`
${Z}
${Tu}
${pp}
${ih}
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
`,n3=`
${Z}
${Eu}
varying vec3 vAt;
varying vec4 vState;
varying float vSeed;
varying vec4 vHand;
const float HAND=${sp.toFixed(2)};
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
`,r3=class{uniforms;mesh;aims=Q(8,()=>new S);constructor(e){this.uniforms=e;let t=8*w4,n=new L(2,1,1,6).translate(0,.5,0),r=n.attributes.position.count,i=new Float32Array(t*r*3),a=new Float32Array(t*r*2),o=[];for(let e=0;e<t;e++){i.set(n.attributes.position.array,e*r*3);let t=[Math.floor(e/w4),e%w4-1];for(let n=0;n<r;n++)a.set(t,(e*r+n)*2);o.push(...Array.from(n.index.array,t=>t+e*r))}n.dispose();let s=new V;s.setAttribute(`position`,new N(i,3)),s.setAttribute(`aBeam`,new N(a,2)),s.setIndex(o),this.mesh=new v(s,new R({...rf,side:2,uniforms:{...e,uAim:{value:this.aims}},vertexShader:t3,fragmentShader:n3})),this.mesh.frustumCulled=!1}step(e,t,n){let{uC:r,uMix:i,uForm:a}=this.uniforms,o=!1;this.aims.forEach((s,c)=>{let l=r.value[c],u=c<t,d=s.x===l.x&&s.y===l.y&&s.z===l.z;!d&&s.w===0&&s.set(l.x,l.y,l.z,0);let f=c/Math.max(t-1,1),p=u&&d&&i.value>.62&&a.value*2.2>f*.7+.1;s.w=O.clamp(s.w+(p?e/T4:-e/E4),0,e3[n]),o||=s.w>0}),this.mesh.visible=o}},i3=.28,a3=.08,o3=.46,s3=.12,c3=1.6,l3=.18,u3=3,d3=e=>i3+a3*(Math.max(e,1)-1);function f3(e){let t=e.nodes.map(({id:t})=>e.links.filter(({from:e,to:n})=>e===t||n===t).length);return t.indexOf(Math.max(...t))}var p3=({def:e,nodes:t})=>e.nodes.every(({id:e})=>t[e].down<=0&&t[e].open<=0),m3=class{uniforms;heart;phase=0;level=0;count=0;course;dying;died=-1;constructor(e,t){this.uniforms=e,this.heart=t}clear(){this.level=0,this.dying=void 0}step(e,t,n,r,i,a){let{uBeat:o}=this.uniforms,s=Number(r&&!this.heart.busy&&p3(t));if(this.level===0){if(s===0)return 1;this.phase=.5,this.plan(t)}let c=e/(s?c3:l3);if(this.level=Math.min(1,Math.max(0,this.level+(s?c:-c))),this.heart.beating)return this.level=0,1;let l=d3(n),u=this.level*(o3+.32*Math.min(1,(n-1)/9));this.phase+=e*l,this.phase>=1&&(this.phase%=1,this.count++,this.plan(t),s&&i(f3(t.def),u)),o.value.set(this.phase/l,u,u>0?1/l:0);let d=this.phase/l;return this.lose(d,1/l,a),1+s3*u*2*Math.min(1,d/.1)*Math.exp(-3.2*d)}plan(e){this.course=lh(this.uniforms,e,f3(e.def))}lose(e,t,n){let{reach:r,leaves:i,force:a,behind:o,enters:s}=this.course,{uReach:c,uEnds:l}=this.uniforms,u=n=>this.count-Math.ceil((n-e)/t),d=(e,t)=>o[e].some(e=>c.value[e].w>=1)&&u(t)%u3===2?0:a[e];r.forEach((e,t)=>{let n=c.value[t];n.y=d(t,e),n.w<1||n.y>0||u(e)===this.died||(this.died=u(e),this.dying=t)}),s.forEach((e,t)=>l.value[t].z=d(e,i[e]));let f=this.dying;f===void 0||(e-i[f]+t)%t>t/2||(this.dying=void 0,n(f))}},h3=3,g3=1.2;function _3(e){let t=Math.min(1,Math.max(0,(e-h3)/7));return t*t*(3-2*t)}var v3=1.6,y3=7,b3=.13;function x3(e,t,n){let r=Math.min(1,t*2.5),i=r+(e-r)*Math.exp(-Math.max(n,0)/(r>e?v3:y3));return Math.max(i,r)<.01?0:i}var S3=`
${Z}
${xu}
${vu}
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
`,C3=`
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
`,w3=class{most;mesh;drips;constructor(e,t){this.most=t,this.drips=Math.round(t*b3);let n=new x;n.setAttribute(`position`,new G([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let r=U(23),i=Float32Array.from({length:(this.drips+t)*3},()=>r());n.setAttribute(`aDrop`,new ve(i,3)),n.instanceCount=1,this.mesh=new v(n,new R({...rf,uniforms:{...e,uDrips:{value:this.drips}},vertexShader:S3,fragmentShader:C3,side:2})),this.mesh.frustumCulled=!1}fall(e,t){let n=t>0?this.drips:0;this.mesh.geometry.instanceCount=n+Math.round(this.most*e)}},T3=90,E3=`
uniform float uT,uPx,uMains;
attribute vec3 aSeed;
varying float vA;
varying float vDrop;
void main(){
vDrop=step(1.,aSeed.z);
float h=fract(aSeed.z);
vec3 p=position;
float t=fract(uT/2.5+h);
p.y=vDrop>.5?${xt.toFixed(1)}*(1.-t*t):mod(p.y-uT*(.03+.05*h),${xt.toFixed(1)});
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
`,e6=`
uniform vec3 uCool,uWarm;
varying float vA,vDrop;
void main(){
vec2 q=gl_PointCoord-.5;
float a=vDrop>.5?smoothstep(.035,.0,abs(q.x))*smoothstep(.5,.1,abs(q.y)):smoothstep(.5,.05,length(q));
vec3 c=vDrop>.5?uCool*.5+uWarm*.06:uCool*.22+uWarm*.10;
gl_FragColor=vec4(c*a*vA,0.);
}
`;function t6(e){let t=U(41),n=new Float32Array(2130),r=new Float32Array(2130);for(let e=0;e<710;e++){let i=t()*Math.PI*2,a=Math.sqrt(t())*(e<T3?3.6:St-.3);n.set([Math.sin(i)*a,t()*xt,Math.cos(i)*a],e*3),r.set([t(),t(),t()*.999+Number(e<T3)],e*3)}let i=new V;i.setAttribute(`position`,new N(n,3)),i.setAttribute(`aSeed`,new N(r,3));let a=new R({...rf,uniforms:e,vertexShader:E3,fragmentShader:e6});return new rt(i,a)}var n6=Math.cos(24*Math.PI/180),r6=1/512;function i6(e){let t=e.getAttribute(`position`).array,n=e.getIndex().array,r=new Map,i=t.length/3,a=new Uint32Array(i),o=e=>Math.round(e/r6)+32768;for(let e=0;e<i;e++){let[n,i,s]=[t[e*3],t[e*3+1],t[e*3+2]],c=(o(n)*65536+o(i))*65536+o(s),l=r.get(c);l===void 0&&r.set(c,l=r.size),a[e]=l}let s=n.length/3,c=new Float32Array(s*3),l=new Map,u=[],d=(e,n)=>{for(let r of[e,n])u.push(t[r*3],t[r*3+1],t[r*3+2])};for(let e=0;e<s;e++){let[r,o,s]=[n[e*3],n[e*3+1],n[e*3+2]];if(a[r]===a[o]||a[o]===a[s]||a[s]===a[r])continue;let[u,f,p]=[t[r*3],t[r*3+1],t[r*3+2]],[m,h,g]=[t[o*3]-u,t[o*3+1]-f,t[o*3+2]-p],[_,v,y]=[t[s*3]-u,t[s*3+1]-f,t[s*3+2]-p],[b,x,S]=[h*y-g*v,g*_-m*y,m*v-h*_],C=Math.sqrt(b*b+x*x+S*S)||1;c[e*3]=b/C,c[e*3+1]=x/C,c[e*3+2]=S/C;for(let t=0;t<3;t++){let[r,o]=[n[e*3+t],n[e*3+(t+1)%3]],s=a[o]*i+a[r],u=l.get(s);if(u!==void 0&&u>=0){let t=Math.floor(u/3)*3;c[e*3]*c[t]+c[e*3+1]*c[t+1]+c[e*3+2]*c[t+2]<=n6&&d(r,o),l.set(s,-1)}else{let n=a[r]*i+a[o];l.has(n)||l.set(n,e*3+t)}}}for(let e of l.values()){if(e<0)continue;let t=Math.floor(e/3)*3;d(n[e],n[t+(e-t+1)%3])}return u}var a6=`front`,o6=13.2,s6=`
bool leftOut(vec3 p,float from){
return p.z>from&&cameraPosition.z>0.&&length(cameraPosition.xz)>${o6.toFixed(1)};
}
const vec4 NOWHERE=vec4(0.,0.,-2.,1.);
`,c6=`
${bu}
${wu}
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
vec3 c=albedo*(relit(bakedAt(vL),n,bumped)+caustics(vP,bumped)*CAUSTICS+blaze(vP,bumped)+torch(vP,bumped));
c+=band(d)*vec3(.30,.50,1.);
gl_FragColor=vec4(fog(c,vP,cameraPosition),1.);
}
`,l6=`
${bu}
${wu}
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
`,u6=Cu(),d6=Cu(`
attribute vec2 aPanel;
varying vec2 vF;
${s6}
`,`
vF=aPanel/512.;
`,`
if(leftOut(position,6.3))gl_Position=NOWHERE;
`),f6=`
${bu}
${wu}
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
`,p6=`
attribute vec3 aLit;
varying vec3 vP,vA;
void main(){
vP=position;
vA=aLit;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}
`,m6=`
${bu}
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
`,h6=`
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
`,g6=`
${bu}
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
`,_6=`
${s6}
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
`,v6=`
${bu}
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
`,y6=`
${s6}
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
`,b6=`
${bu}
${wu}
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
`,x6=`
${s6}
varying vec3 vP;
void main(){
vP=position;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
gl_Position.z-=.0006*gl_Position.w;
if(leftOut(position,6.3))gl_Position=NOWHERE;
}
`,S6=`
${bu}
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
`,C6=`
${bu}
uniform float uNight;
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
vec2 at=(cameraPosition+ray*(90.-cameraPosition.y)/max(ray.y,.05)).xz;
vec2 wind=uT*vec2(.9,.35);
float cloud=smoothstep(.34,.72,fbm(at*.021+wind*.021)*.72+fbm(at*.055-wind*.03+9.)*.36);
float side=.5+.5*dot(ray,normalize(MOONWARD));
vec3 c=uCool*mix(.032,.055+.30*side*side,cloud)+uBeam*cloud*pow(side,6.)*.05;
vec2 grid=ray.xz/(.35+ray.y)*46.,cell=floor(grid);
float h=h1(cell+3.7);
vec2 off=fract(grid)-.5-(vec2(h1(cell+11.),h1(cell+23.))-.5)*.7;
float size=.035+.05*fract(h*57.);
float star=step(.62,h)*smoothstep(size,0.,length(off))*(.75+.25*sin(uT*(1.+h*3.)+h*90.));
c+=vec3(.80,.88,1.)*star*(1.-cloud)*uNight*1.5;
gl_FragColor=vec4(c*(1.+5.*uFlash)*smoothstep(14.,30.,uWave),1.);
}
`;function w6(e,{x:t,z:n}){let r=e.getObjectByName(a6);r&&(r.visible=Math.hypot(t,n)<o6||n<0)}function T6(e,t){let{parts:n,textures:r}=t,i={...e,...r},a=(e,t,n={})=>new R({side:2,uniforms:i,vertexShader:e,fragmentShader:t,...n}),o=!n.front,s=o?new F(St,40).rotateX(Math.PI/2).translate(0,xt,0):new F(7,24).rotateX(Math.PI/2).translate(0,14.4,-1.5),c=a(u6,c6),l=[new v(n.room,c)];if(n.front){let e=new v(n.front,c);e.name=a6,l.push(e)}let u=new ye;u.add(new v(n.racks,a(d6,f6)),...l,...n.rig?[new v(n.rig,a(u6,l6))]:[],new v(n.metal,a(p6,m6)),new v(n.props,a(_6,v6)),...n.plants?[new v(n.plants,a(h6,g6,{alphaToCoverage:!0}))]:[],...t.filing?[new v(t.filing.geometry,a(y6,b6))]:[],new v(s,a(x6,C6)),...o?[t6(e)]:[],new y(function(e){let t=new G(e.flatMap(i6),3);return new V().setAttribute(`position`,t)}([n.room,...n.rig?[n.rig]:[],n.racks]),new R({...rf,uniforms:e,vertexShader:x6,fragmentShader:S6})));for(let e of u.children)e.frustumCulled=!1;return u.children.at(-1).layers.enable(1),u}var E6={water:13,fire:13,bolt:15},eb=[.35,.85],tb=12,nb=.3,rb=[255,92,60],ib=[222,236,255],ab=[255,243,219],ob=.42,sb=class{uniforms;spot=new z;pool=new z;constructor(e){this.uniforms=e}read(e,t,n,r,i){let{uN:a,uC:o,uAway:s,uBlaze:c,uBlazeTint:l,uFlash:u,uStrike:d,uTorch:f,uTorchAt:p}=this.uniforms,{spot:m,pool:h}=this,g=[],_=(e,t,a,o=0)=>{if(a<.02)return;let s=-m.applyMatrix4(n.matrixWorldInverse).z;if(s<n.near)return;let c=n.projectionMatrix.elements[5]*i/2/s;m.applyMatrix4(n.projectionMatrix),g.push({x:(m.x*.5+.5)*r,y:(.5-m.y*.5)*i,reach:o||e*c,color:t,power:Math.min(1,a)})},v=f.value;m.set(v.x,v.y,v.z).multiplyScalar(tb).add(p.value),_(0,ab,v.w,nb*i);let y=d.value;m.set(y.x,y.y,y.z);let b=Math.min(1,u.value);_(E6.bolt,ib,b);let x=c.value,{x:S,y:C,z:w}=l.value,T=[S,C,w].map(e=>Math.round(255*(.25+.75*Math.min(1,e))));m.set(x.x,x.y,x.z),_(E6.fire,T,x.w);let E=0;h.set(0,0,0);for(let t=0;t<e;t++){let e=a.value[t].y;E+=e,h.addScaledVector(o.value[t],e)}return E>0&&(m.copy(h.divideScalar(E)).setY(0),_(E6.water,rb,Math.min(1,E)*.9*(1-s.value))),{left:(1-.54*O.smoothstep(t,...eb))*(1-ob*b),lights:g}}},cb=56,lb=60,ub=`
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
`,db=class{mesh;place=new N(new Float32Array(168),3);on={value:0};owed=0;constructor(e,t){let n=Float32Array.from({length:cb},(e,t)=>t/cb);this.mesh=tg({position:this.place,aAge:new N(n,1)},ub,{uPx:e.uPx,uT:e.uT,uOn:this.on,uTint:{value:t}}),this.mesh.renderOrder=3,this.mesh.visible=!1}step(e,t){let{mesh:n,place:r,on:i}=this;if(t&&i.value<.01)for(let e=0;e<cb;e++)t.toArray(r.array,e*3);if(i.value+=(+!!t-i.value)*(1-Math.exp(-e*6)),n.visible=i.value>.01,!n.visible)return void(i.value=0);if(t){this.owed+=e*lb;let n=Math.min(55,Math.floor(this.owed));this.owed-=Math.floor(this.owed),r.array.copyWithin(n*3,0,(cb-n)*3);for(let e=0;e<=n;e++)t.toArray(r.array,e*3);r.needsUpdate=!0}}},fb=4.4,pb=10,mb=.1,hb=.16,gb=.075,_b=2.6,vb=.75;function yb(e){let t=[],n=(r,i,a,o,s)=>{let c=[{x:r,z:i}];t.push({points:c,from:s,left:o});let l=a;for(let t=mb;t<o;t+=mb){if(l+=(e()-.5)*1.25+(a-l)*.35,r+=Math.cos(l)*mb,i+=Math.sin(l)*mb,c.push({x:r,z:i}),o-t<mb*3||e()>hb)continue;let u=e()<.5?-1:1;n(r,i,l+u*(.5+e()*.5),(o-t)*.62,s+t)}};for(let t=0;t<pb;t++)n(0,0,(t+e()*.7)/pb*Math.PI*2,fb*(.55+e()*.45),0);return t}function bb(e){let t=[],n=[],r=[];for(let{points:i,from:a,left:o}of e)i.forEach(({x:e,z:s},c)=>{let l=i[Math.max(0,c-1)],u=i[Math.min(i.length-1,c+1)],d=Math.hypot(u.x-l.x,u.z-l.z)||1,[f,p]=[-(u.z-l.z)/d,(u.x-l.x)/d],m=t.length/3,h=Math.max(0,o-c*mb)/fb;for(let r of[-1,1])t.push(e,s,a+c*mb),n.push(f,p,r,h);c<i.length-1&&r.push(m,m+1,m+2,m+1,m+3,m+2)});let i=new V;return i.setAttribute(`position`,new G(t,3)),i.setAttribute(`aAcross`,new G(n,4)),i.setIndex(r),i}var xb=`
${Z}
${bd}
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
float front=${fb.toFixed(2)}*1.25*(1.-exp(-uSince/${.11.toFixed(2)}));
float there=smoothstep(front,front-.3,away)*step(length(p),${(nd-.05).toFixed(2)});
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
`,Sb=`
varying float vAcross;
varying vec3 vLight;
void main(){
float r=abs(vAcross),light=smoothstep(.5,.15,r)+.16*pow(1.-r,2.);
gl_FragColor=vec4(vLight*light,light*step(.02,vLight.b));
}
`,Cb=`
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
`,wb=`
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
`,Tb=class{uniforms;random;current;steam;fire=em();since={value:0};sinceBubble=0;constructor(e,t,n,r=U(83)){this.uniforms=e,this.random=r;let i={...e,uSince:this.since,tWater:t};this.current=new v(bb(yb(r)),new R({...rf,uniforms:i,vertexShader:xb,fragmentShader:Sb,side:2}));let a=new x;a.setAttribute(`position`,new G([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),a.setIndex([0,1,2,1,3,2]);let o=Float32Array.from({length:n},(e,t)=>t);a.setAttribute(`aOwn`,new ve(o,1)),a.instanceCount=n,this.steam=new v(a,new R({...rf,uniforms:i,vertexShader:Cb,fragmentShader:wb}));for(let e of[this.current,this.steam])e.frustumCulled=!1,e.visible=!1,e.renderOrder=3;this.fire.tint.set(.34,.62,1)}step(e,t,n,r){this.current.visible=t<7*.7,this.steam.visible=t<7;let{fire:i}=this;if(i.power=t<7?Math.exp(-t/.9)*Math.min(1,t/.1):0,n&&(i.power*=.3),!this.steam.visible)return;this.since.value=t;let{x:a,z:o}=this.uniforms.uStrike.value;if(i.at.set(a,.35,o),this.sinceBubble+=e,t>_b||this.sinceBubble<gb)return;this.sinceBubble=0;let s=this.random()*Math.PI*2,c=Math.sqrt(this.random())*vb;r(a+Math.cos(s)*c,o+Math.sin(s)*c)}},Eb=new z(1,.3,.06),e8=new z(1,.5,.19),t8=class{uniforms;still;fire=em();store=-1;constructor(e,t){this.uniforms=e,this.still=t}clear(){this.store=-1,this.fire.power=0,this.uniforms.uSear.value.set(-1,0)}step(e,{def:t,nodes:n},r=!1){let{fire:i,uniforms:a}=this,o=a.uSear.value,s=t.nodes.reduce((e,r,i)=>n[r.id].strain>(n[t.nodes[e]?.id??``]?.strain??0)?i:e,-1);if(s>=0&&(this.store=s),this.store<0)return;let{strain:c,down:l}=n[t.nodes[this.store].id],u=Math.min(1,c/sn),d=u>o.y?9:l>0?1.6:3;o.set(this.store,this.still||r?u:o.y+(u-o.y)*(1-Math.exp(-e*d))),i.at.copy(a.uC.value[this.store]),i.at.y*=1-a.uN.value[this.store].y*.9,i.tint.copy(Eb).lerp(e8,o.y*o.y),i.power=o.y*Math.sqrt(o.y)*.95,u===0&&o.y<.004&&this.clear()}},n8={right:.95,below:.8,ahead:.3},r8=.55,i8=.45,a8=.8,o8=9,s8=.006,c8=[.07,.16],l8=12.2,u8=12;function d8(e,t){let n=t.x*t.x+t.z*t.z,r=e.x*t.x+e.z*t.z,i=e.x*e.x+e.z*e.z-l8*l8,a=r*r-n*i,o=n>1e-6&&a>=0?(Math.sqrt(a)-r)/n:1/0,s=t.y<0?-e.y/t.y:t.y>0?(u8-e.y)/t.y:1/0;return Math.min(Math.min(o>0?o:1/0,s>0?s:1/0),40)}var f8=e=>({x:.62*Math.sin(e*.43)+.14*Math.sin(e*1.1),y:.22+.36*Math.sin(e*.29+.8)}),p8=class{uniforms;calm;power=0;on=0;at=new n;ray=new z;hand=new z;constructor(e,t){this.uniforms=e,this.calm=t}step(e,t,n,r){let{uTorch:i,uTorchAt:a,uT:o}=this.uniforms,s=O.smoothstep(t,i8,a8);if(s===0&&this.power<.004){this.power=this.on=i.value.w=0;return}let c=this.calm?0:o.value,l=n??f8(c),u=this.on===0||this.calm?1:1-Math.exp(-e*(n?o8:2));this.at.x+=(l.x-this.at.x)*u,this.at.y+=(l.y-this.at.y)*u,this.on+=e,this.power+=(s-this.power)*(this.calm?1:1-Math.exp(-e*10));let d=!this.calm&&this.on>c8[0]&&this.on<c8[1],{ray:f,hand:p}=this,m=r.position,[h,g]=[this.at.x+(this.calm?0:s8*Math.sin(c*5.1)*Math.sin(c*2.3)),this.at.y+(this.calm?0:s8*Math.sin(c*4.3+1)*Math.sin(c*1.9))];f.set(h,g,.5).unproject(r).sub(m).normalize();let _=d8(m,f),v=r.aspect<1?r8:1;p.set(n8.right*v,-n8.below*v,-n8.ahead).applyQuaternion(r.quaternion).add(m),a.value.copy(p),f.multiplyScalar(_).add(m).sub(p).normalize(),i.value.set(f.x,f.y,f.z,d?0:this.power)}},m8=.25,h8=.17,g8=5.5,_8=7.5,v8=11,y8=.3,b8=2.3,x8=22;function S8(e){return e<0||e>=b8?0:x8*(1-Math.max(0,e-y8)/1.9999999999999998)**2.6}var C8=.9,w8=1.7,T8=2.9,E8={x:0,y:3.2,z:0};function ex(e){return e<0||e>=T8?0:e>w8?x8*(1-(e-w8)/1.2)**2:x8*Math.min(1,e/C8)**1.8}var tx=class{uniforms;calm;held=!1;open=0;missed=1/0;printing=1/0;at=new n;ray=new z;constructor(e,t){this.uniforms=e,this.calm=t}get shut(){return this.open===0&&this.uniforms.uPlan.value.w===0}print(){return this.calm?Promise.resolve():(this.printing=0,new Promise(e=>setTimeout(e,1020)))}step(e,t,n,r=1/0){let{uPlan:i,uStrike:a}=this.uniforms,o=Number(this.held);this.printing+=e;let s=ex(this.printing);if(s>0&&o===0&&this.open===0){i.value.set(E8.x,E8.y,E8.z,s);return}if(o===0&&this.open===0){let{x:e,y:t,z:n}=a.value;this.missed=r<this.missed||this.missed===1/0?1/0:r;let o=!this.calm&&this.missed===1/0;i.value.set(e,t,n,o?S8(r):0);return}this.missed=r;let c=this.open===0||this.calm?1:1-Math.exp(-e*v8);this.held&&this.at.lerp(t,c);let l=this.calm?1/0:this.held?g8:_8;this.open+=(o-this.open)*(1-Math.exp(-e*l)),o===0&&this.open<.01&&(this.open=0);let{ray:u,at:d}=this,f=n.position;u.set(d.x,d.y,.5).unproject(n).sub(f).normalize();let p=d8(f,u);u.multiplyScalar(p).add(f),i.value.set(u.x,u.y,u.z,this.open*p*(n.aspect<1?h8:m8))}},nx=2,rx=class{uniforms;floor;group=new ye;buildings=[];constructor(e,t){this.uniforms=e,this.floor=t}get place(){return this.buildings.at(-1)?.name}has(e){return this.buildings.some(t=>t.name===e)}add(e,t){let n=T6(this.uniforms,t);return n.visible=!1,this.group.add(n),this.buildings.unshift({name:e,assets:t,room:n}),n}enter(e){let t=this.buildings.findIndex(t=>t.name===e);if(t<0)return!1;let[n]=this.buildings.splice(t,1);this.buildings.push(n);for(let{room:e}of this.buildings)e.visible=e===n.room;for(this.floor.wear(n.assets),this.uniforms.uLightScale.value.copy(n.assets.lightScale);this.buildings.length>nx;)this.forget(this.buildings.shift());return!0}seenFrom(e){let t=this.buildings.at(-1);t&&w6(t.room,e)}async revive(){await Promise.all(this.buildings.map(({assets:e})=>e.revive()))}forget({assets:e,room:t}){this.group.remove(t),t.traverse(e=>{let{geometry:t,material:n}=e;t?.dispose(),n?.dispose()}),e.dispose()}},ix=3.4,ax=2.5,ox=new z(.45,.75,1),sx=new z(1,.62,.22),cx=new z(1.6,.98,.5).multiplyScalar(2.2),lx=.01,ux=600,dx=1.1,fx=20,px=2.4,mx=.22,hx={wide:1.14,tall:.86,side:.9},gx=6,_x={x:0,y:0,wide:0,tall:0,dx:0,dy:0},vx=3.6,yx=5,bx=18,xx=4,Sx=7e-4,Cx=(e,t,n)=>{let r=O.clamp((e-t)/(n-t),0,1);return r*r*(3-2*r)},wx=[[.3,.25,.68],[-.35,.1,.8],[.1,-.3,.95],[-.15,.35,1.2]],Tx=2,Ex=.3,e5=.08,t5=.12,n5=new Set([`service`,`store`,`queue`]),r5=4.5,$=(e,t)=>1-Math.exp(-e*t),i5=()=>new Promise(e=>setTimeout(e));function a5(e){let t=e.getExtension(`WEBGL_debug_renderer_info`);return String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)??``)}var o5=[`hall`,`hall`],s5=8.4,c5=1.4,l5=1.7,u5=1.5,d5=.6,f5=.3,p5=45,m5=.8;async function h5(e,t){let{width:n,height:r}=t,i=new Uint8ClampedArray(n*r*4);try{await e.readRenderTargetPixelsAsync(t,0,0,n,r,i)}finally{t.dispose()}return createImageBitmap(new ImageData(i,n,r),{imageOrientation:`flipY`})}var g5=class{options;renderer;scene=new he;camera=new E(46,1,.4,90);uniforms=nf();air=new Ts;floor;surroundings;architecture;post;governor;lamps;shock;projectors;shade;rain;storm;scar;sear;charge;knot;other;whirl;heart;pulse;swell=1;crowd;gates;blaze;torch;shines;night=0;outgrown=!1;blueprint;spark;answer;quality;world;view;focus=new Set;traced;near=new Set;riding;inside;pouring;mending;squeezing;comparing=!1;mends=Q(8,()=>new wy);sinceRipple=0;recalled;story;arrival;tempo=1;still;moment=new z;returning={seconds:0,side:1};press=0;sinceDrop=0;sinceDrip=0;supply=1;sinceLeft=0;width=1;height=1;layout=`wide`;hidden=0;rig;trip;passage;prepared=new Set;wish;blink;leftFrom;stands={start:new b2,end:new b2,now:new b2};orbit;target=new z;before=new z;cut={shift:0,lift:0};mouse={x:0,y:0,sx:0,sy:0};pointer=new n;pointing=!1;raycaster=new le;plane=new e(new z(0,0,1),0);ground=new e(new z(0,1,0),0);scratch=new z;labels=[];names=[];packet=new z;reply=new z;gaze=new z;iris;cutter=new s1(e=>this.relay.deliver(e));lit=[];held;relay=new i1(e=>this.cutter.order({name:e,count:this.quality.particles}),(e,t)=>{this.architecture.place(e,t),this.statue=t.info.size});statue;last=0;frames=0;pace=new n0;attention=new r0;sky=Cn(0);travel=0;intro=0;drawn=0;dressed=!1;warm=!1;mirrored=!1;overruns=new Map;effort=.35;request=0;lost=!1;ready=!1;wanted=!0;constructor(e){this.options=e;let{canvas:t,coarsePointer:n,reducedMotion:r}=e;this.world=e.world,this.view=e.view,this.orbit=new S1(r),this.renderer=new ms({canvas:t,antialias:!1,powerPreference:`high-performance`}),this.renderer.setClearColor(131844,1);let i=a5(this.renderer.getContext()),a=tv(i,n),o=_v(i);this.quality=av(a,o),this.governor=new mv(o,e=>{this.quality=av(a,e),vv(i,e),this.resize()}),this.lamps=new eu(this.uniforms.uLamps.value,r),this.floor=new v_(this.uniforms,e.assets),this.surroundings=new rx(this.uniforms,this.floor),this.surroundings.add(e.place,e.assets),this.surroundings.enter(e.place),this.prepared.add(e.place),this.wish={place:e.place,seconds:0},this.passage=new C4(this.uniforms,e.assets.textures.tConcrete),this.architecture=new rg(this.uniforms,this.air,this.quality,n?.03:.0215,this.floor.water.surface),this.shock=new ef(this.uniforms),this.projectors=new r3(this.uniforms),this.shade=new _p(this.uniforms),this.rain=new w3(this.uniforms,this.quality.rain),this.storm=new hg(this.uniforms);let s=n?9:18;this.sear=new t8(this.uniforms,r),this.charge=new a_(this.uniforms),this.iris=new ll(this.uniforms),this.scar=new Tb(this.uniforms,this.floor.water.surface,s),this.whirl=new Sm(this.uniforms),this.heart=new dh(this.uniforms),this.pulse=new m3(this.uniforms,this.heart),this.knot=new sy(this.uniforms,Math.round(this.quality.packets*.6),r),this.other=new s2(this.uniforms,Math.round(this.quality.packets*.4),r),this.crowd=new d_(this.uniforms,Math.round(this.quality.dust*.24)),this.gates=new n1(this.uniforms,Math.round(this.quality.dust*.3),r),this.blaze=new lm(this.uniforms,r),this.torch=new p8(this.uniforms,r),this.shines=new sb(this.uniforms),this.blueprint=new tx(this.uniforms,r),this.spark=new db(this.uniforms,ox),this.answer=new db(this.uniforms,sx),this.post=new T0(this.uniforms,this.quality,this.renderer.extensions.has(`EXT_color_buffer_float`)),this.scene.add(this.surroundings.group,this.passage.group,this.floor.mesh,this.architecture.group,this.projectors.mesh,this.rain.mesh,this.storm.mesh,this.charge.mesh,this.scar.current,this.scar.steam,this.knot.mesh,this.knot.ring,this.other.knot.mesh,this.crowd.mesh,this.gates.iris,this.gates.sparks,this.spark.mesh,this.answer.mesh);let c=[this.surroundings.group,this.passage.group,this.floor.mesh];for(let e of this.scene.children)c.includes(e)||e.traverse(e=>e.layers.set(2));this.uniforms.uWell.value=Number(this.below),this.resize(),this.rig=new on(ht(this.view,this)),new ResizeObserver(()=>{this.request?this.outgrown=!0:this.resize()}).observe(t),addEventListener(`pointermove`,e=>this.point(e),{passive:!0});for(let e of[`pointermove`,`pointerdown`,`keydown`,`scroll`,`focus`])addEventListener(e,()=>this.attention.notice(performance.now()),{passive:!0});addEventListener(`pointerup`,e=>e.pointerType===`touch`&&this.rest());for(let e of[`pointerdown`,`keydown`,`wheel`])addEventListener(e,()=>this.leftFrom&&this.trip?.hurry(),{passive:!0});addEventListener(`pointercancel`,()=>this.rest()),document.documentElement.addEventListener(`pointerleave`,()=>this.rest()),t.addEventListener(`webglcontextlost`,()=>{this.lost=!0,this.halt(),e.onLabels(this.labels,!1)}),t.addEventListener(`webglcontextrestored`,async()=>{await this.surroundings.revive(),this.lost=!1,this.resize(),this.wanted&&this.resume()}),this.build(),this.dress()}get waiting(){return this.warm&&this.dressed?!1:this.options.reducedMotion||this.intro>=m5}async dress(){await this.options.assets.dress(e=>(this.renderer.initTexture(e),i5())),this.dressed=!0,this.open()}get shared(){return this.options.assets.shared}has(e){return this.surroundings.has(e)}async prepare(e,t){if(this.has(e))return t.dispose();let n=this.surroundings.add(e,t);await t.whole,await t.dress(e=>(this.renderer.initTexture(e),i5()));let r=this.camera.clone();r.layers.enableAll(),this.renderer.setRenderTarget(this.post.main);let i=[...n.children,...this.passage.group.children];await Promise.all(i.map(e=>this.renderer.compileAsync(e,r,this.scene)));for(let e of i)await this.prime(e,r);this.prepared.add(e)}get below(){return this.here===`shaft`}moveTo(e){if(this.here!==e){this.mirrored=!1,e===`shaft`&&this.leave(),this.surroundings.enter(e),this.uniforms.uWell.value=Number(this.below),this.warm&&this.showSystem();for(let e of this.prepared)this.surroundings.has(e)||this.prepared.delete(e)}}showSystem(){this.camera.layers.enableAll(),this.below&&this.camera.layers.disable(2)}get here(){return this.surroundings.place}open(){this.options.reducedMotion&&!this.waiting&&(this.intro=this.drawn=9)}async build(){let{renderer:e,scene:t,camera:n,post:r,floor:i}=this;this.warm=!1,n.layers.set(1),await i5();let a=[];t.traverse(e=>`material`in e&&a.push(e));let o=a.filter(e=>e.layers.test(n.layers));e.setRenderTarget(r.main);let s=o.map(r=>e.compileAsync(r,n,t));s.push(r.compile(e)),await i5(),e.setRenderTarget(r.main);let[c,l]=[!0,!1].map(e=>a.filter(t=>t.visible===e)),u=c.map(r=>e.compileAsync(r,n,t));u.push(i.water.compile(e));let d=l.map(r=>e.compileAsync(r,n,t));await i5(),this.architecture.empty&&this.architecture.show(this.world.def,this.layout,!1),await Promise.all(s);for(let t of r.passes(e))t(),await i5();this.ready=!0,this.wanted&&this.resume();for(let e of this.options.ahead)await i5(),this.architecture.prepare(e,this.layout);await Promise.all(u);let f=n.clone();f.layers.enableAll();let{late:p,whole:m}=this.options.assets,h=e=>Number(p.has(e.geometry));c.sort((e,t)=>h(e)-h(t));for(let e of c)h(e)&&await m,await this.prime(e,f);this.showSystem(),this.warm=!0,this.open(),await Promise.all(d);for(let e of l)await this.prime(e,f)}async prime(e,t){let{renderer:n,post:r,floor:i}=this,a=t=>{let{visible:n}=e;return e.visible=!0,t(),e.visible=n,this.mirrored=!1,i5()};await a(()=>{n.setRenderTarget(r.main),n.render(e,t)}),await a(()=>i.prime(n,e,t))}show(e){let t=e.def!==this.world.def&&!this.options.reducedMotion;this.world=e;for(let e of this.mends)e.level=0;this.trace(void 0),this.leave(),this.knot.clear(),this.other.clear(),this.whirl.clear(),this.heart.clear(),this.pulse.clear(),this.sear.clear(),this.charge.clear(),t&&(this.gates.clear(),this.names.length=this.labels.length=0),this.overruns.clear(),this.architecture.show(e.def,this.layout,t),t&&(this.uniforms.uMix.value=this.uniforms.uPulse.value=0)}focusOn(e){this.focus=new Set(e)}trace(e){e!==this.traced&&(this.traced=e,this.near=e?en(this.world.def,e):new Set)}ride(e){this.comparing=!1,this.riding=new _2(this.world,e)}enter(e){let t=this.world.def.nodes.find(t=>t.id===e);return!t||!n5.has(t.kind)||this.empty(e)?!1:(this.riding=void 0,this.comparing=!1,this.inside=e,!0)}empty(e){let{down:t,bypassed:n}=this.world.nodes[e];return t>0||n}mend(e){return ln(this.world.nodes[e])?(this.leave(),this.mending=e,!0):!1}squeeze(e){return _n(this.world.nodes[e])?(this.leave(),this.squeezing=this.knot.held=e,!0):!1}leave(){this.riding=this.inside=this.pouring=this.recalled=this.story=void 0,this.mending=this.squeezing=this.knot.held=void 0,this.arrival=this.still=void 0,this.comparing=!1,this.tempo=1}mirror(e){this.other.show(e),e||(this.comparing=!1)}compare(){this.leave(),this.trace(void 0),this.comparing=!0}get shore(){let e=this.scratch.set(0,0,this.comparing?0:ix).project(this.camera);return{x:(e.x*.5+.5)*this.width,y:(.5-e.y*.5)*this.height}}stopTime(){if(this.below)return!1;let{story:e,riding:t,inside:n,pouring:r,mending:i,squeezing:a,comparing:o}=this;if(e)this.still=(e.incident.lastFall(e.at)??e.incident.falls[0]).id;else if(t||n||r||i||a||o)return!1;else this.still=this.midair;return this.still!==void 0}goOn(){this.still=void 0}get midair(){if(this.options.reducedMotion)return;let{def:e,nodes:t}=this.world,{uN:n,uRise:r}=this.uniforms;return(e.nodes.find(({id:e},r)=>{let{y:i}=n.value[r];return t[e].down>0&&Number.isFinite(t[e].down)&&i>.01&&i<.998})??e.nodes.find((e,t)=>r.value[t]<1))?.id}get standing(){return!this.waiting&&!this.lost&&this.intro>=4.6}develop(){return this.blueprint.print()}print(e,t,n){if(!this.standing)return;let{renderer:r,camera:i,uniforms:a,post:o}=this,{width:s,height:c}=this,l=[s,c,this.ratioFor(s,c)],{hidden:u}=this,{uPlan:d,uOther:f}=a,p=d.value.clone(),m=f.value.y;f.value.y=0,this.fit(e,t,n),this.hidden=0,a.uIris.value.y=a.uVeil.value=a.uRush.value.z=0,o.drops.uniforms.uWet.value=0,d.value.set(0,3.2,0,60);let h=Ct(this.world.def.slug,this),{turn:g,height:_}=this.orbit;this.stand(h,O.degToRad(h.turn+g),Math.max(.6,h.height+_)),r.setRenderTarget(o.main),r.render(this.scene,i);let{width:v,height:y}=o.main,b=new T(v,y,{depthBuffer:!1}),x=i.position.distanceTo(this.target);o.render(r,i,x,!1,void 0,b);let S=h5(r,b),C=this.world.def.nodes.map((e,t)=>({...this.nameUnder(t),dx:0,dy:0}));return yy(C,this.outlines(),e),d.value.copy(p),f.value.y=m,this.fit(...l),this.hidden=u,this.moveCamera(1e-4),{picture:S,names:C.map(({x:e,y:t,dx:n,dy:r})=>({x:e+n,y:t+r}))}}draft(e){return this.standing?(this.point(e),this.blueprint.held=!0):!1}get drafting(){return this.blueprint.held}finish(){this.blueprint.held=!1}arrive(e){!this.options.reducedMotion&&this.world.nodes[e]&&(this.arrival={id:e,seconds:0},this.rig.jump(this.goal()))}get subject(){let{arrival:e}=this;return e&&gc(e.id,e.seconds,e.next)}recall(e){this.leave(),this.trace(void 0),this.recalled=e.falls[0].id,this.story={incident:e,at:e.seconds,held:!1},this.returning={seconds:0,side:this.rig.pose.turn+this.orbit.turn>2?-1:1},this.uniforms.uPulse.value=0}follows({at:e,tempo:t,held:n}){this.story&&(Object.assign(this.story,{at:e,held:n}),this.options.reducedMotion||(this.tempo=t))}pour(e){this.leave(),this.pouring=e}nodeAt(e,t){let{uForm:n,uMix:r,uAway:i}=this.uniforms;if(this.trip||this.below||n.value<.85||r.value<.85||i.value>.1)return;let a=this.outlines().map(e=>({...e,halfWidth:e.halfWidth*1.3,halfHeight:e.halfHeight*1.3}));return nn(a,e,t)}knotAt(e,t){let n=this.knot.reachable;if(n===void 0||this.trip||this.below||this.uniforms.uAway.value>.1)return;let{place:r}=this.knot,i=this.scratch.set(r.x,r.y,r.z),a=this.height/(2*Math.tan(O.degToRad(this.camera.fov/2))),o=Math.max(26,r.w*a/i.distanceTo(this.camera.position));i.project(this.camera);let s={id:``,x:(i.x*.5+.5)*this.width,y:(.5-i.y*.5)*this.height,halfWidth:o,halfHeight:o};return nn([s,...this.outlines()],e,t)===``?this.world.def.nodes[n].id:void 0}outlines(){let e=this.height/(2*Math.tan(O.degToRad(this.camera.fov/2))),t=mu(this.layout);return this.world.def.nodes.map((n,r)=>{let i=this.scratch.copy(this.uniforms.uC.value[r]),a=e*t/i.distanceTo(this.camera.position);i.project(this.camera);let o=n.kind===`queue`,s=(o?.32:.52)*a,c=s*vf(this.uniforms.uN.value[r].w);return{id:n.id,x:(i.x*.5+.5)*this.width,y:(.5-i.y*.5)*this.height-(c-s),halfWidth:(o?.65:.52)*a,halfHeight:c}})}stage(e){this.relay.want(e)}light(e){this.lit=e}turn(e){this.held=e}get knob(){return this.uniforms.uKnob.value.getComponent(Math.round(this.relay.swap))}aim(e){this.view=e}drop(e){let t=this.world.def.nodes.find(t=>t.id===e);if(!t)return;let n=au(t,this.layout),r=this.world.nodes[e].down>1&&this.storm.strike(n);r&&t.kind===`store`&&this.lamps.cut();let{x:i,z:a}=n,o=this.uniforms.uT.value,{water:s}=this.floor;if(s.drop(i,a,o+Cd,1.6),s.drop(i+.4,a+.3,o+Cd*2,.8),this.options.reducedMotion)return;let{uN:c,uC:l}=this.uniforms,u=this.world.def.nodes.flatMap((t,n)=>t.id!==e&&c.value[n].y>.8?n:[]);this.shock.fall(i,a,u,r?1.2:1),u.forEach(e=>{let t=l.value[e],n=o+tf(Math.hypot(t.x-i,t.z-a));for(let[e,r,i]of wx)s.drop(t.x+e*1.6,t.z+r*1.6,n+i*.9,.22)})}recallShock(){if(!this.story||this.options.reducedMotion)return;let{incident:e,at:t}=this.story;this.shock.recall(e.falls.filter(e=>e.at<=t).map(n=>{let{nodes:r}=this.world.def,{x:i,z:a}=au(r.find(e=>e.id===n.id),this.layout),o=r.flatMap(({id:t},r)=>{let i=t===n.id?void 0:e.fateOf(t,n.at);return i&&i.back<0&&i.lay>.5?r:[]});return{x:i,z:a,since:t-n.at,lying:o}}))}holdStorm(){if(!this.story?.held)return;let{incident:e,at:t}=this.story,n=e.lastFall(t),r=n&&this.world.def.nodes.find(e=>e.id===n.id),i=n?t-n.at:1/0,a=this.storm.hold(r&&au(r,this.layout),i);this.lamps.cut(a&&r?.kind===`store`?i:1/0)}surface(e){this.uniforms.uRise.value[e]=0;let{x:t,z:n}=this.uniforms.uC.value[e],r=this.uniforms.uT.value,{water:i}=this.floor;i.drop(t,n,r+r2*.3,1.1);for(let[e,a,o]of wx)i.drop(t+e,n+a,r+r2*o,.4)}pause(){this.wanted=!1,this.halt()}halt(){cancelAnimationFrame(this.request),this.request=0}resume(){if(this.wanted=!0,this.request||this.lost||!this.ready)return;this.last=performance.now(),this.attention.notice(this.last);let e=t=>{this.request=requestAnimationFrame(e);let n=this.attention.on(t,document.hasFocus());this.pace.due(t,this.moving,n)&&(n&&this.warm&&this.governor.frame(t-this.last),this.outgrown&&this.resize(),this.frame((t-this.last)/1e3),this.last=t)};this.request=requestAnimationFrame(e)}frame(e){let t=O.clamp(e,.001,.05),{uniforms:n,renderer:r,camera:i}=this;this.frames++;let a=Math.min(e,.6);if(this.drawn+=a,this.waiting||(this.intro+=a),this.options.onFrame(t),!this.story){let e=+!this.still;this.tempo+=(e-this.tempo)*$(t,this.still?bx:xx),Math.abs(e-this.tempo)<.004&&(this.tempo=e)}n.uStill.value=1-Math.min(1,Math.abs(this.tempo));let o=O.clamp(t*Math.abs(this.tempo),1e-4,.05),s=this.options.reducedMotion?t*.15:t*this.tempo;n.uT.value=Math.max(0,n.uT.value+s),this.holdStorm(),this.story?this.recallShock():this.shock.step(o);let{since:c,faint:l}=this.storm;this.storm.step(o),this.scar.step(o,c,l,(e,t)=>this.floor.water.drop(e,t,n.uT.value,.22)),this.powerOn(t),this.follow(o),this.options.reducedMotion||this.beat(o),this.readWorld(o),this.knot.step(o,this.world),this.other.step(o,this.world,this.layout);let{uOther:u}=n;u.value.x=this.other.level,u.value.z=this.other.alarm,u.value.y+=(Number(this.comparing)-u.value.y)*(this.options.reducedMotion?1:$(o,2.2)),this.sear.step(o,this.world,this.story!==void 0),this.charge.step(o,this.world,this.layout,this.storm.since,this.finger()),!this.options.reducedMotion&&this.whirl.step(o,this.world,this.story)&&this.floor.water.drop(0,0,n.uT.value,1.6),this.gather(o),this.gates.step(o,this.world,this.layout,(e,t)=>this.floor.water.drop(e,t,n.uT.value,.4)),this.blaze.step(o,[this.gates.fire,this.knot.fire,this.sear.fire,this.scar.fire,this.whirl.fire,this.heart.fire,this.charge.fire],this.world,this.layout),this.below&&this.calm(t),this.options.reducedMotion||this.air.step(o);let d=q(this.view),{uAway:f,uShown:p,uTower:m}=n,h=this.options.reducedMotion?1:$(o,2.6);f.value+=(d-f.value)*h;let g=this.relay.shown?mt(this.view,`lab`):0;p.value+=(g-p.value)*h,this.relay.step(o,this.options.reducedMotion||p.value*f.value<.02),n.uSwap.value=this.relay.swap,this.architecture.turn(this.options.reducedMotion?o*.15:o,this.held);let _=this.relay.shown?.info.parts??[];n.uParts.value.forEach((e,t,n)=>{n[t]=e+((this.lit.length?this.lit.includes(_[t])?1.3:0:1)-e)*(1-Math.exp(-o*5))}),m.value+=(mt(this.view,`about`)-m.value)*h;let v=this.trip instanceof l4?tn(this.trip.door):pt(this.view);vt(n.uDoors.value,v,this.options.reducedMotion?9:o);let y=this.world.waiting*10;n.uFiled.value+=(y-n.uFiled.value)*$(o,3.5),n.uNear.value=Number(this.layout===`wide`&&this.quality.softFocus&&!this.trip),this.moveCamera(t),this.goPlaces(t),this.focusLens(t),this.wetLens(t);let{def:b,nodes:x}=this.world,S=(b.nodes.every(e=>x[e.id].down>0)?1:this.lamps.darkness)*Cx(this.intro,3,4.6),C=this.below?0:this.whirl.level,w=this.pointing?1:1-.8*C;this.night=S*(1-.8*C),this.torch.step(t,S*w,this.pointing?this.pointer:void 0,i),this.projectors.step(o,b.nodes.length,this.layout);let T=this.traced??this.mending??this.squeezing??this.still,E=this.blueprint.held||this.lamps.darkness>.5;if(this.shade.step(t,this.projectors.aims,T||E?void 0:this.finger()),this.blueprint.step(t,this.pointer,i,this.storm.since),!this.options.reducedMotion){let{uRain:e,uSoaked:t}=n,i=this.intro<4.6,a=this.intro>2.6&&!this.below?_3(this.options.load()):0;e.value+=(a-e.value)*$(o,i?2.5:1/g3),t.value=this.quality.rain?x3(t.value,e.value,o):0,this.rain.fall(e.value,t.value),this.floor.water.rain=e.value,this.warm&&this.floor.water.step(r,n.uT.value,o),n.uStir.value=this.floor.water.unrest}this.draw(),this.placeLabels(t)}draw(){let{renderer:e,camera:t,quality:n}=this,{uOther:r}=this.uniforms;if(this.warm&&(!this.mirrored||this.frames%n.reflectionEvery===0)){this.mirrored=!0;let{other:n,knot:i}=this;this.floor.close=r.value.y>.02;let a=[this.architecture.dust,this.rain.mesh];n.shows&&a.push(i.mesh,i.ring);let{uSoaked:o}=this.uniforms,s=o.value;o.value=0,n.draw(()=>this.floor.reflect(e,this.scene,t,a)),o.value=s}e.setRenderTarget(this.post.main),e.render(this.scene,t);let i=this.below&&!this.trip?s5:t.position.distanceTo(this.target);this.post.render(e,t,i,n.softFocus,this.iris)}get moving(){return this.intro<5||this.uniforms.uMix.value<1||this.uniforms.uFlash.value>.03||this.riding!==void 0||this.inside!==void 0||this.mending!==void 0||this.squeezing!==void 0||this.recalled!==void 0||this.arrival!==void 0||this.still!==void 0||this.press>0||this.heart.beating||!this.blueprint.shut||this.travel>lx}calm(e){let{uFlash:t,uBlaze:n,uWhirl:r,uHolo:i,uDeep:a,uRain:o,uSoaked:s,uMains:c,uAt:l,uT:u}=this.uniforms;t.value=n.value.w=r.value=i.value=a.value=0,o.value=s.value=0;let{def:d,nodes:f}=this.world,p=d.nodes.every(e=>f[e.id].down>0);if(this.supply=p?0:Math.min(1,this.supply+e/u5),c.value=14*this.supply,l.value+=(this.camera.position.y-l.value)*(this.trip?1:$(e,4)),(this.sinceDrip+=e)<l5)return;this.sinceDrip=0;let m=u.value*2.4,h=1+3*Math.abs(Math.sin(u.value*1.3));this.floor.water.drop(Math.sin(m)*h,Math.cos(m)*h,u.value,.35)}powerOn(e){let{uniforms:t,intro:n}=this;t.uLines.value=Cx(Math.max(n,this.drawn),0,2.4)*52,t.uWave.value=n>4.4?60:Cx(n,.8,4.4)*50;let r=.35+.65*Cx(n,1.4,4);this.frames%ux===1&&(this.sky=Cn(this.options.hour())),t.uCool.value.fromArray(this.sky.shade).multiplyScalar(r),t.uBeam.value.fromArray(this.sky.beam).multiplyScalar(r);for(let e of[t.uCool.value,t.uBeam.value])e.addScaledVector(ug,t.uFlash.value);let i=(this.below?1:this.sky.lamps)*Cx(n,3,4.6)*this.flicker(n);t.uNight.value=Cx(this.sky.lamps,.92,1),t.uDeep.value=Cx(n,3.4,4.6)*this.lamps.powered/14,t.uWarm.value.copy(cx).multiplyScalar(i),t.uForm.value=O.clamp((n-2)/2.6,0,1),t.uHolo.value=t.uForm.value*(.8+.8*this.effort)*this.swell,t.uPulse.value<60&&(t.uPulse.value+=e*17),t.uMix.value=Math.min(1,t.uMix.value+e/1.7)}flicker(e){return e>4.2||Math.sin(e*41)>-.35?1:.25}place=e=>this.uniforms.uC.value[this.world.def.nodes.findIndex(t=>t.id===e)];follow(e){this.inside&&this.empty(this.inside)&&this.leave(),this.riding?.step(e,this.world),this.riding?.over&&this.leave();let t=this.options.reducedMotion?void 0:this.riding,n=t?.at(this.packet,this.place),r=t?.closing?void 0:n,i=t?.answerAt(this.reply,this.place);this.spark.step(e,r),this.answer.step(e,i),this.gaze.copy(this.packet),i&&this.gaze.lerp(i,.5)}gather(e){if(this.options.reducedMotion)return;let t=this.pouring?this.place(this.pouring):void 0;if(this.press=this.crowd.step(e,t),this.sinceDrop+=e,!t||this.sinceDrop<.3)return;this.sinceDrop=0;let n=this.uniforms.uT.value,r=n*2.4,{water:i}=this.floor;i.drop(t.x+Math.sin(r)*.7,t.z+Math.cos(r)*.7,n,this.press*.6)}finger(){if(!(!this.pointing||this.riding||this.inside||this.pouring))return this.raycaster.setFromCamera(this.pointer,this.camera),this.raycaster.ray}ripple(e,t){if(this.sinceRipple+=e,this.sinceRipple<.24)return;this.sinceRipple=0;let n=this.uniforms.uT.value,r=n*3.1;this.floor.water.drop(t.x+Math.sin(r)*.6,t.z+Math.cos(r)*.6,n,.5)}beat(e){let{uniforms:t}=this;this.heart.step(e,this.world,this.story,(e,n)=>{if(this.tempo<=0)return;let{x:r,z:i}=t.uC.value[e];this.floor.water.drop(r,i,t.uT.value,.9*n)})&&this.tempo>0&&(t.uPulse.value=0);let n=this.standing&&t.uMix.value===1&&t.uAway.value<.02,r=this.options.load(),i=e=>(n,r)=>{let{x:i,z:a}=t.uC.value[n];this.floor.water.drop(i,a,t.uT.value,e*r)},a=e=>i(.6)(e,1);this.swell=this.pulse.step(e,this.world,r,n,i(.7),a)}readWorld(e){let{world:t,uniforms:n,focus:r,riding:i,pouring:a}=this,{traced:o,near:s,inside:c}=this;this.mending&&t.nodes[this.mending].down<=0&&(this.mending=void 0);let{mending:l,squeezing:u}=this;u&&!_n(t.nodes[u])&&this.leave();let d=e=>f(e)*(this.heart.asleep(e)?t5:1),f=e=>l||u?1:a?e===a?Tx:1:c?e===c?1:e5:i?.closing?i.shines(e)?Tx:Ex:i?e===i.here?Tx:i.passed(e)?1:Ex:e===o?Tx:o?s.has(e)?1:Ex:r.size===0||r.has(e)?1:0,p=$(e,this.heart.beating?12:o?9:4),m=$(e,7),h=0,g=!1;t.def.nodes.forEach((r,i)=>{let a=t.nodes[r.id],o=n.uN.value[i],s=Ey(r,a),u=t2(t,r.id),f=n.uCable.value,_=this.options.reducedMotion?1:e/dx;if(f[i]+=O.clamp(Number(a.bypassed)-f[i],-_,_),r.kind===`queue`){this.switchBreaker(n.uBreak.value[i],a,e);let t=n.uPause.value[i],r=Number(a.backoff&&!a.breaker);t.x+=(r-t.x)*(this.options.reducedMotion?1:$(e,6)),!r&&t.x<.01&&(t.x=0),t.y=ty(a)}o.x+=(s-o.x)*m,h+=s/t.def.nodes.length,!this.recalled&&a.overrun>(this.overruns.get(r.id)??0)&&this.drop(r.id),this.overruns.set(r.id,a.overrun);let v=n.uRise.value,y=this.options.reducedMotion?void 0:this.story?.incident.fateOf(r.id,this.story.at),b=this.mends[i],x=!this.options.reducedMotion&&!y&&b.step(e,a,l===r.id,o.y);if(n.uMend.value[i]=y?0:b.level,y){let e=1-Math.exp(-3*y.lay),t=y.back>=0;t&&this.tempo>0&&o.y>.95&&v[i]===1&&this.surface(i),v[i]=t&&e>.95?Math.min(1,y.back/r2):1,o.y=t?e*Math.exp(-3*y.back):e}else a.down>0||b.level>0?v[i]=1:o.y>.95&&v[i]===1&&!this.options.reducedMotion?this.surface(i):v[i]=Math.min(1,v[i]+e/r2),o.y+=(Number(a.down>0||x)-o.y)*$(e,3);this.options.reducedMotion||this.standBeside(i,a,e),o.z+=(u-o.z)*m*.5;let S=a.down>0||v[i]===0;o.w=b.level>0&&!y?r.min:S||this.options.reducedMotion?a.instances:yf(o.w,a.instances,e);let C=n.uKept.value[i],w=1-.72*this.knot.grasp;C.x=Tf(a,o.y,v[i],n.uAside.value[i].w)*w,C.y=Ef(a),C.z=a.down>0?ep(a,r.min):o.w,g||=C.x>0;let T=n.uLit.value;T[i]+=(d(r.id)-T[i])*p;let E=n.uOpen.value;E[i]+=(Number(r.id===c)-E[i])*$(e,1/lf)}),this.architecture.keeping=g||this.other.shows,l&&!this.options.reducedMotion&&this.ripple(e,this.place(l)),this.effort+=(h-this.effort)*$(e,2);let _=t.def.nodes.map(({id:e})=>t.nodes[e].down>0||this.heart.asleep(e));this.lamps.step(e,this.camera.position,n.uC.value,n.uN.value,_),n.uMains.value=this.lamps.powered,t.flow.forEach((e,n)=>{let r=this.architecture.flow[n],{from:s,to:l}=t.def.links[n],f=i?.closing&&i.takes(s,l);r.x+=((f?Math.max(e,r5):e)-r.x)*m;let h=i?i.closing?i.takes(s,l):i.link?.[0]===s&&i.link[1]===l:s===(c??o)||l===(c??o),[g,_]=[t.nodes[s],t.nodes[l]],v=g.down>0&&_.down>0||g.open>0||_.open>0?0:(c||o||i)&&!a&&!u?h?Tx:Ex:d(s)*d(l);r.z+=(v-r.z)*p}),this.redirect(d,e),n2(t.success,n.uGlow.value)}redirect(e,t){let{world:n,uniforms:r}=this,{nodes:i}=n.def,a=i.findIndex(e=>n.nodes[e.id].fallback),o=a<0?void 0:dn(n.def,i[a].id);if(o===void 0){let e=this.architecture.detour(this.scratch,this.scratch,0);e.x=e.z=0;return}let{id:s}=i[a],c=n.nodes[s],[l,u]=[r.uBefore.value[a],r.uC.value[a]],{x:d,y:f}=r.uBreak.value[a],p=(.045*d+.3*f)/Math.max(l.distanceTo(u),.5),m=g2(this.scratch,l,u,1-p),h=r.uC.value[i.findIndex(e=>e.id===o)],g=this.architecture.detour(h,m,Math.min(1,c.age/fx));g.x+=(c.served*px-g.x)*$(t,5),g.z+=(Number(c.served>0)*Math.max(e(s),e(o))-g.z)*$(t,4)}standBeside(e,t,n){let r=this.uniforms.uAside.value[e],{beside:i,lying:a}=bh(t),o=this.story?1:n/fh;r.w+=O.clamp(i-r.w,-o,o),r.z=a,this.architecture.stand(e);let s=this.uniforms.uCopy.value[e],{id:c,kind:l}=this.world.def.nodes[e];if(l!==`store`)return;let u=c===this.traced&&!this.inside&&!this.riding&&t.down<=0&&t.standby===0,d=t.standby>0&&r.w<1,f=u||d||un(this.world,c);s.z+=(Number(f)-s.z)*$(n,f?5:3),s.z<.003&&!f&&(s.z=0);let{gone:p,way:m,missing:h}=Ch(t);this.uniforms.uLost.value[e].set(p,m);let g=p>0?h:xh(t.lag);if(s.w+=(g-s.w)*(this.story?1:$(n,6)),m<=0||m>.6||this.story||(this.sinceLeft+=n,this.sinceLeft<.3))return;this.sinceLeft=0;let{x:_,z:v}=this.uniforms.uC.value[e],y=this.uniforms.uT.value*5,{water:b}=this.floor,[x,S]=[Math.sin(y)*.7,Math.cos(y*1.3)*.6];b.drop(_-r.x+x,v-ph*r.w+S,this.uniforms.uT.value,.35)}switchBreaker(e,t,n){let r=t.open>0,i=this.options.reducedMotion;e.x+=(Number(t.breaker)-e.x)*(i?1:$(n,6)),e.y+=(Number(r)-e.y)*(i?1:$(n,r?16:7));let a=t.open<mx||t.open>3-mx;e.z+=(Number(r&&a&&!i)-e.z)*$(n,14),e.w+=(Number(t.served>0)-e.w)*(i?1:$(n,5))}goal(){let e=this.shot();if(!this.still||this.options.reducedMotion)return e;let t=this.world.def.nodes.findIndex(e=>e.id===this.still),{y:n}=this.uniforms.uN.value[t];return this.moment.copy(this.uniforms.uC.value[t]).multiply({x:1,y:1-.55*n,z:1}),pn(e,this.moment,this.layout)}shot(){if(this.riding&&!this.riding.closing&&!this.options.reducedMotion)return y2(this.gaze,this.layout);if(this.inside&&!this.options.reducedMotion)return this.closeTo(this.inside);if(this.squeezing&&!this.options.reducedMotion){let{to:e}=this.world.def.links.find(e=>e.from===this.squeezing);return this.closeTo(e,ax)}let e=gt(ht(this.view,this),this.below?0:this.whirl.level,this.layout);if(this.comparing)return Sn(e,this.layout,this.width/this.height);if(this.recalled&&!this.options.reducedMotion){let{seconds:t,side:n}=this.returning;return Et(e,this.place(this.recalled),n,t,this.layout)}if(this.arrival){let{id:t,seconds:n,next:r}=this.arrival,i=cc(this.closeTo(t,Es),e,n);return r?vc(i,this.closeTo(r.id,uc),e,r):i}if(this.focus.size===0||this.layout!==`wide`)return e;let t=this.scratch.set(0,0,0);return this.world.def.nodes.forEach((e,n)=>{this.focus.has(e.id)&&t.add(this.uniforms.uC.value[n])}),xn(e,t.divideScalar(this.focus.size))}wetLens(e){let{iris:t,post:n,uniforms:r}=this,i=this.story||this.still||this.quality.rain===0?0:Cx(t.open,.4,.8);n.drops.step(e,r.uRain.value*i,this.width/this.height,t.aim)}focusLens(e){let{iris:t,camera:n,arrival:r,world:i,uniforms:a}=this;if(this.options.reducedMotion)return;if(this.riding&&!this.riding.closing)return t.step(e,n,this.gaze,.6);if(this.still)return t.step(e,n,this.moment,.9);let o=this.inside??(r&&_c(r.id,r.seconds,r.next)),s=i.def.nodes.findIndex(e=>e.id===o);if(s<0)return t.step(e,n,void 0);let c=a.uTall.value[s]*vf(a.uN.value[s].w);t.step(e,n,a.uC.value[s],c/2+.3)}closeTo(e,t){let n=this.world.def.nodes.findIndex(t=>t.id===e),{x:r,y:i,z:a}=this.uniforms.uC.value[n],o=this.uniforms.uTall.value[n],s=o*vf(this.uniforms.uN.value[n].w),c=mu(this.layout)*(this.world.def.nodes[n].kind===`queue`?1.5:1);return ff({x:r,y:i+(s-o)/2,z:a,tall:s,wide:c},this.layout,this.width/this.height,t)}moveCamera(e){let{rig:t,mouse:n,camera:r,orbit:i}=this;this.still||(this.returning.seconds+=e);let{arrival:a}=this;if(a&&!this.still&&(a.seconds>0||this.world.nodes[a.id].down>0)){a.seconds+=e;let t=a.next?void 0:mc(this.world,a.id);t&&(a.next={id:t,seconds:0,over:0}),a.next&&hc(a.next,this.world,e);let n=this.world.nodes[a.id].down>0;(a.next?yc(a.next):lc(a.seconds)&&!n)&&(this.arrival=void 0)}let o=this.goal(),s=this.layout===`wide`,{height:c}=o;i.step(e,o,s,this.below?[c-c5,c+c5]:void 0),this.options.reducedMotion?t.jump(o):(t.follow(o,e,this.riding?.closing===!1?yx:vx),n.sx+=(n.x-n.sx)*$(e,3),n.sy+=(n.y-n.sy)*$(e,3));let l=this.before.copy(r.position);this.look(t.pose),this.travel=l.distanceTo(r.position)/e}look(e){let{rig:t,mouse:n,orbit:r}=this,i=this.layout===`wide`,a=1-Cx(this.intro,.2,4.2),o=O.degToRad(e.turn+r.turn)-n.sx*.075,{pan:s,look:c,shift:l,lift:u}=e,d=Math.min(Math.max(.6,e.height+r.height+n.sy*.55+a*2.6),this.below?xt-.7:1/0),f=i?b1(e,e.turn+r.turn,d):{back:e.back,fov:e.fov,height:d};this.stand({back:f.back*(1+(this.below?0:a*.3)),fov:f.fov+a*8+this.press*3,pan:s,look:c,shift:l,lift:u},o,f.height,-n.sx*.006-O.clamp(t.turning*Sx,-.02,.02)),Object.assign(this.cut,{shift:l,lift:u})}goPlaces(e){let{view:t,wish:n,prepared:r,uniforms:i}=this,[a,o]=t.places??o5,s=t.blend<.5?a:o;if(s===n.place?n.seconds+=e:this.wish={place:s,seconds:0},this.intro<4.6||this.blink||this.options.reducedMotion){this.blinkTo(s,e,a!==o);return}let c=a!==o,l=ft(t.blend);if(!this.trip){if(c&&r.has(a)&&r.has(o)){let e=+(this.here===o);e!==l&&(this.trip=g4(a,o,e)),this.leftFrom=void 0}else if(!c&&s!==this.here&&r.has(s)){if(this.wish.seconds>d5)return this.blinkTo(s,e,!1);this.leave(),this.trip=g4(this.here,s),this.leftFrom=this.captured(new b2),this.orbit.forget(),this.rig.jump(this.goal())}}let{trip:u}=this;if(!u)return;let d=c&&u.from===a&&u.to===o;if(u.step(e,d?l:+(u.to===s)),(u.at===0||u.at===1)&&(!d||l===u.at)){this.moveTo(u.place),this.trip=this.leftFrom=void 0,this.passage.hide(),i.uVeil.value=i.uRush.value.z=0,this.rig.jump(this.goal()),this.look(this.rig.pose);return}let{start:f,end:p,now:m}=this.stands;this.leftFrom?f.copy(this.leftFrom):(this.look(ht({...t,to:t.from,blend:0},this)),this.captured(f)),this.look(this.leftFrom?this.rig.pose:ht({...t,from:t.to,blend:1},this)),this.captured(p),u.lay(f,p),u.stand(f,p,m),this.moveTo(u.place),u instanceof l4?u.place===u.from?this.passage.leave(u.door):this.passage.arrive(o4(p),bt[tn(u.door)].tint):this.passage.hide(),i.uVeil.value=u.veil,this.stepInto(m),this.rush(e)}captured(e){let{position:t,quaternion:n,fov:r}=this.camera;return e.position.copy(t),e.turn.copy(n),Object.assign(e,{fov:r,...this.cut})}stepInto({position:e,turn:t,fov:n,shift:r,lift:i}){let{camera:a}=this;a.position.copy(e),a.quaternion.copy(t),a.fov=n,this.offset(r,i),this.surroundings.seenFrom(e),this.target.set(0,0,-11).applyQuaternion(t).add(e)}rush(e){let{camera:t,before:n}=this,{uRush:r}=this.uniforms,i=this.scratch.copy(t.position).sub(n),a=i.length()/e;if(this.travel=a,a<1)return void(r.value.z=0);i.normalize();let o=i.dot(t.getWorldDirection(this.moment)),s=i.multiplyScalar(Math.sign(o)*30).add(t.position).project(t),c=Math.min(1,a/p5)*Cx(Math.abs(o),.6,.95);r.value.set(s.x*.5+.5,s.y*.5+.5,c*.05)}blinkTo(e,t,n){let{uVeil:r}=this.uniforms;if(!this.blink){if(e===this.here||!this.prepared.has(e))return;if(n||this.intro<2)return this.moveTo(e);this.blink={to:e,seconds:0}}let{blink:i}=this;i.seconds+=t;let a=i.seconds;r.value=a<f5?Cx(a,0,f5):1-Cx(a,f5,f5*2.6),a>=f5&&this.moveTo(i.to),a>=f5*2.6&&(this.blink=void 0)}stand(e,t,n,r=0){let{target:i,camera:a}=this;i.set(e.pan,e.look,0),a.position.set(Math.sin(t)*e.back,n,Math.cos(t)*e.back),a.fov=e.fov,a.lookAt(i),a.rotateZ(r),this.offset(e.shift,e.lift),this.surroundings.seenFrom(a.position)}offset(e,t){let{camera:n,width:r,height:i}=this;n.setViewOffset(r,i,-e*r,t*i,r,i),n.updateMatrixWorld()}get shining(){let{night:e,camera:t,width:n,height:r}=this;return this.shines.read(this.world.def.nodes.length,e,t,n,r)}nameUnder(e){let{wide:t=0,tall:n=0,above:r=0}=this.options.nameSizes()[e]??{},i=this.scratch.copy(this.uniforms.uC.value[e]);return i.y-=(this.world.def.nodes[e].kind===`queue`?.42:.66)*hx[this.layout],i.project(this.camera),{x:(i.x*.5+.5)*this.width,y:(.5-i.y*.5)*this.height+r,wide:t,tall:n}}placeLabels(e){let{nodes:t}=this.world.def,{labels:n,names:r}=this,i=this.options.nameSizes();n.length=r.length=t.length,t.forEach((e,t)=>{r[t]=Object.assign(r[t]??={..._x},this.nameUnder(t))}),this.frames%gx===0&&yy(r,this.outlines(),this.width),r.forEach(({x:t,y:r,dx:a,dy:o},s)=>{let c=n[s]??={x:t,y:r,dx:a,dy:o},l=this.options.reducedMotion?1:$(e,7);c.dx+=(a-c.dx)*l,c.dy+=(o-c.dy)*l,c.x=t+c.dx,c.y=r-(i[s]?.above??0)+c.dy});let{uForm:a,uMix:o}=this.uniforms,s=!this.trip||this.trip.at===0||this.trip.legs[1]>.94;this.options.onLabels(this.labels,s&&a.value>.85&&o.value>.85)}resize(){this.outgrown=!1;let{canvas:e}=this.options,[t,n]=[Math.max(1,e.clientWidth),Math.max(1,e.clientHeight)];this.measure(t,n,this.ratioFor(t,n)),this.hidden=Math.max(0,this.height-document.documentElement.clientHeight);let r=iu(this.width,this.height);r!==this.layout&&(this.layout=r,this.architecture.empty||this.architecture.show(this.world.def,r,!1))}ratioFor(e,t){return ov(this.quality,e,t,devicePixelRatio||1)}measure(e,t,n){let r=e=>Math.max(2,Math.floor(e*n));this.renderer.setSize(r(e),r(t),!1),this.fit(e,t,n)}fit(e,t,n){this.mirrored=!1,this.width=e,this.height=t;let r=Math.max(2,Math.floor(this.width*n)),i=Math.max(2,Math.floor(this.height*n));this.post.resize(r,i,cv(this.quality,n)),this.floor.resize(r,i,this.quality.reflectionScale),this.uniforms.uPx.value=i,this.uniforms.uBeamSteps.value=this.quality.beamSteps,this.camera.aspect=this.width/this.height}point(e){this.mouse.x=e.clientX/this.width*2-1,this.mouse.y=1-e.clientY/this.height*2,this.pointer.set(this.mouse.x,this.mouse.y),this.pointing=!0,this.raycaster.setFromCamera(this.pointer,this.camera);let t=this.raycaster.ray.intersectPlane(this.plane,this.scratch);t&&this.air.point(t.x,t.y);let n=this.raycaster.ray.intersectPlane(this.ground,this.scratch);this.floor.water.touch(n?.x,n?.z)}rest(){this.pointing=!1,this.air.release(),this.floor.water.touch(),this.mouse.x=this.mouse.y=0}};export{g5 as Hall};