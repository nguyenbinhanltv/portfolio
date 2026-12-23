import{$ as e,$n as t,$t as n,A as r,An as i,At as a,B as o,Bn as s,Bt as c,C as l,Cn as u,Ct as d,D as f,Dn as p,Dt as m,E as h,Et as g,F as _,Fn as v,Ft as y,G as b,Gn as x,Gt as S,H as C,Hn as w,I as T,In as E,It as D,J as O,Jn as k,Jt as A,K as j,Kn as M,Kt as ee,L as te,Ln as ne,M as re,Mn as ie,Mt as N,N as ae,Nn as oe,Nt as P,O as F,On as se,P as I,Pt as ce,Q as le,Qn as ue,Qt as L,R as de,Rn as fe,Rt as pe,S as me,Sn as he,St as ge,T as _e,Tn as R,Tt as ve,U as z,Un as ye,Vn as B,Vt as be,W as V,Wn as xe,X as H,Xn as Se,Y as Ce,Yn as we,Yt as Te,Z as Ee,Zn as U,Zt as W,_ as et,_n as G,_t as K,a as tt,an as nt,ar as rt,at as it,bn as at,bt as ot,cn as st,ct,d as lt,dn as q,dt as ut,en as dt,er as ft,et as pt,f as mt,fn as ht,g as gt,gn as _t,h as vt,ht as yt,in as bt,ir as J,it as xt,j as St,jn as Ct,jt as wt,k as Tt,kn as Et,kt as en,l as tn,ln as nn,lt as rn,m as an,mn as on,mt as Y,nn as sn,nr as cn,nt as ln,o as un,on as dn,or as fn,ot as pn,p as mn,pn as hn,pt as gn,q as _n,qn as vn,qt as yn,rn as bn,rr as xn,rt as Sn,s as Cn,sn as wn,st as Tn,tn as X,tr as En,tt as er,u as tr,un as nr,ut as rr,v as ir,vt as ar,w as or,wn as sr,wt as cr,x as lr,xn as ur,xt as dr,y as fr,yn as pr,yt as mr,z as hr,zn as gr,zt as _r}from"./Page.astro_astro_type_script_index_0_lang.LSTSwC2g.js";import{c as vr,g as yr,i as br,l as xr,m as Sr,n as Cr,o as wr,p as Tr,r as Er,t as ei,u as ti,v as ni}from"./engine.DIqcQZyn.js";import{t as ri}from"./awaited.D6bZPOKG.js";function ii(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ai(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var oi={alphahash_fragment:``,alphahash_pars_fragment:``,alphamap_fragment:``,alphamap_pars_fragment:``,alphatest_fragment:``,alphatest_pars_fragment:``,aomap_fragment:``,aomap_pars_fragment:``,batching_pars_vertex:``,batching_vertex:``,begin_vertex:``,beginnormal_vertex:``,bsdfs:``,iridescence_fragment:``,bumpmap_pars_fragment:``,clipping_planes_fragment:``,clipping_planes_pars_fragment:``,clipping_planes_pars_vertex:``,clipping_planes_vertex:``,color_fragment:``,color_pars_fragment:``,color_pars_vertex:``,color_vertex:``,common:``,defaultnormal_vertex:``,displacementmap_pars_vertex:``,displacementmap_vertex:``,emissivemap_fragment:``,emissivemap_pars_fragment:``,colorspace_fragment:``,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:``,envmap_common_pars_fragment:``,envmap_pars_fragment:``,envmap_pars_vertex:``,envmap_physical_pars_fragment:``,envmap_vertex:``,fog_vertex:``,fog_pars_vertex:``,fog_fragment:``,fog_pars_fragment:``,gradientmap_pars_fragment:``,lightmap_pars_fragment:``,lights_lambert_fragment:``,lights_lambert_pars_fragment:``,lights_pars_begin:``,lights_toon_fragment:``,lights_toon_pars_fragment:``,lights_phong_fragment:``,lights_phong_pars_fragment:``,lights_physical_fragment:``,lights_physical_pars_fragment:``,lights_fragment_begin:``,lights_fragment_maps:``,lights_fragment_end:``,lightprobes_pars_fragment:``,logdepthbuf_fragment:``,logdepthbuf_pars_fragment:``,logdepthbuf_pars_vertex:``,logdepthbuf_vertex:``,map_fragment:``,map_pars_fragment:``,map_particle_fragment:``,map_particle_pars_fragment:``,metalnessmap_fragment:``,metalnessmap_pars_fragment:``,morphinstance_vertex:``,morphcolor_vertex:``,morphnormal_vertex:``,morphtarget_pars_vertex:``,morphtarget_vertex:``,normal_fragment_begin:``,normal_fragment_maps:``,normal_pars_fragment:``,normal_pars_vertex:``,normal_vertex:``,normalmap_pars_fragment:``,clearcoat_normal_fragment_begin:``,clearcoat_normal_fragment_maps:``,clearcoat_pars_fragment:``,iridescence_pars_fragment:``,opaque_fragment:``,packing:``,premultiplied_alpha_fragment:``,project_vertex:``,dithering_fragment:``,dithering_pars_fragment:``,roughnessmap_fragment:``,roughnessmap_pars_fragment:``,shadowmap_pars_fragment:``,shadowmap_pars_vertex:``,shadowmap_vertex:``,shadowmask_pars_fragment:``,skinbase_vertex:``,skinning_pars_vertex:``,skinning_vertex:``,skinnormal_vertex:``,specularmap_fragment:``,specularmap_pars_fragment:``,tonemapping_fragment:``,tonemapping_pars_fragment:``,transmission_fragment:``,transmission_pars_fragment:``,uv_pars_fragment:``,uv_pars_vertex:``,uv_vertex:``,worldpos_vertex:``,background_vert:``,background_frag:``,backgroundCube_vert:``,backgroundCube_frag:``,cube_vert:``,cube_frag:``,depth_vert:``,depth_frag:``,distance_vert:``,distance_frag:``,equirect_vert:``,equirect_frag:``,linedashed_vert:``,linedashed_frag:``,meshbasic_vert:``,meshbasic_frag:``,meshlambert_vert:``,meshlambert_frag:``,meshmatcap_vert:``,meshmatcap_frag:``,meshnormal_vert:``,meshnormal_frag:``,meshphong_vert:``,meshphong_frag:``,meshphysical_vert:``,meshphysical_frag:``,meshtoon_vert:``,meshtoon_frag:``,points_vert:``,points_frag:``,shadow_vert:``,shadow_frag:``,sprite_vert:``,sprite_frag:``},si={};new n().set(-1,0,0,0,1,0,0,0,1);function ci(e,t,n,r,i,a){let o=new mr(0),s={},c=n.buffers,l=i===!0?0:1,u=()=>{o.getRGB(s,k(e)),c.color.setClear(s.r,s.g,s.b,l,a)};return{getClearColor:()=>o,getClearAlpha:()=>l,setClearColor(e,t=1){o.set(e),l=t,u()},setClearAlpha(e){l=e,u()},render(){u(),e.autoClear&&(c.depth.setTest(!0),c.depth.setMask(!0),c.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList(){},dispose(){}}}function li(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function ui(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function di(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function fi(){this.uniform={value:null,needsUpdate:!1},this.numPlanes=this.numIntersection=0,this.init=()=>!1,this.beginShadows=this.endShadows=this.setGlobalState=this.setState=()=>{}}function pi(){return{get:()=>null,dispose(){}}}function mi(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ue(`WebGLRenderer: `+e+` extension not supported.`),t}}}function hi(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Et:se)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function gi(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function _i(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:M(`WebGLInfo: Unknown draw mode:`,r)}}}}function vi(){return{update(){}}}function yi(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}function bi(){}var xi=new p,Si=new a(1,1),Ci=new dr(1),wi=new g,Ti=new ve,Ei=new ge,ea=[],ta=[],na=new Float32Array(16),ra=new Float32Array(9),ia=new Float32Array(4);function aa(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ea[i];if(a===void 0&&(a=new Float32Array(i),ea[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Z(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Q(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function oa(e,t){let n=ta[t];n===void 0&&(n=new Int32Array(t),ta[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function sa(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ca(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Z(n,t))return;e.uniform2fv(this.addr,t),Q(n,t)}}function la(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Z(n,t))return;e.uniform3fv(this.addr,t),Q(n,t)}}function ua(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Z(n,t))return;e.uniform4fv(this.addr,t),Q(n,t)}}function da(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Z(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Q(n,t)}else{if(Z(n,r))return;ia.set(r),e.uniformMatrix2fv(this.addr,!1,ia),Q(n,r)}}function fa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Z(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Q(n,t)}else{if(Z(n,r))return;ra.set(r),e.uniformMatrix3fv(this.addr,!1,ra),Q(n,r)}}function pa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Z(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Q(n,t)}else{if(Z(n,r))return;na.set(r),e.uniformMatrix4fv(this.addr,!1,na),Q(n,r)}}function ma(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ha(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Z(n,t))return;e.uniform2iv(this.addr,t),Q(n,t)}}function ga(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Z(n,t))return;e.uniform3iv(this.addr,t),Q(n,t)}}function _a(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Z(n,t))return;e.uniform4iv(this.addr,t),Q(n,t)}}function va(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ya(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Z(n,t))return;e.uniform2uiv(this.addr,t),Q(n,t)}}function ba(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Z(n,t))return;e.uniform3uiv(this.addr,t),Q(n,t)}}function xa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Z(n,t))return;e.uniform4uiv(this.addr,t),Q(n,t)}}function Sa(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ca(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Sa(Si):xi,n.setTexture2D(t||a,i)}function wa(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ti,i)}function Ta(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Sa(Ci):Ei,n.setTextureCube(t||a,i)}function Ea(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||wi,i)}function eo(e){switch(e){case 5126:return sa;case 35664:return ca;case 35665:return la;case 35666:return ua;case 35674:return da;case 35675:return fa;case 35676:return pa;case 5124:case 35670:return ma;case 35667:case 35671:return ha;case 35668:case 35672:return ga;case 35669:case 35673:return _a;case 5125:return va;case 36294:return ya;case 36295:return ba;case 36296:return xa;case 35678:case 36198:case 36298:case 36306:case 35682:return Ca;case 35679:case 36299:case 36307:return wa;case 35680:case 36300:case 36308:case 36293:return Ta;case 36289:case 36303:case 36311:case 36292:return Ea}}function to(e,t){e.uniform1fv(this.addr,t)}function no(e,t){let n=aa(t,this.size,2);e.uniform2fv(this.addr,n)}function ro(e,t){let n=aa(t,this.size,3);e.uniform3fv(this.addr,n)}function io(e,t){let n=aa(t,this.size,4);e.uniform4fv(this.addr,n)}function ao(e,t){let n=aa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function oo(e,t){let n=aa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function so(e,t){let n=aa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function co(e,t){e.uniform1iv(this.addr,t)}function lo(e,t){e.uniform2iv(this.addr,t)}function uo(e,t){e.uniform3iv(this.addr,t)}function fo(e,t){e.uniform4iv(this.addr,t)}function po(e,t){e.uniform1uiv(this.addr,t)}function mo(e,t){e.uniform2uiv(this.addr,t)}function ho(e,t){e.uniform3uiv(this.addr,t)}function go(e,t){e.uniform4uiv(this.addr,t)}function _o(e,t,n){let r=this.cache,i=t.length,a=oa(n,i),o;Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Sa(Si):xi;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vo(e,t,n){let r=this.cache,i=t.length,a=oa(n,i);Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ti,a[e])}function yo(e,t,n){let r=this.cache,i=t.length,a=oa(n,i),o;Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Sa(Ci):Ei;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function bo(e,t,n){let r=this.cache,i=t.length,a=oa(n,i);Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||wi,a[e])}function xo(e){switch(e){case 5126:return to;case 35664:return no;case 35665:return ro;case 35666:return io;case 35674:return ao;case 35675:return oo;case 35676:return so;case 5124:case 35670:return co;case 35667:case 35671:return lo;case 35668:case 35672:return uo;case 35669:case 35673:return fo;case 5125:return po;case 36294:return mo;case 36295:return ho;case 36296:return go;case 35678:case 36198:case 36298:case 36306:case 35682:return _o;case 35679:case 36299:case 36307:return vo;case 35680:case 36300:case 36308:case 36293:return yo;case 36289:case 36303:case 36311:case 36292:return bo}}var So=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eo(t.type)}},Co=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xo(t.type)}},wo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},To=/(\w+)(\])?(\[|\.)?/g;function Eo(e,t){e.seq.push(t),e.map[t.id]=t}function es(e,t,n){let r=e.name,i=r.length;for(To.lastIndex=0;;){let a=To.exec(r),o=To.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Eo(n,l===void 0?new So(s,e,t):new Co(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new wo(s),Eo(n,e)),n=e}}}var ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);es(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ns(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var rs=37297,is=0;function as(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var os=new n;function ss(e){ot._getMatrix(os,ot.workingColorSpace,e);let t=`mat3( ${os.elements.map(e=>e.toFixed(4))} )`;switch(ot.getTransfer(e)){case W:return[t,`LinearTransferOETF`];case u:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function cs(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+as(e.getShaderSource(t),r)}return i}var ls={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},us=new s;function ds(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function fs(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ps(e){return e!==``}function ms(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hs(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gs=/^[ \t]*#include +<([\w\d./]+)>/gm;function _s(e){return e.replace(gs,vs)}function vs(e,t){let n=oi[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return _s(n)}var ys=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bs(e){return e.replace(ys,xs)}function xs(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ss(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Cs={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ws={302:`ENVMAP_MODE_REFRACTION`},Ts={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Es(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Cs[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=function(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ws[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}(n),d=function(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ts[e.combine]||`ENVMAP_BLENDING_NONE`}(n),f=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ps).join(`
`)}(n),p=ds(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ps).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ps).join(`
`)).length>0&&(g+=`
`)):(h=[Ss(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.envMap?`#define `+u:``,n.shadowMapEnabled?`#define `+c:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`
`].filter(ps).join(`
`),g=[Ss(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.shadowMapEnabled?`#define `+c:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:oi.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ls[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),oi.colorspace_pars_fragment,function(e,t){let n=ss(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ot.getLuminanceCoefficients(us),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${us.x.toFixed(4)}, ${us.y.toFixed(4)}, ${us.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),`
`].filter(ps).join(`
`)),o=_s(o),o=ms(o,n),o=hs(o,n),s=_s(s),s=ms(s,n),s=hs(s,n),o=bs(o),s=bs(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ns(i,i.VERTEX_SHADER,v),x=ns(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=cs(i,b,`vertex`),n=cs(i,x,`fragment`);M(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ts(i,m),w=fs(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,rs)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=is++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ec=0,tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nc(e),t.set(e,n)),n}},nc=class{constructor(e){this.id=ec++,this.code=e,this.usedTimes=0}};function rc(e,t,n,r,a,o){let s=new S,c=new tc,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.combine),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection)}function h(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.envMap&&s.enable(4),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.batching&&s.enable(18),t.batchingColor&&s.enable(20),e.push(s.mask),s.disableAll(),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.shadowMapEnabled&&s.enable(10),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}return{getParameters:function(i,a,s,u,d,m){u.fog;let h=d.geometry,g=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,_=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,v=t.get(i.envMap||g,_),y=p[i.type],b=r.precision;i.precision!==null&&(b=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,b,`instead.`);let x=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,S=x===void 0?0:x.length,C,w,T,E;if(h.morphAttributes.position,h.morphAttributes.normal,h.morphAttributes.color,y){let e=si[y];C=e.vertexShader,w=e.fragmentShader}else{C=i.vertexShader,w=i.fragmentShader;let e=c.getVertexShaderStage(i),t=c.getFragmentShaderStage(i);c.update(i,e,t),T=e.id,E=t.id}let D=e.getRenderTarget(),O=e.state.buffers.depth.getReversed(),k=d.isInstancedMesh===!0,A=d.isBatchedMesh===!0,j=!!v,M=j&&v.isPMREMTexture===!0,ee=!!i.normalMap,te=i.anisotropy>0,ne=!!i.extensions,re=0;i.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(re=e.toneMapping),M&&(v.isCompressedCubeTexture?v.image[0].mipmaps:v.mipmaps);let ie={shaderID:y,shaderType:i.type,shaderName:i.name,vertexShader:C,fragmentShader:w,defines:i.defines,customVertexShaderID:T,customFragmentShaderID:E,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:b,batching:A,batchingColor:A&&d._colorsTexture!==null,instancing:k,instancingColor:k&&d.instanceColor!==null,instancingMorph:k&&d.morphTexture!==null,outputColorSpace:D===null?e.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ot.workingColorSpace,envMap:j,envMapMode:j&&v.mapping,envMapPMREM:M,combine:i.combine,vertexTangents:!!h.attributes.tangent&&(ee||te),vertexAlphas:i.vertexColors===!0&&!!h.attributes.color&&h.attributes.color.itemSize===4,flatShading:i.wireframe===!1&&(i.flatShading===!0||h.attributes.normal===void 0&&ee===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),logarithmicDepthBuffer:f,reversedDepthBuffer:O,skinning:d.isSkinnedMesh===!0,hasPositionAttribute:h.attributes.position!==void 0,morphTargets:h.morphAttributes.position!==void 0,morphNormals:h.morphAttributes.normal!==void 0,morphColors:h.morphAttributes.color!==void 0,morphTargetsCount:S,numSunLights:a.sun.length,numDirLights:a.directional.length,numPointLights:a.point.length,numSpotLights:a.spot.length,numSpotLightMaps:a.spotLightMap.length,numRectAreaLights:a.rectArea.length,numHemiLights:a.hemi.length,numSunLightShadows:a.sunShadowMap.length,numDirLightShadows:a.directionalShadowMap.length,numPointLightShadows:a.pointShadowMap.length,numSpotLightShadows:a.spotShadowMap.length,numSpotLightShadowsWithMaps:a.numSpotLightShadowsWithMaps,numLightProbeGrids:m.filter(e=>e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,shadowMapEnabled:e.shadowMap.enabled&&s.length>0,shadowMapType:e.shadowMap.type,toneMapping:re,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ne&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=si[t];n=i.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=d.get(n);return r===void 0?(r=new Es(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function ic(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ac(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function oc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sc(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ac),r.length>1&&r.sort(t||oc),i.length>1&&i.sort(t||oc)}}}function cc(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new sc,e.set(t,[i])):n>=r.length?(i=new sc,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function lc(){let e={version:0,numSpotLightShadowsWithMaps:0,numLightProbes:0,rectAreaLTC1:null,rectAreaLTC2:null};for(let t of`ambient probe sun sunShadow sunShadowMap sunShadowMatrix sunShadowCascade directional directionalShadow directionalShadowMap directionalShadowMatrix spot spotLightMap spotShadow spotShadowMap spotLightMatrix rectArea point pointShadow pointShadowMap pointShadowMatrix hemi`.split(` `))e[t]=[];return{setup(){},setupView(){},state:e}}function uc(e){let t=new lc(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function dc(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new uc(e),t.set(n,[a])):r>=i.length?(a=new uc(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}function fc(){this.enabled=this.needsUpdate=!1,this.autoUpdate=!0,this.type=1,this.render=()=>{}}function pc(e,t){let n=new function(){let t=!1,n=new B,r=null,i=new B(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ur[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new mr(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),N=new B().fromArray(re),ae=new B().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let P={};P[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),P[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),P[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),ue(!1),L(1),F(e.CULL_FACE),le(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:M(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:M(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:M(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:M(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(I[n],I[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function L(t){t===0?se(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:se,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:L,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?F(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+k-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||P[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){M(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){M(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){M(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){M(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){M(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){M(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){M(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){M(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){M(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){M(`WebGLState:`,e)}},scissor:function(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,ne={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new mr(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,N.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function mc(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gr,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):x(`canvas`)}function v(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?W:ot.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function w(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function T(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function D(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function O(e){j(e.target)}function k(e){ee(e.target)}function j(e){e.removeEventListener(`dispose`,O),D(e),te(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ee(e){e.removeEventListener(`dispose`,k),D(e),re(e)}function te(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ne(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ne(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function re(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&j(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ie=0;function N(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{L(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version||n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let P={[at]:e.REPEAT,[ar]:e.CLAMP_TO_EDGE,[sn]:e.MIRRORED_REPEAT},F={[bn]:e.NEAREST,[nt]:e.NEAREST_MIPMAP_NEAREST,[bt]:e.NEAREST_MIPMAP_LINEAR,[yn]:e.LINEAR,[Te]:e.LINEAR_MIPMAP_NEAREST,[A]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function I(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,F[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,F[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,O),E(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=N(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ne(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function L(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ot.getPrimaries(ot.workingColorSpace),r=o.colorSpace===``?null:ot.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=R(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=C(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);I(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,S=u.dataReady,E=T(o,t);if(o.isDepthTexture)m=w(o.format===en,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),S&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(S){if(o.layerUpdates.size>0){let t=vn(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),S){if(o.layerUpdates.size>0){let i=vn(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=ve(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=ve(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=C(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ge(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=w(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=C(o.internalFormat,c,l,o.normalized,o.colorSpace);_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let u=c.__webglTexture,d=ge(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[];function ge(e){return Math.min(i.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function R(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ot.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):M(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ie;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?L(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?L(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,k),E(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&_e(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=C(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),I(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),I(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),I(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=S(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(he.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&he.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ee(t):j(t))}m.clear(),d.clear()}}function hc(e,t){return{convert:function(t,n=``){return ot.getTransfer(n),t===1009?e.UNSIGNED_BYTE:t===1017?e.UNSIGNED_SHORT_4_4_4_4:t===1018?e.UNSIGNED_SHORT_5_5_5_1:t===35902?e.UNSIGNED_INT_5_9_9_9_REV:t===35899?e.UNSIGNED_INT_10F_11F_11F_REV:t===1010?e.BYTE:t===1011?e.SHORT:t===1012?e.UNSIGNED_SHORT:t===1013?e.INT:t===1014?e.UNSIGNED_INT:t===1015?e.FLOAT:t===1016?e.HALF_FLOAT:t===1021?e.ALPHA:t===1022?e.RGB:t===1023?e.RGBA:t===1026?e.DEPTH_COMPONENT:t===1027?e.DEPTH_STENCIL:t===1028?e.RED:t===1029?e.RED_INTEGER:t===1030?e.RG:t===1031?e.RG_INTEGER:t===1033?e.RGBA_INTEGER:t===1020?e.UNSIGNED_INT_24_8:e[t]===void 0?null:e[t]}}}var gc=class extends N{constructor(){super(),this.enabled=this.isPresenting=!1,this.cameraAutoUpdate=!0}getCamera(){}updateCamera(){}getDepthSensingMesh(){return null}hasDepthSensing(){return!1}getEnvironmentBlendMode(){}setAnimationLoop(){}dispose(){}};new n().set(-1,0,0,0,1,0,0,0,1);function _c(){return{refreshFogUniforms(){},refreshMaterialUniforms(e,t){t.uniformsNeedUpdate=!1}}}function vc(){return{bind(){},update(){},dispose(){}}}function yc(){return null}var bc=class{constructor(e={}){let{canvas:t=xe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Ct}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=p,g=new Set([hn,_t,pr]),_=new Set([Ct,v,fe,oe,E,ne]),b=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},C=null,T=null,O=[],k=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ee=!1,te=null;this._outputColorSpace=he;let re=0,ie=0,N=null,ae=-1,P=null,F=new B,se=new B,I=null;new mr(0);let ce=t.width,le=t.height,ue=new B(0,0,ce,le),L=new B(0,0,ce,le),de=!1,pe=new y,me=new D,ge=!1,_e=!1,R=new dt,ve=new s,z=new B,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function V(){return 1}let H=n;function Ce(e,n){return t.getContext(e,n)}let Te,Ee,W,et,G,K,tt,nt,rt,it,at,st,ct,lt,q,ut,ft,pt,mt,ht,gt,vt,yt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,xt,!1),t.addEventListener(`webglcontextrestored`,St,!1),t.addEventListener(`webglcontextcreationerror`,wt,!1),H===null){let t=`webgl2`;if((H=Ce(t,e))===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}bt()}catch(e){throw t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),M(`WebGLRenderer: `+e.message),e}function bt(){Te=new mi(H),Te.init(),gt=new hc(H,Te),Ee=new di(H,Te,e,gt),W=new pc(H,Te),Ee.reversedDepthBuffer&&f&&W.buffers.depth.setReversed(!0),te=H.createFramebuffer(),H.createFramebuffer(),H.createFramebuffer(),et=new _i(H),G=new ic,K=new mc(H,Te,W,G,Ee,gt,et),tt=new pi(j),nt=new ai(H),vt=new li(H,nt),rt=new hi(H,nt,et,vt),it=new yi(H,rt,nt,vt,et),pt=new vi(H,Ee,K),q=new fi(G),at=new rc(j,tt,Te,Ee,vt,q),st=new _c(j,G),ct=new cc,lt=new dc(Te),ft=new ci(j,tt,W,it,m,c),ut=new fc(j,it,Ee),yt=new vc(H,et,Ee,W),mt=new ui(H,Te,et),ht=new gi(H,Te,et),et.programs=at.programs,j.capabilities=Ee,j.extensions=Te,j.properties=G,j.renderLists=ct,j.shadowMap=ut,j.state=W,j.info=et}h!==1009&&(A=new bi(h,t.width,t.height,o,r,i));let J=new gc(j,H);this.xr=J,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){J.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(+e),t.height=Math.floor(+n),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.setEffects=function(e){if(h===1009)M(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])}},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),W.viewport(F.copy(ue).multiplyScalar(V()).round())},this.setScissorTest=function(e){W.setScissorTest(de=e)},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=g.has(t)}if(e){let e=N.texture.type,t=_.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(b[0]=i,b[1]=a,b[2]=o,b[3]=r,H.clearBufferuiv(H.COLOR,0,b)):(x[0]=i,x[1]=a,x[2]=o,x[3]=r,H.clearBufferiv(H.COLOR,0,x))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),ft.dispose(),ct.dispose(),lt.dispose(),K.dispose(),G.dispose(),tt.dispose(),it.dispose(),rt.dispose(),vt.dispose(),yt.dispose(),at.dispose(),J.dispose(),J.removeEventListener(`sessionstart`,tn),J.removeEventListener(`sessionend`,nn),rn.stop()};function xt(e){e.preventDefault(),we(`WebGLRenderer: Context Lost.`),ee=!0}function St(){we(`WebGLRenderer: Context Restored.`),ee=!1;let e=et.autoReset,t=ut.enabled,n=ut.autoUpdate,r=ut.needsUpdate,i=ut.type;bt(),et.autoReset=e,ut.enabled=t,ut.autoUpdate=n,ut.needsUpdate=r,ut.type=i}function wt(e){M(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Tt(e){let t=e.target;t.removeEventListener(`dispose`,Tt),function(e){(function(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){at.releaseProgram(e)}),e.isShaderMaterial&&at.releaseShaderCache(e))})(e),G.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=pn(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=rt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;vt.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=nt.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*V()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*V()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?nt.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Et(e,t,n,r){ge===!0&&q.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ln(e,t,r),e.side=0,e.needsUpdate=!0,ln(e,t,r),e.side=2):ln(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),T=lt.get(n),T.init(t),k.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),_e=this.localClippingEnabled,(ge=q.init(this.clippingPlanes,_e))===!0&&q.setGlobalState(this.clippingPlanes,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Et(o,n,t,e),r.add(o)}else Et(i,n,t,e),r.add(i)}}),T=k.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let en=null;function tn(){rn.stop()}function nn(){rn.start()}let rn=new ii;rn.setAnimationLoop(function(e){en&&en(e)}),typeof self<`u`&&rn.setContext(self),this.setAnimationLoop=function(e){en=e,J.setAnimationLoop(e),e===null?rn.stop():rn.start()},J.addEventListener(`sessionstart`,tn),J.addEventListener(`sessionend`,nn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){M(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;let n=J.enabled===!0&&J.isPresenting===!0,r=A!==null&&(N===null||n)&&A.begin(j,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(t),t=J.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,N),T=lt.get(e,k.length),T.init(t),T.state.textureUnits=K.getTextureUnits(),k.push(T),R.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(R,w,t.reversedDepth),_e=this.localClippingEnabled,ge=q.init(this.clippingPlanes,_e),C=ct.get(e,O.length),C.init(),O.push(C),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&an(e,t,-1/0,j.sortObjects)}an(e,t,0,j.sortObjects),C.finish(),j.sortObjects===!0&&C.sort(null,null),(be=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1)&&ft.addToRenderList(C,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&q.beginShadows();let i=T.state.shadowsArray;if(ut.render(i,e,t),ge===!0&&q.endShadows(),(r&&A.hasRenderPass())===!1){C.opaque;let n=C.transmissive;if(T.setupLights(),t.isArrayCamera){let r=t.cameras;if(n.length>0)for(let e=0,t=r.length;e<t;e++)r[e];be&&ft.render(e);for(let t=0,n=r.length;t<n;t++){let n=r[t];on(C,e,n,n.viewport)}}else n.length,be&&ft.render(e),on(C,e,t)}N!==null&&ie===0&&(K.updateMultisampleRenderTarget(N),K.updateRenderTargetMipmap(N)),r&&A.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),vt.resetDefaultState(),ae=-1,P=null,k.pop(),k.length>0?(T=k[k.length-1],K.setTextureUnits(T.state.textureUnits),ge===!0&&q.setGlobalState(j.clippingPlanes,T.state.camera)):T=null,O.pop(),C=O.length>0?O[O.length-1]:null};function an(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&z.setFromMatrixPosition(e.matrixWorld).applyMatrix4(R);let i=it.update(e),a=e.material;a.visible&&C.push(e,i,a,n,z.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=it.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),z.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),z.copy(e.boundingSphere.center)),z.applyMatrix4(e.matrixWorld).applyMatrix4(R)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&C.push(e,i,c,n,z.z,s,t)}}else a.visible&&C.push(e,i,a,n,z.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)an(i[e],t,n,r)}function on(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),ge===!0&&q.setGlobalState(j.clippingPlanes,n),r&&W.viewport(F.copy(r)),i.length>0&&Y(i,t,n),a.length>0&&Y(a,t,n),o.length>0&&Y(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function Y(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&sn(o,t,n,s,l,c)}}function sn(e,t,n,r,i,a){e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ln(e,t,n){t.isScene!==!0&&(t=ye);let r=G.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=at.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=at.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Tt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return fn(e,s),d}else s.uniforms=at.getUniforms(e),e.onBeforeCompile(s,j),d=at.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=q.uniform),fn(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=cn(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function un(e,t,n,r,i){let a=G.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ln(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function dn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ts.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function fn(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pn(e,t,n,r,i){t.isScene!==!0&&(t=ye),K.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?j.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ot.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=tt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=G.get(r),y=T.state.lights;if(ge===!0&&(_e===!0||e!==P)){let t=e===P&&r.id===ae;q.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==q.numPlanes||v.numIntersection!==q.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===cn(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?un(r,t,i,s,h):ln(r,t,i));let w=!1,E=!1,D=!1,O=C.getUniforms(),k=v.uniforms;if(W.useProgram(C.program)&&(D=E=w=!0),r.id!==ae&&(ae=r.id,E=!0),w||P!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(H,`projectionMatrix`,e.projectionMatrix),O.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(H,ve.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&O.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,D=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(H,`sunShadowMap`,y.state.sunShadowMap,K),y.state.directionalShadowMap.length>0&&O.setValue(H,`directionalShadowMap`,y.state.directionalShadowMap,K),y.state.spotShadowMap.length>0&&O.setValue(H,`spotShadowMap`,y.state.spotShadowMap,K),y.state.pointShadowMap.length>0&&O.setValue(H,`pointShadowMap`,y.state.pointShadowMap,K)),i.isSkinnedMesh){O.setOptional(H,i,`bindMatrix`),O.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(H,`boneTexture`,e.boneTexture,K))}i.isBatchedMesh&&(O.setOptional(H,i,`batchingTexture`),O.setValue(H,`batchingTexture`,i._matricesTexture,K),O.setOptional(H,i,`batchingIdTexture`),O.setValue(H,`batchingIdTexture`,i._indirectTexture,K),O.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(H,`batchingColorTexture`,i._colorsTexture,K));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&pt.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=yc()),E){if(O.setValue(H,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&mn(k,D),a&&r.fog===!0&&st.refreshFogUniforms(k,a),st.refreshMaterialUniforms(k,r,1,le,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}ts.upload(H,dn(v),k,K)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ts.upload(H,dn(v),k,K),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(H,`center`,i.center),O.setValue(H,`modelViewMatrix`,i.modelViewMatrix),O.setValue(H,`normalMatrix`,i.normalMatrix),O.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];yt.update(n,C),yt.bind(n,C)}}return C}function mn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return N},this.setRenderTarget=function(e,t=0,n=0){N=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),se.copy(e.scissor),I=e.scissorTest,W.viewport(F),W.scissor(se),W.setScissorTest(I),ae=-1;return}if(o.__webglFramebuffer===void 0)K.setupRenderTarget(e);else if(o.__hasExternalTextures)K.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);K.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&K.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),se.copy(e.scissor),I=e.scissorTest}else F.copy(ue).multiplyScalar(1).floor(),se.copy(L).multiplyScalar(1).floor(),I=de;if(n!==0&&(r=te),W.bindFramebuffer(H.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(F),W.scissor(se),W.setScissorTest(I),i){let r=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=G.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}ae=-1};function gn(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){M(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){W.bindFramebuffer(H.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=gn(o);if(u.__formatReadable===!1){M(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){M(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{let e=N===null?null:G.get(N).__webglFramebuffer;W.bindFramebuffer(H.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){W.bindFramebuffer(H.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let d=gn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,gt.convert(l),gt.convert(u),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let p=N===null?null:G.get(N).__webglFramebuffer;W.bindFramebuffer(H.FRAMEBUFFER,p);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Se(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(f),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.initTexture=function(e){e.isCubeTexture?K.setTextureCube(e,0):e.isData3DTexture?K.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?K.setTexture2DArray(e,0):K.setTexture2D(e,0),W.unbindTexture()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return w}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}},xc=64,Sc=36,Cc=12,wc=6.75,Tc=3,Ec=Cc/xc,el=25,tl=4e-4,nl=`
uniform sampler2D tAir;
vec2 airCell(vec2 c){return texelFetch(tAir,ivec2(clamp(c,vec2(0.),vec2(63.,35.))),0).xy;}
vec2 airAt(vec3 p){
vec2 u=vec2(p.x/${Cc.toFixed(2)} +.5,(p.y- ${Tc.toFixed(2)})/${wc.toFixed(2)} +.5);
if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec2(0.);
vec2 g=u*vec2(${xc}.,${Sc}.)-.5,i=floor(g),f=g-i;
return mix(mix(airCell(i),airCell(i+vec2(1,0)),f.x),mix(airCell(i+vec2(0,1)),airCell(i+vec2(1,1)),f.x),f.y);
}
`,rl=()=>new Float32Array(2304),il=class{texture;vx=rl();vy=rl();nextX=rl();nextY=rl();pressure=rl();divergence=rl();offset=new Float32Array(9216);pointer=null;last={x:0,y:0};atRest=!0;constructor(){this.texture=new m(this.offset,xc,Sc,ht,ce),this.texture.minFilter=this.texture.magFilter=bn,this.texture.needsUpdate=!0}point(e,t){this.pointer||(this.last={x:e,y:t}),(this.pointer?.x!==e||this.pointer.y!==t)&&(this.pointer={x:e,y:t},this.atRest=!1)}release(){this.pointer=null}step(e){if(this.atRest)return;this.stir(e),this.carry(e),this.project();let t=Math.exp(-e*2.6),n=0;this.each(r=>{let i=this.offset[r*4]=(this.offset[r*4]+this.vx[r]*e)*t,a=this.offset[r*4+1]=(this.offset[r*4+1]+this.vy[r]*e)*t;n=Math.max(n,Math.abs(i),Math.abs(a),Math.abs(this.vx[r]),Math.abs(this.vy[r]))}),n<tl&&this.settle(),this.texture.needsUpdate=!0}settle(){for(let e of[this.vx,this.vy,this.pressure,this.offset])e.fill(0);this.atRest=!0}each(e){for(let t=1;t<35;t++)for(let n=1;n<63;n++)e(t*xc+n,n,t)}stir(e){if(!this.pointer)return;let t=(this.pointer.x-this.last.x)/e,n=(this.pointer.y-this.last.y)/e;this.last={...this.pointer};let r=Math.hypot(t,n);if(r<.05)return;let i=Math.min(1,el/r);t*=i,n*=i;let a=(this.pointer.x/Cc+.5)*xc,o=((this.pointer.y-Tc)/wc+.5)*Sc;this.each((e,r,i)=>{let s=(r-a)**2+(i-o)**2;if(s>49)return;let c=Math.exp(-s/6)*.5;this.vx[e]+=(t-this.vx[e])*c,this.vy[e]+=(n-this.vy[e])*c})}carry(e){let{vx:t,vy:n}=this,r=Math.exp(-e*1.4);this.each((i,a,o)=>{let s=Math.min(62.99,Math.max(0,a-t[i]*e/Ec)),c=Math.min(34.99,Math.max(0,o-n[i]*e/Ec)),l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u,p=u*xc+l,m=e=>(e[p]*(1-d)+e[p+1]*d)*(1-f)+(e[p+xc]*(1-d)+e[p+xc+1]*d)*f;this.nextX[i]=m(t)*r,this.nextY[i]=m(n)*r}),[this.vx,this.nextX]=[this.nextX,this.vx],[this.vy,this.nextY]=[this.nextY,this.vy]}project(){let{vx:e,vy:t,pressure:n,divergence:r}=this;this.each(i=>{r[i]=(e[i+1]-e[i-1]+t[i+xc]-t[i-xc])*.5,n[i]*=.6});for(let e=0;e<6;e++)this.each(e=>n[e]=(n[e-1]+n[e+1]+n[e-xc]+n[e+xc]-r[e])*.25);this.each(r=>{e[r]-=(n[r+1]-n[r-1])*.5,t[r]-=(n[r+xc]-n[r-xc])*.5})}},al=1.75,ol=.7,sl=3.4,cl=2.2,ll=.9,ul=.45,dl=1.15,fl=[`turn`,`height`,`back`,`look`,`fov`,`shift`,`lift`,`pan`],pl=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function ml(e,t,n){let r=pl((n-ol)/sl),i={...e};for(let n of fl)i[n]+=(t[n]-e[n])*r;let a=Math.min(dl,e.look*ul);return i.look-=a*pl(n/ll)*(1-r),i}var hl=e=>e>4.1,gl=2.35,_l=.25,vl=1.5,yl=1.3;function bl(e,t){return e.def.nodes.find(n=>n.id!==t&&e.nodes[n.id].strain>_l)?.id}function xl(e,t,n){e.seconds+=n;let{strain:r,down:i}=t.nodes[e.id];(e.over>0||i>0||r===0)&&(e.over+=n)}function Sl(e,t,n){return!n||n.seconds<vl/3?t<cl?e:void 0:n.over<3.5?n.id:void 0}function Cl(e,t,n){return n&&n.seconds>vl/3?n.over<yl?n.id:void 0:n||t<ol?e:void 0}function wl(e,t,n,r){let i=pl(r.seconds/vl),a=pl((r.over-yl)/sl),o={...e};for(let r of fl){let s=e[r]+(t[r]-e[r])*i;o[r]=s+(n[r]-s)*a}return o}var Tl=e=>e.over>4.7,El=`
uniform vec2 uIris;
float spread(float away){
return min(uIris.y*max(abs(away-uIris.x)-.5,0.)/uIris.x,.16);
}
`,eu=.1,tu=2.4,nu=4.2,ru=12,iu=class{uniforms;open=0;aim=new B(.5,.5,1,1);near=1/ru;speed=0;at=new s;held=new B;seen=new s;constructor(e){this.uniforms=e}step(e,t,n,r=.5){if(this.open+=(Number(n!==void 0)-this.open)*(1-Math.exp(-e*tu)),!n&&this.open<.004&&(this.open=0),n){this.at.copy(n);let t=this.open<.05?1:1-Math.exp(-e*nu),{held:i}=this;i.x+=(n.x-i.x)*t,i.y+=(n.y-i.y)*t,i.z+=(n.z-i.z)*t,i.w+=(r-i.w)*t}let{value:i}=this.uniforms.uIris;if(this.open>0){let{seen:n,aim:r}=this;n.copy(this.at).applyMatrix4(t.matrixWorldInverse);let i=Math.max(-n.z,t.near*2),a=this.near-1/i,o=(this.speed+nu*a)*e,s=Math.exp(-4.2*e);this.near=1/i+(a+o)*s,this.speed=(this.speed-nu*o)*s;let{x:c,y:l,z:u,w:d}=this.held;n.set(c,l,u).project(t);let f=d/(i*2*Math.tan(t.fov*Math.PI/360));r.set(n.x/2+.5,n.y/2+.5,f/t.aspect,f)}else this.near=1/ru,this.speed=0;i.set(1/this.near,eu*this.open)}},au=[.16,.52,.32],ou=`
${z}
${j}
${nl}
${El}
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
`;function su(e){let t=rr(11),n=new Float32Array(e*3),r=new Float32Array(e*2);for(let i=0;i<e;i++){let a=(i+.5)/e,o=a<au[0]?0:a<au[0]+au[1]?1:2,s=t()*Math.PI*2,c=o===1?Math.sqrt(t())*5.5:.35+t()*.95,l=o===0?[(t()-.5)*20,t()*10,11-t()*22]:[Math.cos(s)*c,o===1?t()*10.5:(t()-.5)*1.7,Math.sin(s)*c];n.set(l,i*3),r.set([o,t()],i*2)}return{position:n,kind:r}}function cu(e,t,n){let{position:r,kind:i}=su(n),a=new yt;a.setAttribute(`position`,new Y(r,3)),a.setAttribute(`aKind`,new Y(i,2));let o=new R({...f,uniforms:{...e,tAir:{value:t.texture}},vertexShader:ou,fragmentShader:C}),s=new nr(a,o);return s.frustumCulled=!1,s}var lu=.28,uu=13,du=40;function fu(t,n,r,i=1){let a=Math.max(t.tall*1.55,t.wide*1.25/r)*i/(2*Math.tan(du*Math.PI/360))+t.wide/2,o=e+uu*Math.PI/180,[s,c]=[t.x+Math.sin(o)*a,t.z+Math.cos(o)*a],l=t.y+t.tall*.22,u=c/(c-t.z);return{turn:Math.atan2(s,c)*180/Math.PI,height:l,back:Math.hypot(s,c),look:l+(t.y-l)*u,fov:du,shift:n===`side`?.08:0,lift:.08,pan:s+(t.x-s)*u}}var pu=`
const vec2 OWN=vec2(${Math.cos(e).toFixed(5)},${Math.sin(e).toFixed(5)});
vec3 own(vec3 p){return vec3(p.x*OWN.x-p.z*OWN.y,p.y,p.x*OWN.y+p.z*OWN.x);}
`,mu=.1,hu=.05,gu=.3,_u=1.1,vu=e=>1+mu*Math.max(e-1,0);function yu(e,t,n){let r=t-e,i=n/_u*Math.max(1,Math.abs(r));return Math.abs(r)<=i?t:e+Math.sign(r)*i}function bu(e,t){let n=Math.floor(t),r=t-n,i=r*r*(3-2*r),a=n+i,o=vu(a)/a,s=e<n?1:i,c=e<n?0:gu*Math.sin(Math.PI*r),l=hu*Math.min(a-1,1);return[-.5+o*(e+s/2)+c,Math.max(o*s-l,0)]}function xu(e,t){let n=0;for(let r=2;r<=t;r++)e*(61+37*r)%1<1/r&&(n=r-1);return n}var Su=`
vec2 storey(float i,float w){
float whole=floor(w),t=w-whole;
float grown=t*t*(3.-2.*t);
float all=whole+grown;
float tall=1.+ ${mu}*(all-1.);
float each=tall/all;
float own=i<whole?1.:grown;
float lift=i<whole?0.:${gu}*sin(3.14159*t);
float gap=${hu}*min(all-1.,1.);
return vec2(-.5+each*(i+own*.5)+lift,max(each*own-gap,0.));
}
float instanceOf(float seed,float n){
float mine=0.;
for(float m=2.;m<=n;m++)if(fract(seed*(61.+37.*m))<1./m)mine=m-1.;
return mine;
}
`,Cu=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},wu=.7;function Tu({down:e,standby:t},n,r,i){if(!Number.isFinite(e))return 0;let a=r<1&&e<=0?1-Cu((r-wu)/.30000000000000004):Cu((n-.15)/.45);return t>0?a*(1-Cu(i*2)):a}function Eu(e){return e.down>0?Math.max(0,1-e.down/ni(e)):1}function ed(e,t){let n=ni(e)-e.down;return e.instances+(t-e.instances)*Cu(n/_u)}var td=`
${z}
${Su}
attribute float aOwner,aLevel,aInstance;
attribute vec4 aPatch,aBody;
uniform vec3 uC[8],uKept[8];
uniform float uMix,uForm,uAway,uTall[8],uCable[8];
varying vec3 vP,vN,vAt;
varying vec4 vPatch,vSeen;
${pu}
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
`,nd=`
${z}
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
`,rd=class{mesh;constructor(e){this.mesh=new X(ri(`position`,`normal`),new R({...f,uniforms:e,vertexShader:td,fragmentShader:nd})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=2}},id=[{out:1.87,y:7.68},{out:3.6,y:7.58}],ad=(id[0].out+id[1].out)/2,od=.62,sd=.24,cd=.07,ld=.3,ud=26,dd=[.84,.94];function fd(e,t,n){let r=id[Math.hypot(e.x,e.z)<ad?0:1],i=Math.atan2(e.x,e.z)+t*od/r.out;return n.set(Math.sin(i)*r.out,r.y,Math.cos(i)*r.out)}var pd=`

vec3 lampOver(vec3 aim,float side){
float outer=step(${ad.toFixed(3)},length(aim.xz));
float r=mix(${id[0].out.toFixed(2)},${id[1].out.toFixed(2)},outer);
float a=atan(aim.x,aim.z)+side*${od.toFixed(2)}/r;
return vec3(sin(a)*r,mix(${id[0].y.toFixed(2)},${id[1].y.toFixed(2)},outer),cos(a)*r);
}

const float HAND=${sd.toFixed(2)};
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
`,md=new s,hd=new s;function gd(e,t,n,r){md.subVectors(n,t),hd.subVectors(t,e.origin);let i=md.lengthSq(),a=md.dot(e.direction),o=md.dot(hd),s=e.direction.dot(hd),c=L.clamp((a*s-o)/Math.max(i-a*a,1e-6),0,1);return e.at(Math.max(0,a*c+s),r),{along:c,gap:r.distanceTo(hd.copy(t).addScaledVector(md,c))}}var _d=class{uniforms;lamp=new s;end=new s;at=new s;constructor(e){this.uniforms=e}step(e,t,n){let{uShade:r,uHandAt:i,uHandWay:a}=this.uniforms,{lamp:o,end:s,at:c}=this;if(n){let t=r.value.some(e=>e>0)?1-Math.exp(-e*ud):1;i.value.copy(n.origin),a.value.lerp(n.direction,t).normalize()}r.value.forEach((r,i,a)=>{let l=t[i],u=0;if(n&&l.w>0){fd(l,0,o);let{along:e,gap:t}=gd(n,o,s.set(l.x,l.y,l.z),c);t<1.1&&(u=1-L.smoothstep(e,...dd))}let d=u>r?e/cd:e/ld;a[i]=r+L.clamp(u-r,-d,d)})}},vd={service:0,store:1,queue:2},yd=9;function bd(e,t,n,r=0){return{geometry:new gn(e,t,n),patch:(r,i)=>Math.abs(i.x)>.5?[r.z,r.y,n/2,t/2]:Math.abs(i.y)>.5?[r.x,r.z,e/2,n/2]:[r.x,r.y,e/2,t/2],level:e=>e.y/t+.5,offset:r,half:[e/2,t/2,n/2]}}function xd(e,t,n=!1){return{geometry:new cr(e,e,t,48),patch:(n,r)=>Math.abs(r.y)>.5?[Math.hypot(n.x,n.z),0,e,yd]:[0,n.y,yd,t/2],level:r=>(n?-r.x/(2*e):r.y/t)+.5,half:n?[t/2,e,e]:[e,t/2,e]}}var Sd={service:()=>[bd(.9,.9,.9)],store:()=>[xd(.485,.9)],queue:()=>[xd(.255,1.5,!0)],client:()=>[bd(.79,1.04,.03)],device:()=>[-.36,0,.36].map(e=>bd(.25,.98,.26,e)),external:()=>[]},Cd=`
${z}
${_n}
${Su}
attribute float aOwner,aLevel,aInstance;
attribute vec4 aPatch,aBody;
uniform vec3 uC[8];
uniform vec4 uAside[8],uCopy[8];
uniform float uMix,uForm,uAway,uLit[8],uTall[8],uCable[8],uOpen[8],uCharge[8];
varying vec3 vP,vN,vAt,vEye;
varying vec4 vPatch,vState,vBody;
varying float vLevel,vShow,vOpen,vId,vKept,vCharge;
${pu}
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
`,wd=`
${z}
${El}
${H}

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

${pd}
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
`,Td=class{mesh;constructor(e){this.mesh=new X(ri(`position`,`normal`),new R({uniforms:e,vertexShader:Cd,fragmentShader:wd,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:201})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}};function Ed(t,n){let r=[],i=[],a=[],o=[],c=[],l=[],u=[],d=new s,f=new s,p=new s(0,1,0),m=new s(0,0,1),h=t.nodes.map((e,t)=>({node:e,k:t,z:ln(e,n).z})).sort((e,t)=>e.z-t.z);for(let{node:t,k:s}of h)for(let h of Sd[t.kind]()){let g=h.geometry.toNonIndexed(),_=g.getAttribute(`position`),v=g.getAttribute(`normal`);for(let g=0;g<_.count*t.max;g++){let y=g%_.count;l.push(Math.floor(g/_.count)),d.fromBufferAttribute(_,y),f.fromBufferAttribute(v,y),a.push(...h.patch(d,f)),o.push(h.level(d)),c.push(s),d.x+=h.offset??0,t.kind===`queue`&&(d.applyAxisAngle(m,-Math.PI/2),f.applyAxisAngle(m,-Math.PI/2)),d.applyAxisAngle(p,e).multiplyScalar(er(n)),f.applyAxisAngle(p,e),u.push(...h.half.map(e=>e*er(n)),vd[t.kind]??-1),r.push(d.x,d.y,d.z),i.push(f.x,f.y,f.z)}h.geometry.dispose(),g.dispose()}let g=new yt,_=(e,t,n)=>g.setAttribute(e,new P(t,n));return _(`position`,r,3),_(`normal`,i,3),_(`aPatch`,a,4),_(`aBody`,u,4),_(`aLevel`,o,1),_(`aOwner`,c,1),_(`aInstance`,l,1),g.setIndex(function(e){let t=Array.from({length:e},(e,t)=>t);return[...t.map(e=>e-e%3+2-e%3),...t]}(r.length/3)),g}var ef=()=>({at:new s,tint:new s(1,.58,.24),power:0}),tf={service:[.47,.46,.47],store:[.48,.46,.48],queue:[.76,.28,.28],client:[.42,.54,.11],device:[.5,.5,.2],external:[0,0,0]},nf=.95,rf={wide:1,side:.85,tall:.62},af=.045,of=.07,sf=.05,[cf,lf]=[Math.cos(e),Math.sin(e)],uf=class{uniforms;still;power=0;at=new s;constructor(e,t){this.uniforms=e,this.still=t}step(e,t,n,r){let{uBlaze:i,uBlazeTint:a,uT:o}=this.uniforms,s=t.reduce((e,t)=>t.power>e.power?t:e),c=t=>1-Math.exp(-e*t);if(s.power>0){let e=this.power<.03?1:c(s.pace??5);this.at.lerp(s.at,e),a.value.lerp(s.tint,e)}this.power+=(s.power*rf[r]-this.power)*c(s.pace??4),this.power<.004&&s.power===0&&(this.power=0);let{x:l,y:u,z:d}=this.at,f=this.still?0:o.value,p=(e,t)=>af*Math.sin(f*e)*Math.sin(f*t+e),m=1+of*Math.sin(f*9.1)*Math.sin(f*5.3);i.value.set(l+p(6.7,10.9),u+p(8.3,4.1),d-nf+p(5.9,9.7),0),i.value.w=this.power*m;let{uTorch:h,uSoaked:g}=this.uniforms;(this.power>0||h.value.w>0||g.value>0)&&this.arrange(n,r)}arrange({def:e,nodes:t},n){let{uBulk:r,uMid:i,uStand:a,uC:o,uN:s,uRise:c,uCable:l}=this.uniforms,u=er(n),d=0;e.nodes.forEach((e,n)=>{let{y:a,w:f}=s.value[n],p=t[e.id].down>0?1-a:c.value[n],m=u*p*(1-l.value[n]),h=vu(f),[g,_,v]=tf[e.kind];if(_*m*h<sf)return;r.value[d].set(1/(g*m),1/(_*m*h),1/(v*m));let{x:y,y:b,z:x}=o.value[n],S=b+_*u*(h-1);i.value[d++].set(y*cf-x*lf,S,y*lf+x*cf)}),a.value=d}},df=3,ff=2.8,pf=1.5,mf=I-.55,hf=.24,gf=1.35,_f=`
uniform float uWhirl;
vec3 whirl(vec4 seed,out float core){
float u=fract(seed.x*53.+uT*${(1/26).toFixed(4)}*mix(.75,1.25,seed.y));
float r=mix(${mf.toFixed(2)},.10,pow(u,.85));
float off=fract(seed.z*71.)+fract(seed.w*97.)-1.;
core=1.-abs(off);
off*=fract(seed.y*13.)<.17?2.1:mix(.62,.85,u);
float a=floor(fract(seed.y*29.)*3.)*2.0944+off- ${gf.toFixed(2)}*log(r/${mf.toFixed(2)})+uT*${hf.toFixed(2)};
return vec3(cos(a)*r,sin(a)*r,u);
}
vec2 whirlSlope(vec2 p){
float r=max(length(p),.02),a=atan(p.y,p.x);
vec2 out1=p/r,around=vec2(-out1.y,out1.x);
float ridge=-sin(3.*(a+ ${gf.toFixed(2)}*log(r/${mf.toFixed(2)})-uT*${hf.toFixed(2)}));
float hollow=r*exp(-r*r*1.1);
return uWhirl*smoothstep(${I.toFixed(2)},${(I-.9).toFixed(2)},r)
*((around+out1*${gf.toFixed(2)})*ridge*.085/max(r,.7)+out1*hollow*.55);
}
`,vf=e=>e.nodes.filter(e=>e.kind===`service`||e.kind===`store`),yf=e=>Math.max(df,Math.ceil(vf(e).length/2)),bf=e=>e*e*(3-2*e),xf=(e,t,n)=>t?Math.min(1,e+n/ff):Math.max(-.5/ff,e-n/pf);function Sf(e,t,n){let r=new Set(vf(e).map(e=>e.id)),i=[...t.falls.map(e=>({...e,by:1})),...t.returns.map(e=>({...e,by:-1}))].filter(e=>r.has(e.id)&&e.at<n).sort((e,t)=>e.at-t.at),[a,o,s]=[-.5/ff,0,0];for(let{at:t,by:r}of[...i,{at:n,by:0}])a=xf(a,o>=yf(e),t-s),o+=r,s=t;return a}var Cf=class{uniforms;way=-1;there=!1;fire=ef();constructor(e){this.uniforms=e,this.fire.at.set(0,.55,0),this.fire.tint.set(1,.4,.13)}get level(){return this.uniforms.uWhirl.value}clear(){this.way=-1,this.there=!1,this.uniforms.uWhirl.value=this.fire.power=0}step(e,{def:t,nodes:n},r){let i=vf(t).filter(({id:e})=>n[e].down>0&&n[e].standby<=0).length>=yf(t);this.way=r?Sf(t,r.incident,r.at):xf(this.way,i,e);let a=this.there&&!i&&this.way>.5;this.there=i;let o=bf(Math.max(0,this.way));return this.uniforms.uWhirl.value=o,this.fire.power=o*.85,a}},wf=5.6,Tf=1.04,Ef=.34,ep=1.35,tp=1,np=.55,rp=.55,ip=.5,ap=`
uniform vec3 uBeat;
float beatAt(float t){
float first=uBeat.x-t;
if(uBeat.z>0.)first=mod(first,uBeat.z);
vec2 since=vec2(first,first- ${Ef.toFixed(2)});
vec2 glow=smoothstep(vec2(0.),vec2(.06),since)*exp(-5.5*max(since,0.));
return uBeat.y*(glow.x+.6*glow.y);
}
`,op=`
float wakes(vec4 reach,float far){return reach.y*beatAt(reach.x+far*${(1/2.6).toFixed(3)});}
float passing(vec4 reach,float s){
float way=reach.z<0.?-s:s;
return(way>0.?reach.y:1.)*beatAt(reach.x+way*${(Tf/wf).toFixed(4)} +(way>0.?abs(reach.z):0.));
}
vec2 stuck(vec4 reach){
if(reach.w<=0.)return vec2(0.);
float hold=max(abs(reach.z),.01),since=uBeat.x-reach.x;
if(uBeat.z>0.)since=mod(since,uBeat.z);
float dies=step(reach.y,0.),rise=clamp(since/hold,0.,1.);
return vec2(step(0.,since)*rise*rise*exp(-mix(9.,3.5,dies)*max(since-hold,0.))*reach.w,dies);
}
`,sp=`
float along(vec3 ends,vec3 a,vec3 b,float t){
float whole=distance(a,b)*${(Tf/wf).toFixed(4)};
return ends.z*beatAt(min(ends.x+t*whole,ends.y+(1.-t)*whole));
}
`,cp=e=>!e.bypassed||e.breaker?0:e.backoff?.5:1;function lp(e,t,n,r=[]){let i=new Map(e.nodes.map((e,t)=>[e.id,t])),a=e.nodes.map((e,t)=>t===n?0:1/0),o=e.nodes.map(()=>-1),s=e.links.map(e=>{let[n,r]=[i.get(e.from),i.get(e.to)],[a,o]=[t[n],t[r]];return[n,r,Math.hypot(a.x-o.x,a.y-o.y,a.z-o.z)*Tf/wf]});for(let t of[!1,!0]){let n=a.map(e=>t&&e<1/0);for(let i=1;i<e.nodes.length;i++)for(let[e,i,c]of s)for(let[s,l]of t?[[e,i],[i,e]]:[[e,i]]){let e=a[s]+(r[s]??0)+c;n[l]||e>=a[l]||(a[l]=e,o[l]=s)}}return{reach:a,from:o}}function up({uReach:e,uEnds:t,uC:n},{def:r,nodes:i},a){let o=r.nodes.map(({id:e})=>cp(i[e])),s=o.map(e=>e*rp),{reach:c,from:l}=lp(r,n.value,a,s),u=c.map((e,t)=>e+s[t]),d=r.nodes.map((e,t)=>{let n=[];for(let e=t;e>=0;e=l[e])o[e]>0&&n.push(e);return n}),f=d.map(e=>e.reduce((e,t)=>e*(1-ip*o[t]),1)),p=new Map(r.nodes.map((e,t)=>[e.id,t]));r.nodes.forEach(({id:t},n)=>{let i=l[n]>=0&&!r.links.some(e=>e.to===t&&p.get(e.from)===l[n]);e.value[n].set(c[n],f[n],i?-s[n]:s[n],o[n])});let m=[];return t.value.forEach((e,t)=>{let n=r.links[t];if(!n)return void e.set(99,99,0);let[i,a]=[p.get(n.from),p.get(n.to)],o=m[t]=l[i]===a?a:i;e.set(o===i?u[i]:99,o===a?u[a]:99,f[o])}),{reach:c,leaves:u,from:l,force:f,behind:d,enters:m}}function dp(e,t,n){let r=[...e.map(e=>({...e,up:!1})),...t.map(e=>({...e,up:!0}))].filter(e=>e.at<=n).sort((e,t)=>e.at-t.at||+e.up-t.up),[i,a]=[new Set,new Set],o=[],s=0;for(let{id:e,at:t,up:n}of r)n?(i.delete(e),o.push(e),s=t):(i.size===0&&(a.clear(),o=[]),i.add(e),a.add(e),o=o.filter(t=>t!==e));if(a.size!==0)return{fallen:a,...i.size===0&&{whole:{first:o[0],at:s}}}}var fp=class{uniforms;fire={...ef(),pace:16};beating=!1;falls=[];returns=[];down=new Set;clock=0;now;since=-1/0;reach=new Map;way=[];lasts=0;shown;constructor(e){this.uniforms=e,this.fire.tint.set(.36,.57,.84)}clear(){this.rest(),this.down.clear(),this.reach.clear(),this.shown=void 0}rest(){this.falls.length=this.returns.length=0,this.now=void 0,this.since=-1/0,this.quiet()}quiet(){this.beating&&this.uniforms.uBeat.value.set(0,0,0),this.beating=!1,this.fire.power=0}leave({incident:e,at:t}){if(!(this.falls.length>0)){if(!this.beating)return this.rest();this.falls.push(...e.falls),this.returns.push(...e.returns),this.clock=t}}get busy(){return this.falls.length>0||this.shown!==void 0}asleep(e){return this.now?.fallen.has(e)?!(this.since>=(this.reach.get(e)??1/0)):!1}step(e,t,n,r){let{def:i}=t;if(n||(this.shown&&this.leave(this.shown),this.watch(e,t)),this.shown=n,!n&&this.falls.length===0)return!1;let a=n?n.at:this.clock,[o,s]=n?[n.incident.falls,n.incident.returns]:[this.falls,this.returns];this.now=dp(o,s,a);let{uBeat:c}=this.uniforms,l=this.since,u=this.now?.whole;if(this.since=u?a-u.at-ep:-1/0,!u||this.since<0)return this.quiet(),!1;if((l<0||n)&&this.plan(t,i.nodes.findIndex(e=>e.id===u.first)),this.since>this.lasts+Ef+tp)return n?this.quiet():this.rest(),!1;let d=this.now.fallen.size>=yf(i),f=d?1:np;c.value.set(this.since,f,0),this.beating=!0,this.carry(f);let p=Math.max(l,-1e-6);return i.nodes.forEach(({id:e},t)=>{let n=this.reach.get(e);p<n&&n<=this.since&&r(t,f)}),d&&p<this.lasts&&this.lasts<=this.since}watch(e,{def:t,nodes:n}){this.clock+=e;for(let{id:e}of t.nodes){let t=n[e].down>0;t!==this.down.has(e)&&(t?this.down.add(e):this.down.delete(e),(t?this.falls:this.returns).push({id:e,at:this.clock}))}}plan(e,t){let{reach:n,from:r}=up(this.uniforms,e,t);e.def.nodes.forEach(({id:e},t)=>this.reach.set(e,n[t])),this.lasts=Math.max(...n),this.way=[];for(let e=n.indexOf(this.lasts);e>=0;e=r[e])this.way.unshift(e)}carry(e){let{way:t,since:n,lasts:r,fire:i}=this,{uReach:a,uC:o}=this.uniforms,[s,c]=[a.value,o.value],l=t.findIndex(e=>s[e].x>n),u=t.at(l),d=t[Math.max(0,(l<0?t.length:l)-1)],[f,p]=[s[d].x+Math.abs(s[d].z),s[u].x],m=l<0?1:Math.max(0,(n-f)/(p-f));i.at.lerpVectors(c[d],c[u],m),i.power=e*Math.min(1,n/.08)*Math.exp(-3*Math.max(0,n-r))}},pp=.8,mp=.55,hp=[1.1,.85,1.35,.6],gp=[0,.25,-.25,.5],_p=.62,vp=.6,yp=1.5,bp=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function xp({down:e,standby:t}){if(t===0)return{beside:0,lying:0};if(t<0)return{beside:bp(1-(9-e)/pp),lying:1};let n=bp(t/Er),r=1-Math.exp(-3*(9-t));return{beside:Math.min(n,bp(1-e/ei)),lying:Math.min(n,r)}}var Sp=e=>vp*(1-Math.exp(-Math.max(0,e-wr)/yp)),Cp=.4;function wp({lag:e,lost:t}){let n=Sp(t);if(n===0)return{gone:n,way:0,missing:0};let r=1-(e-wr)/(t-wr);return{gone:n,way:r,missing:n*Math.min(1,(1-r)/.6)}}function Tp(e,t,n){let r=er(n)*le.store,i=ln(e.nodes.find(e=>e.id===t),n),a=e.nodes.filter(e=>e.id!==t).map(e=>ln(e,n)),o=Math.max(Math.abs(i.x),...a.map(e=>Math.abs(e.x))),s=Math.max(i.y,...a.map(e=>e.y)),c=(e,t)=>{let n=0;for(let o of a){let a=2*_p*r-Math.abs(i.x+e-o.x),s=1.6*r-Math.abs(i.y+t-o.y);n+=Math.max(0,a)*Math.max(0,s)}return n+Math.max(0,Math.abs(i.x+e)-o)+Math.max(0,i.y+t-s)*.3},l={x:0,y:0,cost:1/0};for(let e of hp)for(let t of gp)for(let n of[1,-1]){let[i,a]=[n*e*r,t*r],o=c(i,a);o<l.cost-.01&&(l={x:i,y:a,cost:o})}return{x:l.x,y:l.y}}var Ep=`
${z}
${nl}
${H}
${_n}
${pd}
${Su}
${El}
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
${te}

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

${_}
${_f}
${St}
${ap}
${op}
uniform vec4 uReach[8];
vec3 arc(vec3 a,vec3 b,float t){return mix(a,b,t)+vec3(0.,.22,.5)*sin(t*3.1416);}
void main(){
vec3 spot=position*REACH,start=aFrom*REACH,rest0=aRest0*REACH,rest1=aRest1*REACH;
int k=gl_VertexID % int(uCount);
vec4 s=uN[k],aside=uAside[k];
vec3 c=uC[k],first=c-vec3(aside.xy,${mp.toFixed(2)}*aside.w);
vec3 rd=aSeed.xyz-.5;
vec3 l=spot-first;
bool wreck=aside.z>0.&&fract(aSeed.z*31.)<.3;
float gone=uLost[k].x,newest=l.y/max(uTall[k],.01)+.5+(aSeed.x-.5)*.22-1.+gone;
bool lost=!wreck&&aside.z>0.&&gone>.02&&newest>0.;
float home=lost?clamp((uLost[k].y-(newest/(gone+.11)*.88+aSeed.w*.12)*${(1-Cp).toFixed(2)})/${Cp.toFixed(2)},0.,1.):0.;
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
vec3 axis=vec3(${Math.cos(e).toFixed(4)},0.,${(-Math.sin(e)).toFixed(4)});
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
vec3 beside=vec3(uCopy[k].xy,${mp.toFixed(2)}),at;
float from=(aSeed.x-.5)*2.;
if(abs(from)>(1.-uCopy[k].w)*.94){
late=1.-s.y;
ghost*=late;
float t=fract(aSeed.y+uT*.32);
at=first+beside*t+vec3(0.,tall*(.52+.42*sin(t*3.1416)),0.)+rd*.05;
}else{
float a=from*3.1416+ ${(Math.PI+e).toFixed(4)};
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
`,em=`
${nl}
${El}
${ap}
${sp}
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
`,tm=(e,t,n)=>Float32Array.from({length:t*n},e);function nm(e,t,n,r=!1){let i=new yt;for(let[t,n]of Object.entries(e))i.setAttribute(t,n);let a=new R({...r?{alphaToCoverage:!0}:f,uniforms:n,vertexShader:t,fragmentShader:r?o:C}),s=new nr(i,a);return s.frustumCulled=!1,s}var rm=e=>new Y(e,4,!0),im=class{uniforms;group=new pe;dust;shells;outline;random=rr(7);seeds;bodies=new Map;dots;to;knobs=[];starts=Tt(10,()=>new s);ends=Tt(10,()=>new s);def;homes=[];berths=[];constructor(e,t,n,r,i){this.uniforms=e;let{random:a}=this,o=n.particles;this.seeds=new Uint16Array(o*4);for(let e=0;e<o*4;e++)this.seeds[e]=a()*65535;this.to=rm(new Int16Array(o*4));let s={...e,tAir:{value:t.texture}},c=nm({position:this.to,aFrom:this.to,aRest0:this.to,aFacing0:this.to,aRest1:this.to,aFacing1:this.to,aSeed:new Y(this.seeds,4,!0)},Ep,{...s,uSize:{value:r},tWater:i},!0);this.dots=c.geometry;let l=nm({position:new Y(tm(a,n.packets,3),3),aLink:new Y(Float32Array.from({length:n.packets},(e,t)=>t%10),1)},em,{...s,uA:{value:this.starts},uB:{value:this.ends}});this.dust=cu(e,t,n.dust),this.shells=new Td(e),this.outline=new rd(e),l.renderOrder=this.dust.renderOrder=2,this.group.add(c,this.shells.mesh,this.outline.mesh,l,this.dust)}place(e,{info:t,rest:n,facing:r}){this.fill(`aRest${e}`,n,rm),this.fill(`aFacing${e}`,r,e=>new Y(e,4)),this.knobs[e]=t.knob,this.uniforms.uKnob.value.setComponent(e,tt(t.knob)),this.uniforms.uMotion.value.setComponent(e,de.indexOf(t.motion)),this.uniforms.uEmber.value.setComponent(e,t.warm?t.parts.indexOf(t.warm):-1)}fill(e,t,n){let r=this.dots.getAttribute(e);r===this.to?this.dots.setAttribute(e,n(t)):(r.array=t,r.needsUpdate=!0)}turn(e,t){let{value:n}=this.uniforms.uKnob;n.set(un(n.x,this.knobs[0],t,e),un(n.y,this.knobs[1],t,e))}leave(){let e=this.to.array,t=this.dots.getAttribute(`aFrom`).array,n=t===e?e.slice():t;n.set(e);let r=this.def.nodes.length,{uN:i,uC:a,uTall:o}=this.uniforms,s=i.value.map(({w:e},t)=>{let n=Math.round(e);return{whole:n,layers:Array.from({length:n},(e,t)=>bu(t,n)),y:a.value[t].y,tall:o.value[t]}});for(let t=0;t<e.length/4;t++){let{whole:i,layers:a,y:o,tall:c}=s[t%r];if(i<2)continue;let[l,u]=a[xu(this.seeds[t*4+1]/65535,i)];n[t*4+1]=xt(o+l*c+(it(e[t*4+1])-o)*u)}this.fill(`aFrom`,n,rm)}get flow(){return this.uniforms.uF.value}get empty(){return!this.def}prepare(e,t){let n=this.bodies.get(e.slug);if(n?.layout===t)return n;n?.glass.dispose();let r=this.seeds.length/4,i=new Int16Array(r*4);Sn(e,t,this.random,i);let a={layout:t,to:i,glass:Ed(e,t)};return this.bodies.set(e.slug,a),a}stand(e){let t=this.uniforms.uAside.value[e],n=this.homes[e],r=this.berths[e],i=r.x*t.w,a=r.y*t.w;if(i===t.x&&a===t.y)return;t.x=i,t.y=a;let o=this.uniforms.uC.value[e];o.set(n.x+i,n.y+a,n.z+mp*t.w);let{id:s}=this.def.nodes[e];this.def.links.forEach(({from:e,to:t},n)=>{e===s&&this.starts[n].copy(o),t===s&&this.ends[n].copy(o)})}detour(e,t,n){return this.starts[9].copy(e),this.ends[9].copy(t),this.flow[9].y=2+n,this.flow[9]}set keeping(e){this.outline.mesh.visible=e}show(e,t,n){if(e.nodes.length>8||e.links.length>=10)throw Error(`${e.slug} is too big for the hall`);let{to:r,glass:i}=this.prepare(e,t);n&&this.leave(),this.to.array=r,this.to.needsUpdate=!0,this.shells.mesh.geometry=this.outline.mesh.geometry=i;let a=new Map(e.nodes.map(e=>[e.id,ln(e,t)]));this.def=e,this.homes=[...a.values()],this.berths=e.nodes.map(n=>Tp(e,n.id,t)),this.uniforms.uCount.value=e.nodes.length,e.nodes.forEach((n,r)=>{this.uniforms.uC.value[r].copy(a.get(n.id)),this.uniforms.uN.value[r].set(0,0,0,n.min),this.uniforms.uRise.value[r]=1,this.uniforms.uKept.value[r].set(0,0,n.min),this.uniforms.uAside.value[r].set(0,0,0,0),this.uniforms.uCopy.value[r].set(this.berths[r].x,this.berths[r].y,0,0),this.uniforms.uTall.value[r]=le[n.kind]*er(t),this.uniforms.uCable.value[r]=0,this.uniforms.uBreak.value[r].set(0,0,0,0),this.uniforms.uPause.value[r].set(0,-1),n.kind===`queue`&&(this.uniforms.uBefore.value[r].copy(a.get(e.links.find(e=>e.to===n.id).from)),this.uniforms.uAfter.value[r].copy(a.get(e.links.find(e=>e.from===n.id).to)))});for(let t=0;t<10;t++){let n=e.links[t];this.starts[t].copy(n?a.get(n.from):this.ends[t].set(0,0,0)),n&&this.ends[t].copy(a.get(n.to)),this.flow[t].set(0,+!!n?.async,this.flow[t].z)}}},am=14,om=.62,sm=.5,cm=.9,lm=4,um=30,dm=1.6,fm=2.1,pm=new Set([`service`,`store`,`queue`]),[mm,hm]=[Math.cos(e),Math.sin(e)],gm=(e,t,n)=>{let r=L.clamp((e-t)/(n-t),0,1);return r*r*(3-2*r)},_m=(e,t,n)=>gm(e,h*.8,.85)*Math.min(1,sm*gm(t,om,1)+.5*gm(n,0,.55)),vm=`
${z}
${l}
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
`,ym=`
varying float vAcross,vLight;
void main(){
float r=abs(vAcross),core=smoothstep(.45,.1,r)*2.6+pow(1.-r,2.)*.55;
gl_FragColor=vec4(mix(vec3(.34,.44,1.),vec3(.80,.87,1.),smoothstep(.6,.1,r))*core*vLight,core*vLight);
}
`,bm=`
vec3 facing(vec3 v){return vec3(v.x*${mm.toFixed(4)} -v.z*${hm.toFixed(4)},v.y,v.x*${hm.toFixed(4)} +v.z*${mm.toFixed(4)});}
vec3 back(vec3 v){return vec3(v.x*${mm.toFixed(4)} +v.z*${hm.toFixed(4)},v.y,v.z*${mm.toFixed(4)} -v.x*${hm.toFixed(4)});}
`,xm=class{uniforms;mesh;fire=ef();slots=Tt(3,()=>-1);bodies=Tt(3,()=>new B);halves=Tt(3,()=>new B(1,1,1,0));hand=new B;held={value:0};plane=new st;middle=new s;spot=new s;constructor(e){this.uniforms=e;let t=[],n=[];for(let e=0;e<33;e++)for(let r=0;r<=am;r++){let i=t.length/3;t.push(r/am,-1,e,r/am,1,e),r<am&&n.push(i,i+1,i+2,i+1,i+3,i+2)}let r=new yt;r.setAttribute(`position`,new P(t,3)),r.setIndex(n),this.mesh=new X(r,new R({...f,uniforms:{...e,uBody:{value:this.bodies},uHalf:{value:this.halves},uHand:{value:this.hand},uHeld:this.held},vertexShader:bm+vm,fragmentShader:ym,side:2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.visible=!1,this.fire.tint.set(.46,.6,1)}clear(){this.slots.fill(-1),this.uniforms.uCharge.value.fill(0),this.fire.power=0,this.mesh.visible=!1}step(e,{def:t},n,r,i){let{uCharge:a,uN:o,uRain:s,uForm:c,uAway:l,uRise:u,uCable:d}=this.uniforms,f=a.value,p=c.value*(1-l.value),m=!1;t.nodes.forEach((t,n)=>{let{x:i,y:a,z:c}=o.value[n],l=pm.has(t.kind)&&r>dm&&u.value[n]===1?_m(s.value,i,c)*p*Math.max(0,1-4*a)*(1-d.value[n]):0,h=r<=dm?um:l>f[n]?cm:lm;f[n]+=(l-f[n])*(1-Math.exp(-e*h)),l===0&&f[n]<.004&&(f[n]=0),m||=f[n]>0}),this.mesh.visible=m,this.fire.power=0,this.hand.w=0,m&&this.arrange(t.nodes,n,i)}arrange(e,t,n){let{slots:r,bodies:i,halves:a,hand:o,middle:s,fire:c}=this,{uCharge:l,uC:u,uN:d}=this.uniforms,f=l.value;r.forEach((e,t)=>{(e<0||!f[e])&&(r[t]=-1)});for(let e=r.indexOf(-1);e>=0;e=r.indexOf(-1)){let t=-1;if(f.forEach((e,n)=>{e>(f[t]??0)&&!r.includes(n)&&(t=n)}),t<0)break;r[e]=t}let p=er(t);r.forEach((t,r)=>{let l=i[r];if(l.w=0,t<0)return;let{kind:m}=e[t],[h,g,_]=tf[m],v=vu(d.value[t].w),{x:y,y:b,z:x}=u.value[t];s.set(y,b+g*p*(v-1),x),l.set(s.x,s.y,s.z,f[t]);let S=a[r];if(S.set(h*p,g*p*v,_*p,Number(m===`store`)),l.w*l.w*.4>c.power&&(c.power=l.w*l.w*.4,c.at.copy(s)),!n)return;let C=S.x*1.15;if(this.plane.setFromNormalAndCoplanarPoint(n.direction,s),this.plane.constant+=C,!n.intersectPlane(this.plane,this.spot))return;let w=Math.sqrt(this.spot.distanceToSquared(s)-C*C)-S.x,T=Math.sqrt(l.w)*(1-gm(w,fm*.55,fm));T<=o.w||(o.set(this.spot.x,this.spot.y,this.spot.z,T),this.held.value=r)})}},Sm=12,Cm=`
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
`,wm=`
varying vec4 vC;
varying float vAcross;
void main(){
float a=1.-vAcross*vAcross;
gl_FragColor=vC*a*a;
}
`;function Tm(e,t,n,r){let i=new be,a=[],o=[];for(let e=0;e<=Sm;e++){a.push(e/Sm,-1,0,e/Sm,1,0);let t=e*2;e<Sm&&o.push(t,t+1,t+2,t+1,t+3,t+2)}i.setAttribute(`position`,new P(a,3)),i.setIndex(o),i.setAttribute(`aOwn`,t),i.instanceCount=e;let s=new X(i,new R({...f,uniforms:r,vertexShader:n,fragmentShader:wm,side:2}));return s.frustumCulled=!1,s.renderOrder=2,s.visible=!1,s}var Em=`
${Cm}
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
`,eh=class{mesh;much={value:0};gate=new s;constructor(e,t){let n=rr(67),r=Float32Array.from({length:t*2},(e,t)=>t%2?n():t/2);this.mesh=Tm(t,new c(r,2),Em,{uPx:e.uPx,uT:e.uT,uMuch:this.much,uGate:{value:this.gate}})}step(e,t){let{much:n}=this;return t&&this.gate.copy(t),n.value+=(Number(!!t)-n.value)*(1-Math.exp(-e*(t?.7:3))),!t&&n.value<.01&&(n.value=0),this.mesh.visible=n.value>0,n.value}},th=`
${V}
${Ce}
${_}
${_f}
${pn}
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
float r=length(p),water=step(r,${(I+.05).toFixed(2)});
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
`,nh=15.2,rh=.07;function ih(e,t){let n=-1;for(let r=0;r<24;r++){let i=r/24*Math.PI*2,a=nh/Math.cos(Math.PI/24);t.set(Math.sin(i)*a,0,Math.cos(i)*a).applyMatrix4(e.matrixWorldInverse),t.z>-e.near||(n=Math.max(n,t.applyMatrix4(e.projectionMatrix).y))}return Math.min(1,Math.max(0,n*.5+.5+rh))}var ah=2.1,oh=new dt().makeScale(1,-1,1),sh=class{uniforms;mesh;water=new T(rr(5));target=new ye(4,4,{type:_r,generateMipmaps:!0,minFilter:A});mirror=new wn;resolution=new gr(1,1);scratch=new s;scale=1;finer=1;material;constructor(e,t){this.uniforms=e,this.mirror.matrixAutoUpdate=!1,this.mirror.matrixWorldAutoUpdate=!1,this.material=new R({uniforms:{...e,...t.textures,tReflection:{value:this.target.texture},uRes:{value:this.resolution},tWater:this.water.surface},side:2,vertexShader:Ee(),fragmentShader:th}),this.mesh=new X(t.parts.floor,this.material)}wear({parts:e,textures:t}){this.mesh.geometry!==e.floor&&(this.mesh.geometry=e.floor,Object.assign(this.material.uniforms,t),this.material.uniformsNeedUpdate=!0)}resize(e,t,n){this.scale=n,this.resolution.set(e,t),this.fit()}set close(e){let t=e?ah:1;t!==this.finer&&(this.finer=t,this.fit())}fit(){let{x:e,y:t}=this.resolution,n=this.scale*this.finer;this.target.setSize(Math.max(2,Math.floor(e*n)),Math.max(2,Math.floor(t*n)))}prime(e,t,n){t!==this.mesh&&(e.setRenderTarget(this.target),e.render(t,n))}reflect(e,t,n,r){let{mirror:i,uniforms:a}=this;i.matrixWorld.multiplyMatrices(oh,n.matrixWorld),i.matrixWorldInverse.multiplyMatrices(n.matrixWorldInverse,oh),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrixInverse.copy(n.projectionMatrixInverse),i.layers.mask=n.layers.mask;let o=a.uPx.value;a.uPx.value=o*this.scale*this.finer;let s=[this.mesh,...r].filter(e=>e.visible);for(let e of s)e.visible=!1;let{target:c}=this;c.scissorTest=!0,c.scissor.set(0,0,c.width,Math.ceil(c.height*ih(n,this.scratch))),e.setRenderTarget(c),e.render(t,i);for(let e of s)e.visible=!0;a.uPx.value=o}},ch={wide:[.52,.37],tall:[.7,.27],side:[.64,.3]},lh=1.6,uh=5.2,dh=.17,fh=.45,ph=e=>1-Math.exp(-e/lh),mh=`
uniform vec3 uFrom[3],uTo[3];
uniform vec3 uGate[3];
uniform vec2 uPlace;
uniform float uT,uPx;
vec3 arc(vec3 a,vec3 b,float t){return mix(a,b,t)+vec3(0.,.22,.5)*sin(t*3.1416);}
`,hh=`
attribute float aDoor;
${mh}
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
`,gh=`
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
`,_h=`
${Cm}
${mh}
attribute vec2 aOwn;
const float COMES=.32,LIFE=2.9;
vec3 start,speed,a,b;
vec3 way(float t){
if(t<COMES)return arc(a,b,uPlace.x*max(t,0.)/COMES);
t-=COMES;
vec3 p=start+speed*t-vec3(0.,${(uh/2).toFixed(2)}*t*t,0.);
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
float lands=(speed.y+sqrt(speed.y*speed.y+ ${(uh*2).toFixed(1)}*(start.y-.03)))/${uh.toFixed(1)};
float on=band(p,ahead,.016*(1.-.7*tail),uPx,away);
on*=step(h(i+9.7),uGate[k].z)*uGate[k].x*smoothstep(0.,.1,at)*smoothstep(lands+.12,lands-.02,falls);
float young=exp(-falls*1.5),head=pow(1.-tail,1.8);
vec3 tint=t<COMES?vec3(.6,.82,1.):mix(vec3(1.,.2,.05),vec3(1.,.8,.5),young);
vC=vec4(tint,1.)*on*head*(t<COMES?.9:1.7+2.8*young);
}
`,vh=class{uniforms;still;iris;sparks;from=Tt(3,()=>new s);to=Tt(3,()=>new s);state=Tt(3,()=>new s(0,1,0));place=new gr;random=rr(29);sincePatter=0;fire=ef();constructor(e,t,n){this.uniforms=e,this.still=n;let r={uFrom:{value:this.from},uTo:{value:this.to},uGate:{value:this.state},uPlace:{value:this.place},uT:e.uT,uPx:e.uPx},i=rr(53),a=Float32Array.from({length:t*2},(e,t)=>t%2?i():t/2);this.sparks=Tm(t,new c(a,2),_h,r);let o=new be;o.setAttribute(`position`,new P([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),o.setIndex([0,1,2,1,3,2]);let s=Float32Array.from({length:3},(e,t)=>t);o.setAttribute(`aDoor`,new c(s,1)),o.instanceCount=3,this.iris=new X(o,new R({...f,uniforms:r,vertexShader:hh,fragmentShader:gh,side:2})),this.iris.frustumCulled=!1,this.iris.renderOrder=2,this.iris.visible=!1}clear(){for(let e of this.state)e.set(0,1,0)}step(e,t,n,r){let{state:i,from:a,to:o,uniforms:s,still:c}=this,{uMix:l,uForm:u,uAway:d,uLit:f,uC:p}=s,{def:m,doors:h,refused:g,share:_}=t,v=l.value>.85&&u.value>.85?Math.max(0,1-d.value*4):0,y=t=>c?1:1-Math.exp(-e*t);this.place.fromArray(ch[n]);let b=0,x=0,S=0,C=0,{fire:w}=this,T=ch[n][0];for(w.at.setScalar(0),m.links.forEach((t,n)=>{if(!h[n]||b===3)return;let[r,s]=[t.from,t.to].map(e=>m.nodes.findIndex(t=>t.id===e));a[b].copy(p.value[r]),o[b].copy(p.value[s]);let l=i[b],u=Math.min(1,f.value[r],f.value[s]),d=_===void 0?0:v*u;l.x+=c?d-l.x:L.clamp(d-l.x,-e/fh,e/fh),l.y+=((_??1)-l.y)*y(5),l.z+=(ph(g[n])-l.z)*y(6);let E=l.z*l.x;E>S&&([S,x]=[E,b]),C+=E,w.at.addScaledVector(a[b],E*(1-T)).addScaledVector(o[b],E*T),b++});b<3;b++)i[b].set(0,1,0);if(C>0&&w.at.divideScalar(C),w.power=S,this.iris.visible=i.some(e=>e.x>.01),this.sparks.visible=!c&&S>.01,this.sincePatter+=e,!this.sparks.visible||this.sincePatter<dh||(this.sincePatter=0,this.random()>S*1.5))return;let[E,D]=[a[x],o[x]],O=(Math.sign(E.x-D.x)||1)*this.random()*2.6;r((E.x+D.x)/2+O+this.random()-.5,(E.z+D.z)/2+this.random()*3.2-.6)}},yh=1.5,bh=class{order;place;swap=0;shown;front=0;wanted;next;constructor(e,t){this.order=e,this.place=t}want(e){e!==this.wanted&&(this.wanted=e,this.next=void 0,e!==this.shown?.name&&this.order(e))}deliver(e){e.name===this.wanted&&e.name!==this.shown?.name&&(this.next=e)}step(e,t){let n=this.front;if(this.swap!==n){let r=this.wanted===this.shown?.name?1:2,i=t?1:e/yh*r;this.swap=n?Math.min(1,this.swap+i):Math.max(0,this.swap-i);return}if(!this.next)return;let r=this.shown?1-this.front:this.front;this.place(r,this.next),this.front=r,this.shown=this.next,this.next=void 0,t&&(this.swap=r)}},xh=6e3,Sh=()=>new Worker(new URL(`/_astro/worker-CYRwUNVJ.js`,``+import.meta.url),{type:`module`}),Ch=class{deliver;begin;thread;open=0;rest;constructor(e,t=Sh){this.deliver=e,this.begin=t}order(e){clearTimeout(this.rest),this.open++,this.thread||(this.thread=this.begin(),this.thread.onmessage=({data:e})=>{--this.open===0&&(this.rest=setTimeout(()=>this.stop(),xh)),this.deliver(e)}),this.thread.postMessage(e)}stop(){this.thread?.terminate(),this.thread=void 0}},wh=80,Th=7,Eh=[.8,6.2],eg=16,tg=3.4,ng=2.4,rg=1,ig=.7;function ag(e,t){let n=Math.max(0,t)*ig,r=Math.abs(e)-n;if(r<=0)return e;let i=Math.max(0,t)-n;return Math.sign(e)*(n+(i&&i*(1-Math.exp(-r/i))))}var og=e=>Math.max(0,e)*1.3,sg=30,cg={back:10.4,height:2.3,wider:5};function lg(e,t,n){let r=Math.min(1,Math.max(0,(Math.abs(180-((t+180)%360+360)%360)-sg)/32)),i=r*r*(3-2*r),a=Math.max(0,e.back-cg.back)*i,o=Math.min(1,Math.max(0,(e.back-7)/2));return{back:e.back-a,fov:e.fov+(a>0?cg.wider*i:0),height:n+Math.max(0,cg.height-n)*i*o}}var ug=(e,t,n)=>Math.min(n,Math.max(t,e)),dg=class{reducedMotion;turn=0;height=0;held=!1;asked={turn:0,height:0};before=0;speed=0;from;constructor(e){this.reducedMotion=e}grab(){this.held=!0,this.speed=0,this.before=this.asked.turn,this.from=void 0}drag(e,t){this.asked.turn-=e*wh,this.asked.height+=t*Th}release(){this.held=!1}forget(){this.asked={turn:0,height:0},this.turn=this.height=this.speed=this.before=0,this.from=void 0}nudge(e){this.from=void 0,this.asked.turn+=e}step(e,t,n=!1,[r,i]=Eh){let{asked:a}=this;if(this.from??=t.turn,this.held){let n=(a.turn-this.before)/e;this.speed+=(n-this.speed)*(1-Math.exp(-e*20)),this.before=a.turn,this.from=t.turn}else if(Math.abs(t.turn-this.from)>rg){let t=this.reducedMotion?0:Math.exp(-e*ng);a.turn*=t,a.height*=t,this.speed=0}else this.reducedMotion||(a.turn+=this.speed*e,this.speed*=Math.exp(-e*tg));if(n){let e=Math.round(a.turn/360)*360;a.turn-=e,this.before-=e,this.turn-=e}let[o,s]=[33+t.turn,33-t.turn],[c,l]=[t.height-r,i-t.height];n||(a.turn=ug(a.turn,-og(o),og(s))),a.height=ug(a.height,-og(c),og(l));let u=a.turn<0?o:s,d=a.height<0?c:l,f=this.reducedMotion?1:1-Math.exp(-e*eg);this.turn+=((n?a.turn:ag(a.turn,u))-this.turn)*f,this.height+=(ag(a.height,d)-this.height)*f}},fg=1e3/60,pg=1e3/30,mg=3e3,hg=9e4,gg=1,_g=600,vg=class{tick=-1/0;drawn=-1/0;until=-1/0;due(e,t,n=!0){let r=e-this.tick;this.tick=e,t&&(this.until=e+_g);let i=e-this.drawn+r<=(n?fg:pg)+gg;return e>this.until&&i?!1:(this.drawn=e,!0)}},yg=class{last=0;notice(e){this.last=e}on(e,t){return e-this.last<(t?hg:mg)}},bg=1.9,xg=`
uniform vec4 uDrops[14];
uniform int uWet;
uniform float uAspect;
vec2 aroundDrops(vec2 uv){
if(uWet<1)return uv;
vec4 d=uDrops[gl_InstanceID];
vec2 low=vec2(-${bg},-${bg}),high=vec2(${bg},${bg}*(1.+d.w));
return(d.xy+mix(low,high,uv)*d.z)/vec2(uAspect,1.);
}
`,Sg=.032,Cg=.019,wg=.7,Tg=class{uniforms={uDrops:{value:Tt(14,()=>new B)},uWet:{value:0},uFine:{value:.2}};drops=[];random=rr(59);owed=0;level=0;step(e,t,n,r){let{drops:i,random:a,uniforms:o}=this;if(this.level+=(Number(t>.02)-this.level)*(1-Math.exp(-e/wg)),t<=.02&&this.level<.03){i.length=o.uWet.value=this.owed=this.level=0;return}let s=Math.round(4+10*t);for(this.owed+=t>.02?e*(.7+3*t):0;this.owed>=1;){if(this.owed--,i.length>=s)continue;let e=a()*n,t=.12+a()*.86;Math.hypot((e/n-r.x)/r.z,(t-r.y)/r.w)>1&&this.add(e,t,.009+.021*a()**1.6)}for(let n of i){if(n.age+=e,n.speed===0){n.r+=e*t*.0016*(.5+n.own),n.r>Sg&&(n.speed=.01);continue}let r=(.09+13*(n.r-Cg))*(1+.8*Math.sin(n.y*34+n.own*40));n.speed+=(r-n.speed)*(1-Math.exp(-e*5));let o=n.speed*e;n.y-=o,n.x+=Math.sin(n.y*21+n.own*50)*o*.28,n.r-=o*.011,n.sheds-=o,n.sheds<0&&i.length<14&&(n.sheds=.07+.08*a(),this.add(n.x,n.y+n.r*3.4,.004+.003*a())),n.r<Cg&&(n.speed=0)}this.join();for(let e=i.length-1;e>=0;e--)(i[e].r<=0||i[e].y<-.06)&&i.splice(e,1);o.uWet.value=i.length,i.forEach(({x:e,y:t,r:n,speed:r,age:i},a)=>{let s=1-Math.exp(-i*16)+.35*Math.exp(-i*9)*Math.sin(i*26),c=n*Math.max(.05,s)*Math.sqrt(this.level);o.uDrops.value[a].set(e,t,c,.15+Math.min(1.1,r*6))})}add(e,t,n){this.drops.push({x:e,y:t,r:n,speed:0,age:0,sheds:.05,own:this.random()})}join(){for(let e of this.drops)if(e.speed!==0)for(let t of this.drops)t===e||t.r<=0||t.y>e.y||Math.hypot(t.x-e.x,t.y-e.y)>(e.r+t.r)*.9||(e.r=Math.min(.044,Math.hypot(e.r,t.r*.75)),t.r=0)}},Eg=5,e_=`
varying vec2 vU;
void main(){
vU=uv;
gl_Position=vec4(position.xy,0.,1.);
}
`,t_=`
${xg}
varying vec2 vU;
void main(){
vU=aroundDrops(uv);
gl_Position=vec4(vU*2.-1.,0.,1.);
}
`,n_=`
${hr}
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
`,r_=`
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
`,i_=`
${r_}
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
`,a_=`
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
`,o_=`
varying vec2 vU;
uniform sampler2D tAirLight;
uniform vec2 uAirSize;
void main(){
vec2 corner=(vU*(uAirSize+1.)-.5)/uAirSize,one=1./uAirSize;
vec3 c=texture2D(tAirLight,corner+one).rgb+texture2D(tAirLight,corner-one).rgb;
c+=texture2D(tAirLight,corner+one*vec2(1,-1)).rgb+texture2D(tAirLight,corner+one*vec2(-1,1)).rgb;
gl_FragColor=vec4(c*.25,1.);
}
`,s_=`
${r_}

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
`,c_=(e={})=>new ye(4,4,{type:_r,depthBuffer:!1,...e}),l_=e=>c_(e?{format:on,type:ie}:{}),u_=(e,t,n=e_)=>new R({uniforms:e,vertexShader:n,fragmentShader:t,depthTest:!1,depthWrite:!1}),d_=.005,f_=100,p_=192,m_=class{uniforms;main;drops=new Tg;refocused=1;downs;ups;airLight;glass;halved=c_();blurred=c_();quad=new X(new nn(2,2));camera=new dn(-1,1,1,-1,0,1);down=u_({tSource:{value:null},uTexel:{value:new gr},uFirst:{value:0}},`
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
`);up=u_({tSource:{value:null},tBase:{value:null},uTexel:{value:new gr}},`
varying vec2 vU;
uniform sampler2D tSource,tBase;
uniform vec2 uTexel;
void main(){
vec3 c=vec3(0.);
for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)
c+=texture2D(tSource,vU+vec2(x,y)*uTexel).rgb*(x==0?2.:1.)*(y==0?2.:1.);
gl_FragColor=vec4(c/16.*.85+texture2D(tBase,vU).rgb,1.);
}
`);air;halve;soft;gather;lens;wetLens;patches=new X(new be);focus;constructor(e,t,n){this.uniforms=e,this.downs=Tt(Eg,()=>l_(n)),this.ups=Tt(4,()=>l_(n)),this.airLight=l_(n),this.glass=l_(n),this.glass.texture.generateMipmaps=!0,this.glass.texture.minFilter=A,this.main=c_({depthBuffer:!0,samples:t.msaa,depthTexture:new a(4,4,fe)}),this.air=u_({...e,tDepth:{value:this.main.depthTexture},uUnproject:{value:new dt},uCamera:{value:new dt}},n_),this.quad.frustumCulled=!1,this.focus={tDepth:{value:this.main.depthTexture},uFocus:{value:12},uSoft:{value:0},uWide:{value:0},uAim:{value:new B(.5,.5,1,1)},uClip:{value:new gr(.1,90)},uSharp:this.uniforms.uSharp},this.halve=u_({...this.focus,tScene:{value:this.main.texture},uTexel:{value:new gr}},i_),this.soft=u_({tHalf:{value:this.halved.texture},uReach:{value:new gr}},a_);let r={uAirSize:{value:new gr(1,1)}};this.gather=u_({...r,tAirLight:{value:this.airLight.texture}},o_);let i={...this.focus,...this.drops.uniforms,tGlass:{value:this.glass.texture},tGlow:{value:this.downs[2].texture},tScene:{value:this.main.texture},tSoft:{value:this.blurred.texture},tBloom:{value:this.ups[0].texture},...r,tGathered:{value:this.halved.texture},uHalfSize:{value:new gr(1,1)},uT:e.uT,uVeil:e.uVeil,uRush:e.uRush,uAspect:{value:1}};this.wetLens=u_(i,s_,t_),this.lens=u_({...i,uWet:{value:0}},s_,t_),this.patches.material=this.wetLens;let{index:o,attributes:s}=this.quad.geometry;this.patches.geometry.setIndex(o),this.patches.geometry.setAttribute(`position`,s.position),this.patches.geometry.setAttribute(`uv`,s.uv),this.patches.frustumCulled=!1}compile(e){let{halve:t,soft:n,air:r,gather:i,down:a,up:o,lens:s}=this;return Promise.all([t,n,r,i,a,o,s].map(t=>(this.quad.material=t,e.setRenderTarget(t===s?null:this.halved),e.compileAsync(this.quad,this.camera))))}passes(e){let{halve:t,soft:n,air:r,gather:i,down:a,up:o,lens:s}=this;return[()=>this.pass(e,t,this.halved),()=>this.pass(e,n,this.blurred),()=>this.pass(e,r,this.airLight),()=>this.pass(e,i,this.halved),()=>this.pass(e,a,this.downs[0]),()=>this.pass(e,o,this.ups[0]),()=>{this.pass(e,s,null),e.clear()}].map(t=>()=>{e.setRenderTarget(this.main),t()})}resize(e,t,n){this.main.samples!==n&&(this.main.samples=n,this.main.dispose());let r=(e,t)=>Math.max(2,e>>t);this.main.setSize(e,t),this.downs.forEach((n,i)=>n.setSize(r(e,i+1),r(t,i+1))),this.ups.forEach((n,i)=>n.setSize(r(e,i+1),r(t,i+1)));let i=Math.max(2,Math.floor(e/3)),a=Math.max(2,Math.floor(t/3));this.airLight.setSize(i,a),this.glass.setSize(Math.max(2,Math.round(p_*e/t)),p_),this.drops.uniforms.uFine.value=p_/t;for(let n of[this.halved,this.blurred])n.setSize(r(e,1),r(t,1));this.halve.uniforms.uTexel.value.set(1/e,1/t),this.gather.uniforms.uAirSize.value.set(i,a),this.lens.uniforms.uHalfSize.value.set(this.halved.width,this.halved.height),this.lens.uniforms.uAspect.value=e/t}render(e,t,n,r,i,a=null){let{down:o,up:s,air:c,gather:l,lens:u,halved:d,airLight:f}=this;this.focus.uClip.value.set(t.near,t.far);let p=i?.open??0;this.focus.uFocus.value=n+(this.uniforms.uIris.value.x-n)*p,this.focus.uWide.value=p,i&&this.focus.uAim.value.copy(i.aim);let m=d_*(1+.5*p);this.soft.uniforms.uReach.value.set(m*d.height/d.width,m),this.refocused=r?Math.min(1,this.refocused+1/f_):0,this.focus.uSoft.value=this.refocused*L.smoothstep(this.uniforms.uWave.value,20,50),this.focus.uSoft.value>0&&(this.pass(e,this.halve,this.halved),this.pass(e,this.soft,this.blurred)),c.uniforms.uUnproject.value.copy(t.projectionMatrixInverse),c.uniforms.uCamera.value.copy(t.matrixWorld),this.pass(e,c,f),d.viewport.set(0,0,f.width+1,f.height+1),this.pass(e,l,d),d.viewport.set(0,0,d.width,d.height),this.drops.uniforms.uWet.value>0&&(o.uniforms.tSource.value=this.main.texture,o.uniforms.uTexel.value.set(.3/this.glass.width,.3/this.glass.height),o.uniforms.uFirst.value=0,this.pass(e,o,this.glass));let h=this.main;this.downs.forEach((t,n)=>{o.uniforms.tSource.value=h.texture,o.uniforms.uTexel.value.set(1/h.width,1/h.height),o.uniforms.uFirst.value=+!n,this.pass(e,o,t),h=t});for(let t=3;t>=0;t--)s.uniforms.tSource.value=h.texture,s.uniforms.tBase.value=this.downs[t].texture,s.uniforms.uTexel.value.set(1/h.width,1/h.height),h=this.ups[t],this.pass(e,s,h);this.pass(e,u,a);let g=this.drops.uniforms.uWet.value;if(!g)return;this.patches.geometry.instanceCount=g;let _=e.autoClear;e.autoClear=!1,e.render(this.patches,this.camera),e.autoClear=_}pass(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.quad,this.camera)}},h_=467e4,g_={high:{dpr:1.5,pixels:h_,particles:11e4,packets:5200,dust:2600,rain:1400,reflectionScale:.34,reflectionEvery:1,msaa:4,beamSteps:12,softFocus:!0},phone:{dpr:1.4,pixels:h_,particles:36e3,packets:2600,dust:900,rain:420,reflectionScale:.3,reflectionEvery:3,msaa:0,beamSteps:5,softFocus:!1},low:{dpr:.6,pixels:h_,particles:18e3,packets:1600,dust:300,rain:0,reflectionScale:.25,reflectionEvery:6,msaa:0,beamSteps:0,softFocus:!1}};function __(e,t){return/swiftshader|llvmpipe|softpipe|basic render|software/i.test(e)?`low`:t?`phone`:`high`}function v_(e,t){e.dpr=Math.min(e.dpr,t),e.pixels=h_*(t/1.5)**2}var y_=[e=>e.softFocus=!1,e=>e.beamSteps=0,e=>e.reflectionEvery=Math.max(e.reflectionEvery,4),e=>v_(e,1),e=>v_(e,.75)],b_=y_.length;function x_(e,t=0){let n={...g_[e]};for(let e of y_.slice(0,t))e(n);return n}var S_=({dpr:e,pixels:t},n,r,i)=>Math.min(i,e,Math.sqrt(t/(n*r))),C_=1.4,w_=({msaa:e},t)=>t>=C_?Math.min(e,2):e,T_=45,E_=57,e1=2e3,t1=6,n1=250,r1=class{rung;onChange;frames=[];elapsed=0;slow=0;before=0;useless=0;calm=0;regained=-1;best=0;done=!1;constructor(e,t){this.rung=e,this.onChange=t}go(e){this.calm=this.slow=0,this.rung=e,this.onChange(e)}frame(e){if(this.done)return;if(e>n1){this.frames=[],this.elapsed=0;return}if(this.frames.push(e),this.elapsed+=e,this.elapsed<e1)return;let t=this.frames.sort((e,t)=>e-t).slice(0,Math.max(1,Math.floor(this.frames.length*.95))),n=1e3*t.length/t.reduce((e,t)=>e+t,0);if(this.frames=[],this.elapsed=0,this.before&&(this.useless=n<this.before*1.05?this.useless+1:0,this.before=0,this.useless>=2))this.done=!0,this.go(this.rung-2);else if(n>=T_){if(this.slow=0,this.calm=n>=E_?this.calm+1:0,this.calm<t1||this.rung<=this.best)return;this.regained=this.rung-1,this.useless=0,this.go(this.regained)}else this.calm=0,++this.slow<2||(this.slow=0,this.rung>=b_?this.done=!0:(this.before=n,this.rung===this.regained&&(this.best=this.rung+1),this.go(this.rung+1)))}},i1=`hall.quality`,a1=12096e5;function o1(e){try{let t=JSON.parse(localStorage.getItem(i1)??`null`);return!t||t.gpu!==e||!(Date.now()-t.at<a1)?0:Number.isInteger(t.rung)?Math.min(b_,Math.max(0,t.rung-1)):0}catch{return 0}}function s1(e,t){try{localStorage.setItem(i1,JSON.stringify({gpu:e,rung:t,at:Date.now()}))}catch{}}var c1=9,l1=.72,u1=.84,d1=1.3,f1=1.4,p1=new s(.62,.8,1),m1=new s(1,.5,.17),h1={close:0,thrown:0},g1=e=>1-Math.exp(-e/c1),_1=({pause:e,next:t})=>e>0?Math.log2(+e)+Math.min(.999,1-t/e):-1,v1=.4;function y1({pause:e,next:t}){if(e<=0)return{close:0,thrown:0};let n=e-t,r=Math.max(0,1-t/v1)**2;return{close:Math.max(r,Math.exp(-n*9)),thrown:n*2*Math.exp(1-n*2)}}var b1=`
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
`,x1=`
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
`,S1=`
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
`,C1=class{uniforms;still;mesh;ring;size=0;place=new B;state=new B;end=new s;grip=new B;held;fire=ef();queue=-1;inside=0;constructor(e,t,n){this.uniforms=e,this.still=n;let r=rr(41),i=Float32Array.from({length:t*4},()=>r());this.mesh=nm({position:new Y(new Float32Array(t*3),3),aSeed:new Y(i,4)},b1,{uPx:e.uPx,uT:e.uT,uKnot:{value:this.place},uState:{value:this.state},uGrip:{value:this.grip}}),this.mesh.renderOrder=2,this.mesh.visible=!1;let a=new yt;a.setAttribute(`position`,new P([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),a.setIndex([0,1,2,1,3,2]),this.ring=new X(a,new R({...f,uniforms:this.mesh.material.uniforms,vertexShader:x1,fragmentShader:S1})),this.ring.frustumCulled=!1,this.ring.renderOrder=3,this.ring.visible=!1}get grasp(){return this.grip.w}get reachable(){return this.mesh.visible&&this.state.y===0&&this.state.w<.5?this.queue:void 0}clear(){this.size=this.inside=this.state.y=this.state.w=this.fire.power=0,this.grip.set(0,0,0,0),this.queue=-1,this.mesh.visible=this.ring.visible=!1}step(e,{def:t,nodes:n}){let{state:r,uniforms:i,place:a,end:o}=this,s=e=>n[t.nodes[e].id].again;this.size<.02&&(this.queue=t.nodes.reduce((e,t,r)=>n[t.id].again>(e<0?.1:s(e))?r:e,-1));let c=this.queue;if(this.fire.power=0,c<0)return void(this.mesh.visible=this.ring.visible=!1);let l=n[t.nodes[c].id],u=n[t.links.find(e=>e.from===t.nodes[c].id).to],d=t=>1-Math.exp(-e*t);if((l.breaker||!l.bypassed)&&!this.still){if(r.y+=e/d1,r.y>=1)return this.clear()}else r.y=0,this.size+=(g1(l.again)-this.size)*d(this.still?60:5);let f=Number(l.backoff&&!l.breaker);r.w+=(f-r.w)*d(this.still?60:4);let p=u.down>0?0:1-.65*r.w;this.inside+=(p-this.inside)*d(this.still?60:4.5);let{close:m,thrown:h}=this.still||u.down<=0?h1:y1(l),g=u1+.16000000000000003*this.inside-r.w*(.1-.12*m+.06*h),_=Math.sin(g*Math.PI);o.copy(i.uC.value[c]).lerp(i.uAfter.value[c],g);let v=1+r.w*(.3*h-.5*m),y=l1*Math.sqrt(this.size)*(1-.45*this.inside)*v;a.set(o.x,o.y+_*.22,o.z+_*.5,y),r.x=this.size,r.z=Math.min(1,this.size*8)*(1+r.w*(.55*m-.25))*i.uCable.value[c]*Math.min(1,i.uLit.value[c])*(1-Math.min(1,i.uAway.value*4)),this.mesh.visible=this.size>.02&&r.z>.01;let{grip:b}=this,x=this.held===t.nodes[c].id;b.x=l1*Math.sqrt(g1(ti(t,t.nodes[c].id))),b.w+=(Number(x&&!this.still)-b.w)*d(9);let S=(1-r.w)*(1-this.inside)*(1-r.y);b.y=r.z*S*(.42+.58*Math.max(b.w,Number(x))),this.ring.visible=this.mesh.visible&&b.y>.01,b.z+=(Number(!this.still)*(1-Math.exp(-l.shed/f1))-b.z)*d(6),this.fire.at.set(a.x,a.y,a.z),this.fire.tint.copy(p1).lerp(m1,Math.min(1,this.size*1.4)*(1-.9*r.w)),this.fire.power=this.size*r.z*(1-r.y)}},w1=[0,10,20,32,46,62],T1=[0,-9,7,14],E1=2,e0=.6,t0=5,n0=90,r0=3,i0=(e,t)=>t0*Math.hypot(e,t*2),a0=T1.flatMap(e=>w1.flatMap(t=>(t?[t,-t]:[0]).map(t=>({dx:t,dy:e,far:i0(t,e)})))),o0=(e,t,n,r)=>Math.max(0,Math.min(t,r)-Math.max(e,n));function s0(e,t,n,r,i,a){let{x:o,y:s,wide:c,tall:l}=e[n],u=o+r-c/2-r0,d=o+r+c/2+r0,f=s+i,p=s+i+l,m=i0(r,i);m+=40*(Math.max(0,-u)+Math.max(0,d-a));for(let t=0;t<e.length;t++){let r=e[t];if(t===n||!r.wide)continue;let i=r.x+r.dx,a=r.y+r.dy,o=o0(u,d,i-r.wide/2,i+r.wide/2);o&&(m+=E1*o*o0(f,p,a,a+r.tall))}for(let e=0;e<t.length;e++){if(e===n)continue;let r=t[e],i=o0(u,d,r.x-r.halfWidth,r.x+r.halfWidth);i&&(m+=e0*i*o0(f,p,r.y-r.halfHeight,r.y+r.halfHeight))}return m}function c0(e,t,n){for(let r=0;r<2;r++)e.forEach((r,i)=>{if(!r.wide)return;let a=(r,a)=>s0(e,t,i,r,a,n),o=a(r.dx,r.dy)-(r.dx||r.dy?n0:0);for(let{dx:e,dy:t,far:n}of a0){if(n>=o-1)continue;let i=a(e,t);i<o-1&&([o,r.dx,r.dy]=[i,e,t])}})}var l0=1.5,u0=2,d0=2.5,f0=.9,p0=class{level=0;step(e,t,n,r){if(t.down<=0)return this.level>0&&(this.level=Math.min(1,this.level+e*u0)),this.level<1?this.level>0:(r<.02&&(this.level=0),!1);let i=t.standby>0?0:Eu(t);return this.level>i?this.level=Math.max(i,this.level-e*d0):n&&r>f0&&(this.level=Math.min(i,this.level+e*l0)),!1}},m0=7.2;function h0(e,t){return e.kind===`queue`?1-Math.exp(-t.queued/m0):Math.min(1,t.throughput/(e.capacity*Math.max(1,t.instances)))}function g0({def:e,nodes:t},n){return e.links.some(({from:e,to:r})=>{let i=t[r];return e===n&&(i.down>0||yr(i))})}function _0(e,t){let n=e.nodes[t];return n.bypassed?Number(n.open===0&&g0(e,t)):yr(n)?Math.min(1,.4+n.wait):0}function v0(e,t){let n=Math.min(1,(1-e)*4);t.set(.75+n*.25,.88-n*.6,1-n*.85)}var y0=1.7,b0=[`uN`,`uRise`,`uCable`,`uKept`,`uF`,`uGlow`,`uBlaze`,`uBlazeTint`,`uMid`,`uBulk`,`uStand`],x0=e=>typeof e==`number`?e:e.clone(),S0=e=>Array.isArray(e)?e.map(x0):x0(e),C0=class{uniforms;still;knot;blaze;values=[];twin;piled=!1;level=0;alarm=0;constructor(e,t,n){this.uniforms=e,this.still=n,this.knot=new C1(e,t,n),this.blaze=new uf(e,n)}show(e){e&&!this.shows&&(this.values=b0.map(e=>S0(this.uniforms[e].value))),this.twin=e}clear(){this.twin=void 0,this.level=0,this.piled=!1,this.knot.clear()}get shows(){return this.twin!==void 0||this.level>0}draw(e){this.knot.mesh.visible=this.piled,this.during(e),this.knot.mesh.visible=!1}swap(){b0.forEach((e,t)=>{let n=this.uniforms[e];[n.value,this.values[t]]=[this.values[t],n.value]})}during(e){if(!this.shows)return e();this.swap(),e(),this.swap()}step(e,t,n){if(!this.shows)return;let r=t=>this.still?1:1-Math.exp(-e*t);if(this.level+=(Number(!!this.twin)-this.level)*r(this.twin?1.6:1.1),!this.twin&&this.level<.01)return this.clear();let i=this.twin?.world??t;this.during(()=>{this.read(e,i,r),this.knot.step(e,i),this.piled=this.knot.mesh.visible,this.knot.mesh.visible=!1,this.blaze.step(e,[this.knot.fire],i,n)})}read(e,t,n){let{def:r,nodes:i}=t,{uN:a,uRise:o,uCable:s,uKept:c,uF:l,uLit:u,uAside:d,uGlow:f}=this.uniforms;r.nodes.forEach((r,l)=>{let u=i[r.id],f=a.value[l],p=this.still?1:e/.5;s.value[l]+=L.clamp(Number(u.bypassed)-s.value[l],-p,p),f.x+=(h0(r,u)-f.x)*n(7),f.z+=(_0(t,r.id)-f.z)*n(3.5);let m=o.value;m[l]=u.down>0?1:f.y>.95&&m[l]===1&&!this.still?0:Math.min(1,m[l]+e/y0),f.y+=(Number(u.down>0)-f.y)*n(3),f.w=u.down>0||m[l]===0||this.still?u.instances:yu(f.w,u.instances,e);let h=u.down>0?ed(u,r.min):f.w;c.value[l].set(Tu(u,f.y,m[l],d.value[l].w),Eu(u),h)}),t.flow.forEach((e,t)=>{let a=l.value[t],{from:o,to:s}=r.links[t],[c,d]=[i[o],i[s]],f=c.down>0&&d.down>0||c.open>0||d.open>0,p=e=>u.value[r.nodes.findIndex(t=>t.id===e)];a.x+=(e-a.x)*n(7),a.z+=((f?0:p(o)*p(s))-a.z)*n(4)}),v0(t.success,f.value),this.alarm=Math.min(1,(1-t.success)*4)}},w0=1.35,T0=.6,E0=3,ev=12,tv=.9,nv=3;function rv(e,t){let n=t=>{let r={ids:[t],share:1};for(let i of e.links){if(i.from!==t)continue;let e=n(i.to),[a,o]=[[t,...e.ids],i.share*e.share],s=a.length-r.ids.length;(s>0||s===0&&o>r.share)&&(r={ids:a,share:o})}return r};return n(t).ids}var iv=e=>e*e*(3-2*e);function av(e,t,n,r){let i=Math.sin(r*Math.PI);return e.x=t.x+(n.x-t.x)*r,e.y=t.y+(n.y-t.y)*r+i*.22,e.z=t.z+(n.z-t.z)*r+i*.5,e}var ov=class{route;spent=new Map;answers;answered;done;failed;closing=!1;over=!1;back=0;closed=0;leg=0;way=0;stay=0;held=0;constructor(e,t){let{links:n}=e.def;this.route=rv(e.def,t);let{route:r}=this,i=r.findIndex((t,i)=>n.some((n,a)=>e.later[a]&&n.from===t&&n.to===r[i+1]));this.answers=i<0?r.length-1:i}get here(){return this.route[this.way>.6?this.leg+1:this.leg]}get link(){if(this.replying){let e=this.answers-Math.floor(this.back);return[this.route[e-1],this.route[e]]}return this.way>0?[this.route[this.leg],this.route[this.leg+1]]:void 0}takes(e,t){let n=this.route.indexOf(e);return n>=0&&this.route[n+1]===t&&(this.failed===void 0||n<this.leg)}shines(e){return this.failed===void 0?this.route.includes(e):this.passed(e)}get replying(){return this.back>0&&this.back<this.answers}passed(e){let t=this.route.indexOf(e);return t>=0&&t<=this.leg}step(e,t){if(this.replying){if(this.back=Math.min(this.back+e/tv,this.answers),this.replying)return;this.answered=Math.max(t.latency,this.total(this.answers))}if(this.closing){this.closed+=e,this.over=this.closed>nv;return}if(this.way>0){if(this.way+=e/w0,this.way<1)return;this.leg++,this.way=this.stay=this.held=0}this.stay+=e;let n=this.route[this.leg],r=this.route[this.leg+1],{wait:i,down:a,bypassed:o}=t.nodes[n];if(o){this.way=1e-6;return}let s=r!==void 0&&t.nodes[r].bypassed,c=s&&t.nodes[r].open>0;s&&(r=this.route[this.leg+2]);let l=a>0||r!==void 0&&t.nodes[r].down>0;if(l&&!c&&(this.held+=e),c?this.stay>=T0:s&&this.held>3){this.spent.set(n,br+i+Math.min(this.held,3));let e=t.nodes[this.route[this.leg+1]].fallback?Tr(t.def,this.route[this.leg+1]):void 0;if(e!==void 0&&t.nodes[e].down<=0){this.route=[...this.route.slice(0,this.leg+1),e],this.answers=this.leg+1,this.way=1e-6;return}this.failed=this.total(this.leg),this.closing=!0}else this.stay>ev&&(this.over=!0),l||this.stay<T0+Math.min(i,E0)||(this.leg>0&&!this.spent.has(n)&&this.spent.set(n,br+i+this.held),r||(this.closing=!0,this.done=this.total(this.leg)),this.leg===this.answers&&this.answered===void 0&&this.leg>0?this.back=1e-6:r&&(this.way=1e-6))}total(e){return this.route.slice(0,e+1).reduce((e,t)=>e+(this.spent.get(t)??0),0)}at(e,t){let n=this.route[this.leg],r=this.route[this.leg+1]??n;return av(e,t(n),t(r),iv(Math.min(1,this.way)))}answerAt(e,t){if(!this.replying)return;let[n,r]=this.link;return av(e,t(n),t(r),1-this.back%1)}},sv={wide:{behind:1.5,above:.45,front:4.7,ahead:.35},side:{behind:1.2,above:.3,front:5,ahead:.3},tall:{behind:0,above:.9,front:5.6,ahead:0}};function cv({x:e,y:t,z:n},r){let{behind:i,above:a,front:o,ahead:s}=sv[r],[c,l]=[e-i,n+o];return{turn:Math.atan2(c,l)*180/Math.PI,height:Math.max(.9,t+a),back:Math.hypot(c,l),look:t,fov:r===`side`?40:46,shift:0,lift:.05,pan:e+s}}var lv=class{position=new s;turn=new q;fov=45;shift=0;lift=0;copy(e){return this.position.copy(e.position),this.turn.copy(e.turn),Object.assign(this,{fov:e.fov,shift:e.shift,lift:e.lift})}},uv=25.6,dv=9.5,[fv,pv]=[14.6,1.6],mv=1.55,hv=60,gv=3.3,_v=12,vv=.0015,yv=14,bv=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},xv=new s(0,1,0),Sv=e=>Math.max(fv,Math.hypot(e.position.x,e.position.z)+pv),Cv=class{curve=new d(new s,new s,new s,new s);marks=new Float32Array(15);a=new s;b=new s;length=0;measure(){this.curve.getPoint(0,this.a),this.length=0;for(let e=1;e<=yv;e++)this.curve.getPoint(e/yv,this.b),this.marks[e]=this.length+=this.a.distanceTo(this.b),this.a.copy(this.b)}at(e,t){let{marks:n}=this,r=1;for(;r<yv&&n[r]<e;)r++;let i=(e-n[r-1])/Math.max(n[r]-n[r-1],1e-4);this.curve.getPoint((r-1+Math.min(1,Math.max(0,i)))/yv,t)}},wv=class{from;to;at;speed=0;hurried=!1;out=new Cv;way=new Cv;constructor(e,t,n=0){this.from=e,this.to=t,this.at=n}hurry(){this.hurried=!0}step(e,t){let n=this.hurried?_v:gv,r=this.at-t,i=(this.speed+n*r)*e,a=Math.exp(-n*e);this.at=Math.min(1,Math.max(0,t+(r+i)*a)),this.speed=(this.speed-n*i)*a,Math.abs(this.at-t)<vv&&Math.abs(this.speed)<.02&&(this.at=t)}get metres(){return this.at*(this.out.length+this.way.length)}get place(){return this.metres<this.out.length?this.from:this.to}get veil(){let e=this.metres-this.out.length,[t,n]=this.dark,r=e<0?this.out.length:this.way.length;return 1-bv(Math.abs(e),t,Math.min(n,r*.7))}get legs(){let{length:e}=this.out;return[Math.min(1,this.metres/e),Math.max(0,(this.metres-e)/this.way.length)]}},Tv=class extends wv{door;dark=[.5,5.5];outward=new q;inward=new q;constructor(e,t,n,r=0){super(e,t,r),this.door=n,this.outward.setFromAxisAngle(xv,-L.degToRad(n))}lay(e,t){let n=L.degToRad(this.door),[r,i]=[Math.sin(n),-Math.cos(n)],{v0:a,v1:o,v2:s,v3:c}=this.out.curve;a.copy(e.position),c.set(r*uv,mv,i*uv),s.set(r*9.5,1.35,i*9.5),o.lerpVectors(a,s,.42).setY(Math.min(a.y,.85)),this.out.measure();let l=Sv(t),{v0:u,v1:d,v2:f,v3:p}=this.way.curve;u.set(0,mv,l+dv),d.set(0,mv,l-.5),p.copy(t.position),f.set(p.x*1.12,p.y,p.z*1.12),this.way.measure()}stand(e,t,n){let[r,i]=this.legs;if(i<=0){this.out.at(this.metres,n.position),n.turn.slerpQuaternions(e.turn,this.outward,bv(r,.02,.5));let t=1-bv(r,0,.4);n.shift=e.shift*t,n.lift=e.lift*t,n.fov=L.lerp(e.fov,hv,bv(r,.1,.8));return}this.way.at(this.metres-this.out.length,n.position);let a=bv(i,.3,1);n.turn.slerpQuaternions(this.inward,t.turn,a),n.shift=t.shift*a,n.lift=t.lift*a,n.fov=L.lerp(hv,t.fov,bv(i,.1,1))}},Ev=3,[ey,ty]=[.12,Tn-.45],ny=66,ry=80,iy=class extends wv{dark=[.15,2.4];steep=new q;heading=new s;lay(e,t){let n=this.to===`shaft`,r=n?e:t,{heading:i}=this;i.copy(r.position).setY(0).normalize();let[a,o]=[i.x*Ev,i.z*Ev],s=Math.atan2(i.x,i.z);this.steep.setFromEuler(new wt(L.degToRad(n?-80:ry),s,0,`YXZ`));let{v0:c,v1:l,v2:u,v3:d}=this.out.curve,{v0:f,v1:p,v2:m,v3:h}=this.way.curve;c.copy(e.position),h.copy(t.position),n?(d.set(a,ey,o),u.set(a*1.1,3.4,o*1.1),l.lerpVectors(c,u,.45).setY(Math.max(c.y,3.4)+.5),f.set(a,ty,o)):(d.set(a,ty,o),u.set(a,ty-5,o),l.copy(c).setY(Math.min(c.y+3,ty)),f.set(a,ey,o));let g=(h.y-f.y)*.45;p.set(a,f.y+g,o),m.copy(h).setY(h.y-g*.5),n||(p.set(a,1.6,o),m.lerpVectors(f,h,.6).setY(Math.max(h.y,1.2))),this.out.measure(),this.way.measure()}stand(e,t,n){let[r,i]=this.legs,{lerp:a}=L;if(i<=0){this.out.at(this.metres,n.position),n.turn.slerpQuaternions(e.turn,this.steep,bv(r,.08,.85));let t=1-bv(r,0,.5);n.shift=e.shift*t,n.lift=e.lift*t,n.fov=a(e.fov,ny,bv(r,.1,.8));return}this.way.at(this.metres-this.out.length,n.position);let o=bv(i,.2,1);n.turn.slerpQuaternions(this.steep,t.turn,o),n.shift=t.shift*o,n.lift=t.lift*o,n.fov=a(ny,t.fov,bv(i,.1,1))}},ay=new s(0,me-.35,2.9),oy=new s(0,7.8,5.1),[sy,cy]=[74,62],ly=class extends wv{dark=[.15,2.4];inside=new Cv;steep=new q().setFromEuler(new wt(L.degToRad(sy),0,0,`YXZ`));get deep(){return this.from===`shaft`||this.to===`shaft`}get up(){return this.to===`surface`}get climbed(){return(this.up?this.at:1-this.at)*this.total}get total(){return(this.deep?this.out.length:0)+this.inside.length+this.way.length}get water(){return this.deep?this.out.length:0}lay(e,t){let[n,r]=this.up?[e,t]:[t,e],{v0:i,v1:a,v2:o,v3:s}=this.inside.curve;if(this.deep){let{v0:e,v1:t,v2:r,v3:o}=this.out.curve;e.copy(n.position),o.set(0,ty,Ev),t.copy(e).setY(Math.min(e.y+3,ty)),r.set(0,ty-5,Ev),this.out.measure(),i.set(0,ey,Ev),a.set(0,3,3.6)}else i.copy(n.position),a.copy(i).lerp(oy,.35).setY(i.y+.6);s.copy(ay),o.set(0,oy.y+1.2,oy.z+1.4),this.inside.measure();let{v0:c,v1:l,v2:u,v3:d}=this.way.curve;c.copy(ay),d.copy(r.position),l.set(0,ay.y+3.4,ay.z-.4),u.lerpVectors(l,d,.62).setY(d.y+.7),this.way.measure()}stand(e,t,n){let[r,i]=this.up?[e,t]:[t,e],{lerp:a}=L,{climbed:o,water:s}=this,c=s+this.inside.length;if(o>=c){let e=(o-c)/this.way.length;this.way.at(o-c,n.position);let t=bv(e,.12,1);n.turn.slerpQuaternions(this.steep,i.turn,t),n.shift=i.shift*t,n.lift=i.lift*t,n.fov=a(cy,i.fov,t);return}let l=o/c;o<s?this.out.at(o,n.position):this.inside.at(o-s,n.position),n.turn.slerpQuaternions(r.turn,this.steep,bv(l,.04,this.deep?.4:.8));let u=1-bv(l,0,.5);n.shift=r.shift*u,n.lift=r.lift*u,n.fov=a(r.fov,cy,bv(l,.1,.9))}get building(){return this.deep?`hall`:this.up?this.from:this.to}get place(){let{climbed:e,water:t}=this;return e<t?`shaft`:e>t+this.inside.length?`surface`:this.building}get veil(){return this.deep?1-bv(Math.abs(this.climbed-this.water),...this.dark):0}get legs(){let e=(this.up?this.total-this.way.length:this.way.length)/this.total;return[Math.min(1,this.at/e),Math.max(0,(this.at-e)/(1-e))]}};function uy(e,n,r=0){return e===`surface`||n===`surface`?new ly(e,n,r):e===`shaft`||n===`shaft`?new iy(e,n,r):new Tv(e,n,t(e,n),r)}var[dy,fy]=[1.75,3.4],py=2.4,my=`
varying vec3 vP,vQ,vN;
void main(){
vQ=position;
vN=normal;
vP=(modelMatrix*vec4(position,1.)).xyz;
gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`,hy=`
${V}
uniform sampler2D tConcrete;
uniform vec3 uTint;
varying vec3 vP,vQ,vN;
void main(){
vec2 q=abs(vN.y)>.5?vQ.xz:vQ.zy;
float tone=texture2D(tConcrete,q*.25).g-.5;
float k=(floor(vQ.z/${py.toFixed(1)})+.5)*${py.toFixed(1)},off=vQ.z-k;
float strip=smoothstep(.045,.03,abs(off))*step(-.5,vN.y);
float edge=min(${dy.toFixed(2)} -abs(vQ.x)+step(.5,abs(vN.x))*9.,min(vQ.y,${fy.toFixed(1)} -vQ.y)+step(.5,abs(vN.y))*9.);
vec3 c=vec3(.34,.33,.315)*clamp(1.+tone*2.2,.2,1.8)*(.05+.34/(1.+off*off*5.))*(.45+.55*smoothstep(0.,.5,edge));
gl_FragColor=vec4((c+strip*1.5)*uTint,1.);
}
`,gy=`
void main(){gl_FragColor=vec4(.002,.003,.005,1.);}
`,_y=class{group=new pe;tint=new s(1,1,1);way;door;concrete;constructor(e,t){this.concrete=t;let n=dv+1.5,r=new gn(dy*2,fy,n).translate(0,fy/2,n/2);r.setIndex([...r.getIndex().array].slice(0,24)),this.way=new X(r,new R({side:1,uniforms:{...e,tConcrete:this.concrete,uTint:{value:this.tint}},vertexShader:my,fragmentShader:hy})),this.door=new X(new nn(2.06,2.9).translate(0,1.45,0),new R({side:2,vertexShader:my,fragmentShader:gy})),this.group.add(this.way,this.door);for(let e of this.group.children)e.frustumCulled=!1;this.hide()}hide(){this.way.visible=this.door.visible=!1}leave(e){let t=L.degToRad(e);this.way.visible=!1,this.door.visible=!0,this.door.position.set(Math.sin(t)*(uv+.33),0,-Math.cos(t)*(uv+.33)),this.door.rotation.y=-t}arrive(e,t){this.door.visible=!1,this.way.visible=!0,this.way.position.z=e,this.tint.fromArray(t)}},vy=`
varying vec3 vA;
varying vec3 vQ;
varying vec3 vSize;
varying vec4 vC;
`,yy=(e=``,t=``)=>`
${b}
attribute vec3 aPlace;
attribute vec4 aShape;
attribute float aRank;
attribute vec4 aLow,aHigh;
uniform float uFiled;
varying vec3 vP,vN;
varying vec2 vL;
${vy}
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
`,by={turn:12,long:1.25,wide:.9,street:.1,main:.17,river:.42,shops:72},xy=e=>by.shops*(.12+.84*e),Sy=e=>e.toFixed(4),Cy=by.turn*Math.PI/180,wy=`
uniform float uRan,uCrowd;
vec2 plan(vec2 p){return vec2(p.x*${Sy(Math.cos(Cy))} -p.y*${Sy(Math.sin(Cy))},-p.x*${Sy(Math.sin(Cy))} -p.y*${Sy(Math.cos(Cy))});}
float river(float y){return-3.2+1.25*sin(y*.62+.4);}
`,Ty=`
${V}
${Ce}
${wy}
varying vec2 vF;
vec3 cars(float off,float main_,float line,float along,float seed){
float lane=off>0.?1.:-1.,middle=mix(${Sy(by.street)},${Sy(by.main)},main_)*.48;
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
vec2 from=vec2(floor(h1(vec2(k,1.7))*12.)-5.,floor(h1(vec2(k,5.1))*5.)+8.)*vec2(${Sy(by.long)},${Sy(by.wide)});
vec2 to=vec2(floor(h1(vec2(k,9.3))*12.)-5.,floor(h1(vec2(k,3.9))*5.)+8.)*vec2(${Sy(by.long)},${Sy(by.wide)});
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
vec2 q=plan(vP.xz),grid=vec2(${Sy(by.long)},${Sy(by.wide)});
vec2 line=floor(q/grid+.5),off=q-line*grid,w=fwidth(q);
vec2 main_=vec2(step(abs(mod(line.x+2.,4.)-2.),.1),step(abs(mod(line.y+2.,4.)-2.),.1));
vec2 half_=mix(vec2(${Sy(by.street)}),vec2(${Sy(by.main)}),main_);
vec2 on=smoothstep(half_+w,half_-w,abs(off));
float bank=abs(q.x-river(q.y))- ${Sy(by.river)},wet=smoothstep(w.x,-w.x,bank);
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
`,Ey=`
${V}
${Ce}
${wy}
${vy}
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
`,e2=[yy(),Ey],t2=`
const vec3 CHARGED=vec3(.20,.80,.72),STUCK=vec3(1.,.46,.09);
uniform float uRan,uCrowd,uAlive;
`,n2=`
${V}
${Ce}
${t2}
${vy}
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
`,r2=[yy(`
float r=vC.y,beat=uRan*.16+r*13.,k=floor(beat),f=fract(beat);
float rented=step(1.-mix(.05,.22,uCrowd),chance(vec2(k,r*91.7)))*(1.-vC.z);
float out_=rented*smoothstep(0.,.05,f)*smoothstep(.42,.36,f);
at.xz-=way*.15*out_;
vC.w=rented*(f<.42?out_:2.);
`,`
uniform float uRan,uCrowd;
float chance(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
`),n2],i2=`
${V}
${Ce}
${t2}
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
`,a2=3,o2=.55,s2=.16,c2={wide:1,tall:.5,side:.8},l2=`
${z}
${_n}
${pd}
${ap}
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
`,u2=`
${z}
${H}
varying vec3 vAt;
varying vec4 vState;
varying float vSeed;
varying vec4 vHand;
const float HAND=${sd.toFixed(2)};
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
`,d2=class{uniforms;mesh;aims=Tt(8,()=>new B);constructor(e){this.uniforms=e;let t=8*a2,n=new nn(2,1,1,6).translate(0,.5,0),r=n.attributes.position.count,i=new Float32Array(t*r*3),a=new Float32Array(t*r*2),o=[];for(let e=0;e<t;e++){i.set(n.attributes.position.array,e*r*3);let t=[Math.floor(e/a2),e%a2-1];for(let n=0;n<r;n++)a.set(t,(e*r+n)*2);o.push(...Array.from(n.index.array,t=>t+e*r))}n.dispose();let s=new yt;s.setAttribute(`position`,new Y(i,3)),s.setAttribute(`aBeam`,new Y(a,2)),s.setIndex(o),this.mesh=new X(s,new R({...f,side:2,uniforms:{...e,uAim:{value:this.aims}},vertexShader:l2,fragmentShader:u2})),this.mesh.frustumCulled=!1}step(e,t,n){let{uC:r,uMix:i,uForm:a}=this.uniforms,o=!1;this.aims.forEach((s,c)=>{let l=r.value[c],u=c<t,d=s.x===l.x&&s.y===l.y&&s.z===l.z;!d&&s.w===0&&s.set(l.x,l.y,l.z,0);let f=c/Math.max(t-1,1),p=u&&d&&i.value>.62&&a.value*2.2>f*.7+.1;s.w=L.clamp(s.w+(p?e/o2:-e/s2),0,c2[n]),o||=s.w>0}),this.mesh.visible=o}},f2=.28,p2=.08,m2=.46,h2=.12,g2=1.6,_2=.18,v2=3,y2=e=>f2+p2*(Math.max(e,1)-1);function b2(e){let t=e.nodes.map(({id:t})=>e.links.filter(({from:e,to:n})=>e===t||n===t).length);return t.indexOf(Math.max(...t))}var x2=({def:e,nodes:t})=>e.nodes.every(({id:e})=>t[e].down<=0&&t[e].open<=0),S2=class{uniforms;heart;phase=0;level=0;count=0;course;dying;died=-1;constructor(e,t){this.uniforms=e,this.heart=t}clear(){this.level=0,this.dying=void 0}step(e,t,n,r,i,a){let{uBeat:o}=this.uniforms,s=Number(r&&!this.heart.busy&&x2(t));if(this.level===0){if(s===0)return 1;this.phase=.5,this.plan(t)}let c=e/(s?g2:_2);if(this.level=Math.min(1,Math.max(0,this.level+(s?c:-c))),this.heart.beating)return this.level=0,1;let l=y2(n),u=this.level*(m2+.32*Math.min(1,(n-1)/9));this.phase+=e*l,this.phase>=1&&(this.phase%=1,this.count++,this.plan(t),s&&i(b2(t.def),u)),o.value.set(this.phase/l,u,u>0?1/l:0);let d=this.phase/l;return this.lose(d,1/l,a),1+h2*u*2*Math.min(1,d/.1)*Math.exp(-3.2*d)}plan(e){this.course=up(this.uniforms,e,b2(e.def))}lose(e,t,n){let{reach:r,leaves:i,force:a,behind:o,enters:s}=this.course,{uReach:c,uEnds:l}=this.uniforms,u=n=>this.count-Math.ceil((n-e)/t),d=(e,t)=>o[e].some(e=>c.value[e].w>=1)&&u(t)%v2===2?0:a[e];r.forEach((e,t)=>{let n=c.value[t];n.y=d(t,e),n.w<1||n.y>0||u(e)===this.died||(this.died=u(e),this.dying=t)}),s.forEach((e,t)=>l.value[t].z=d(e,i[e]));let f=this.dying;f===void 0||(e-i[f]+t)%t>t/2||(this.dying=void 0,n(f))}},C2=3,w2=1.2;function T2(e){let t=Math.min(1,Math.max(0,(e-C2)/7));return t*t*(3-2*t)}var E2=1.6,e4=7,t4=.13;function n4(e,t,n){let r=Math.min(1,t*2.5),i=r+(e-r)*Math.exp(-Math.max(n,0)/(r>e?E2:e4));return Math.max(i,r)<.01?0:i}var r4=`
${z}
${j}
${O}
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
`,i4=`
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
`,a4=class{most;mesh;drips;constructor(e,t){this.most=t,this.drips=Math.round(t*t4);let n=new be;n.setAttribute(`position`,new P([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let r=rr(23),i=Float32Array.from({length:(this.drips+t)*3},()=>r());n.setAttribute(`aDrop`,new c(i,3)),n.instanceCount=1,this.mesh=new X(n,new R({...f,uniforms:{...e,uDrips:{value:this.drips}},vertexShader:r4,fragmentShader:i4,side:2})),this.mesh.frustumCulled=!1}fall(e,t){let n=t>0?this.drips:0;this.mesh.geometry.instanceCount=n+Math.round(this.most*e)}},o4={stands:[[-60,10.4],[-22,11],[16,10.4]],spacing:1.1,block:.82,foot:.05,reader:3.55,pace:[.21,.55,.34],slide:.42},s4=e=>e.toFixed(3),c4=`
uniform float uRan;
float grown(float chain){return uRan*(chain<.5?${s4(o4.pace[0])}:chain<1.5?${s4(o4.pace[1])}:${s4(o4.pace[2])})+chain*.37;}
float slid(float g){float t=clamp(fract(g)/${s4(o4.slide)},0.,1.);return t*t*(3.-2.*t);}
`,l4=`
float chain=floor(aShape.w*.5),g=grown(chain),s=slid(g);
float place=floor((at.y- ${s4(o4.foot)})/${s4(o4.spacing)} +.01);
at.y-=s*${s4(o4.spacing)};
vec3 rise=(high-low)*${s4(o4.spacing/o4.block)}*s;
low=max(low-rise,0.);high=max(high-rise,0.);
vC=vec4(aShape.w,mod(place+floor(g),512.),s,place);
`,u4=([e,t])=>{let n=e*Math.PI/180;return`vec2(${s4(Math.sin(n)*t)}, ${s4(-Math.cos(n)*t)})`},d4=`
bool inTheWay(vec3 p){
vec2 c=${u4(o4.stands[0])};
if(distance(p.xz,${u4(o4.stands[1])})<distance(p.xz,c))c=${u4(o4.stands[1])};
if(distance(p.xz,${u4(o4.stands[2])})<distance(p.xz,c))c=${u4(o4.stands[2])};
return distance(p.xz,c)<2.6&&h1(floor(gl_FragCoord.xy))>=smoothstep(3.4,5.,distance(cameraPosition.xz,c));
}
`,f4=`
vec3 tintOf(float chain){return chain<.5?vec3(.40,.60,1.):chain<1.5?vec3(.28,.95,.88):vec3(.70,.48,1.);}
`,p4=`
${V}
${Ce}
${f4}
${d4}
${vy}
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
float above=vP.y- ${s4(o4.reader)},read=smoothstep(.25,-.25,above)*mix(.25,1.,uAlive),fresh=smoothstep(7.2,10.4,vP.y);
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
`,m4=[yy(l4,c4),p4],h4=`
${V}
${Ce}
${f4}
${d4}
${c4}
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
`,g4=90,_4=`
uniform float uT,uPx,uMains;
attribute vec3 aSeed;
varying float vA;
varying float vDrop;
void main(){
vDrop=step(1.,aSeed.z);
float h=fract(aSeed.z);
vec3 p=position;
float t=fract(uT/2.5+h);
p.y=vDrop>.5?${Tn.toFixed(1)}*(1.-t*t):mod(p.y-uT*(.03+.05*h),${Tn.toFixed(1)});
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
`,v4=`
uniform vec3 uCool,uWarm;
varying float vA,vDrop;
void main(){
vec2 q=gl_PointCoord-.5;
float a=vDrop>.5?smoothstep(.035,.0,abs(q.x))*smoothstep(.5,.1,abs(q.y)):smoothstep(.5,.05,length(q));
vec3 c=vDrop>.5?uCool*.5+uWarm*.06:uCool*.22+uWarm*.10;
gl_FragColor=vec4(c*a*vA,0.);
}
`;function y4(e){let t=rr(41),n=new Float32Array(2130),r=new Float32Array(2130);for(let e=0;e<710;e++){let i=t()*Math.PI*2,a=Math.sqrt(t())*(e<g4?3.6:ct-.3);n.set([Math.sin(i)*a,t()*Tn,Math.cos(i)*a],e*3),r.set([t(),t(),t()*.999+Number(e<g4)],e*3)}let i=new yt;i.setAttribute(`position`,new Y(n,3)),i.setAttribute(`aSeed`,new Y(r,3));let a=new R({...f,uniforms:e,vertexShader:_4,fragmentShader:v4});return new nr(i,a)}var b4=Math.cos(24*Math.PI/180),x4=1/512;function S4(e){let t=e.getAttribute(`position`).array,n=e.getIndex().array,r=new Map,i=t.length/3,a=new Uint32Array(i),o=e=>Math.round(e/x4)+32768;for(let e=0;e<i;e++){let[n,i,s]=[t[e*3],t[e*3+1],t[e*3+2]],c=(o(n)*65536+o(i))*65536+o(s),l=r.get(c);l===void 0&&r.set(c,l=r.size),a[e]=l}let s=n.length/3,c=new Float32Array(s*3),l=new Map,u=[],d=(e,n)=>{for(let r of[e,n])u.push(t[r*3],t[r*3+1],t[r*3+2])};for(let e=0;e<s;e++){let[r,o,s]=[n[e*3],n[e*3+1],n[e*3+2]];if(a[r]===a[o]||a[o]===a[s]||a[s]===a[r])continue;let[u,f,p]=[t[r*3],t[r*3+1],t[r*3+2]],[m,h,g]=[t[o*3]-u,t[o*3+1]-f,t[o*3+2]-p],[_,v,y]=[t[s*3]-u,t[s*3+1]-f,t[s*3+2]-p],[b,x,S]=[h*y-g*v,g*_-m*y,m*v-h*_],C=Math.sqrt(b*b+x*x+S*S)||1;c[e*3]=b/C,c[e*3+1]=x/C,c[e*3+2]=S/C;for(let t=0;t<3;t++){let[r,o]=[n[e*3+t],n[e*3+(t+1)%3]],s=a[o]*i+a[r],u=l.get(s);if(u!==void 0&&u>=0){let t=Math.floor(u/3)*3;c[e*3]*c[t]+c[e*3+1]*c[t+1]+c[e*3+2]*c[t+2]<=b4&&d(r,o),l.set(s,-1)}else{let n=a[r]*i+a[o];l.has(n)||l.set(n,e*3+t)}}}for(let e of l.values()){if(e<0)continue;let t=Math.floor(e/3)*3;d(n[e],n[t+(e-t+1)%3])}return u}var C4=`front`,w4=`sky`,T4=`
${V}
${Ce}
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
`,E4=`
${V}
${Ce}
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
`,e3=Ee(),t3=Ee(`
attribute vec2 aPanel;
varying vec2 vF;
${b}
`,`
vF=aPanel/512.;
`,`
if(leftOut(position,6.3))gl_Position=NOWHERE;
`),n3=`
${V}
${Ce}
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
`,r3=`
attribute vec3 aLit;
varying vec3 vP,vA;
void main(){
vP=position;
vA=aLit;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}
`,i3=`
${V}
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
`,a3=`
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
`,o3=`
${V}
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
`,s3=`
${b}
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
`,c3=`
${V}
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
`,l3=`
${b}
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
`,u3=`
${V}
${Ce}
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
`,d3=`
${b}
varying vec3 vP;
void main(){
vP=position;
gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
gl_Position.z-=.0006*gl_Position.w;
if(leftOut(position,6.3))gl_Position=NOWHERE;
}
`,f3=`
${V}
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
`,p3=`
${V}
${ut}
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
`,m3={boxes:[l3,u3]},h3={archive:m3,dispatch:{racks:Ty,boxes:e2},station:{racks:i2,boxes:r2},vault:{racks:h4,boxes:m4}};function g3(e,{x:t,y:n,z:r}){let i=e.getObjectByName(C4);i&&(i.visible=Math.hypot(t,r)<13.2||r<0||n>12)}function _3(e,t){let n=e.getObjectByName(w4);n&&(n.visible=!t)}function v3(e,t,n){let{parts:r,textures:i}=t,a={...e,...i},o=(e,t,n={})=>new R({side:2,uniforms:a,vertexShader:e,fragmentShader:t,...n}),s=h3[n]??m3,c=!r.front,l=c?new K(ct,40).rotateX(Math.PI/2).translate(0,Tn,0):new K(7,24).rotateX(Math.PI/2).translate(0,14.4,-1.5),u=new X(l,o(d3,p3));u.name=w4;let d=o(e3,T4),p=[new X(r.room,d)];if(r.front){let e=new X(r.front,d);e.name=C4,p.push(e)}let m=new pe;m.add(new X(r.racks,o(t3,s.racks??n3)),...p,...r.rig?[new X(r.rig,o(e3,E4))]:[],new X(r.metal,o(r3,i3)),new X(r.props,o(s3,c3)),...r.plants?[new X(r.plants,o(a3,o3,{alphaToCoverage:!0}))]:[],...t.filing?[new X(t.filing.geometry,o(...s.boxes))]:[],u,...c?[y4(e)]:[],new ee(function(e){let t=new P(e.flatMap(S4),3);return new yt().setAttribute(`position`,t)}([r.room,...r.rig?[r.rig]:[],r.racks]),new R({...f,uniforms:e,vertexShader:d3,fragmentShader:f3})));for(let e of m.children)e.frustumCulled=!1;return m.children.at(-1).layers.enable(1),m}var y3=1.25,b3=2.75,x3=1.12,S3=1.5,C3=3.2,w3=new s(0,me-.3,2.9),T3=84,E3=68,e6={wide:{at:[21.6,18.4],look:[14.9,-5],fov:50,lift:0},tall:{at:[25.5,24.5],look:[15.4,-5],fov:62,lift:.1},side:{at:[21.6,18.4],look:[14.9,-5],fov:46,lift:0}},{lerp:t6,degToRad:n6,smoothstep:r6}=L,i6=new s(0,1,0),a6=()=>new d(...[0,1,2,3].map(()=>new s)),o6=class{hovered=0;fallen=0;pace=1;down=a6();out=a6();start=new lv;steep=new q;matrix=new dt;target=new s;constructor(){this.steep.setFromEuler(new wt(-n6(T3),0,0,`YXZ`))}hurry(){this.pace=C3}get hit(){return this.fallen>=x3}get over(){return this.fallen>=b3}get since(){return this.fallen}step(e,t){let n=e*this.pace,r=this.fallen;return this.hovered+=n,(this.fallen>0||t&&this.hovered>=y3)&&(this.fallen+=n),this.hit?Math.min(this.fallen-x3,this.fallen-r)*S3:0}stand(e,t,n){let{start:r,down:i,out:a,matrix:o,target:s,steep:c}=this,l=e6[t],u=1-Math.exp(-this.hovered*.22);r.position.set(0,l.at[0]-u*.7,l.at[1]-u*1.6),s.set(0,...l.look),r.turn.setFromRotationMatrix(o.lookAt(r.position,s,i6));let d=Math.min(1,this.fallen/b3),f=d<.45?.5*(d/.45)**2.1:1-.5*((1-d)/.55)**2.35;if(f<.5){let e=f*2;i.v0.copy(r.position),i.v1.lerpVectors(r.position,w3,.35).setY(r.position.y+.8),i.v2.copy(w3).add(s.set(0,5.2,.5)),i.v3.copy(w3),i.getPoint(e,n.position),n.turn.slerpQuaternions(r.turn,c,r6(e,.05,.8)),n.fov=t6(l.fov,E3,r6(e,.2,1)),n.shift=0,n.lift=l.lift*(1-r6(e,0,.6));return}let p=f*2-1;a.v0.copy(w3),a.v1.copy(w3).add(s.set(0,-5.6,1.2)),a.v2.copy(e.position).multiply(s.set(.5,1,.62)),a.v3.copy(e.position),a.getPoint(p,n.position);let m=r6(p,.12,.96);n.turn.slerpQuaternions(c,e.turn,m),n.fov=t6(E3,e.fov,m),n.shift=e.shift*m,n.lift=e.lift*m}},s6=`
${Cm}
uniform float uDrop,uPx;
const float HITS=${x3.toFixed(3)},FROM=${21 .toFixed(1)};
void main(){
float t=max(uDrop-position.x*.075,0.),y=FROM*(1.-t*t/(HITS*HITS));
float away,thin=band(vec3(0.,max(y,0.),0.),vec3(0.,-1.,0.),mix(.032,.004,position.x),uPx,away);
float there=smoothstep(0.,.12,uDrop)*step(uDrop,HITS+.05);
vC=vec4(vec3(.62,.82,1.15)*2.6*(1.-position.x)*thin*there,1.6*there);
}
`;function c6(e){return Tm(1,new c(new Float32Array(1),1),s6,e)}var l6={water:13,fire:13,bolt:15},u6=[.35,.85],d6=12,f6=.3,p6=[255,92,60],m6=[222,236,255],h6=[255,243,219],g6=.42,_6=class{uniforms;spot=new s;pool=new s;constructor(e){this.uniforms=e}read(e,t,n,r,i){let{uN:a,uC:o,uAway:s,uBlaze:c,uBlazeTint:l,uFlash:u,uStrike:d,uTorch:f,uTorchAt:p}=this.uniforms,{spot:m,pool:h}=this,g=[],_=(e,t,a,o=0)=>{if(a<.02)return;let s=-m.applyMatrix4(n.matrixWorldInverse).z;if(s<n.near)return;let c=n.projectionMatrix.elements[5]*i/2/s;m.applyMatrix4(n.projectionMatrix),g.push({x:(m.x*.5+.5)*r,y:(.5-m.y*.5)*i,reach:o||e*c,color:t,power:Math.min(1,a)})},v=f.value;m.set(v.x,v.y,v.z).multiplyScalar(d6).add(p.value),_(0,h6,v.w,f6*i);let y=d.value;m.set(y.x,y.y,y.z);let b=Math.min(1,u.value);_(l6.bolt,m6,b);let x=c.value,{x:S,y:C,z:w}=l.value,T=[S,C,w].map(e=>Math.round(255*(.25+.75*Math.min(1,e))));m.set(x.x,x.y,x.z),_(l6.fire,T,x.w);let E=0;h.set(0,0,0);for(let t=0;t<e;t++){let e=a.value[t].y;E+=e,h.addScaledVector(o.value[t],e)}return E>0&&(m.copy(h.divideScalar(E)).setY(0),_(l6.water,p6,Math.min(1,E)*.9*(1-s.value))),{left:(1-.54*L.smoothstep(t,...u6))*(1-g6*b),lights:g}}},v6=56,y6=60,b6=`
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
`,x6=class{mesh;place=new Y(new Float32Array(168),3);on={value:0};owed=0;constructor(e,t){let n=Float32Array.from({length:v6},(e,t)=>t/v6);this.mesh=nm({position:this.place,aAge:new Y(n,1)},b6,{uPx:e.uPx,uT:e.uT,uOn:this.on,uTint:{value:t}}),this.mesh.renderOrder=3,this.mesh.visible=!1}step(e,t){let{mesh:n,place:r,on:i}=this;if(t&&i.value<.01)for(let e=0;e<v6;e++)t.toArray(r.array,e*3);if(i.value+=(+!!t-i.value)*(1-Math.exp(-e*6)),n.visible=i.value>.01,!n.visible)return void(i.value=0);if(t){this.owed+=e*y6;let n=Math.min(55,Math.floor(this.owed));this.owed-=Math.floor(this.owed),r.array.copyWithin(n*3,0,(v6-n)*3);for(let e=0;e<=n;e++)t.toArray(r.array,e*3);r.needsUpdate=!0}}},S6=4.4,C6=10,w6=.1,T6=.16,E6=.075,eb=2.6,tb=.75;function nb(e){let t=[],n=(r,i,a,o,s)=>{let c=[{x:r,z:i}];t.push({points:c,from:s,left:o});let l=a;for(let t=w6;t<o;t+=w6){if(l+=(e()-.5)*1.25+(a-l)*.35,r+=Math.cos(l)*w6,i+=Math.sin(l)*w6,c.push({x:r,z:i}),o-t<w6*3||e()>T6)continue;let u=e()<.5?-1:1;n(r,i,l+u*(.5+e()*.5),(o-t)*.62,s+t)}};for(let t=0;t<C6;t++)n(0,0,(t+e()*.7)/C6*Math.PI*2,S6*(.55+e()*.45),0);return t}function rb(e){let t=[],n=[],r=[];for(let{points:i,from:a,left:o}of e)i.forEach(({x:e,z:s},c)=>{let l=i[Math.max(0,c-1)],u=i[Math.min(i.length-1,c+1)],d=Math.hypot(u.x-l.x,u.z-l.z)||1,[f,p]=[-(u.z-l.z)/d,(u.x-l.x)/d],m=t.length/3,h=Math.max(0,o-c*w6)/S6;for(let r of[-1,1])t.push(e,s,a+c*w6),n.push(f,p,r,h);c<i.length-1&&r.push(m,m+1,m+2,m+1,m+3,m+2)});let i=new yt;return i.setAttribute(`position`,new P(t,3)),i.setAttribute(`aAcross`,new P(n,4)),i.setIndex(r),i}var ib=`
${z}
${_}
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
float front=${S6.toFixed(2)}*1.25*(1.-exp(-uSince/${.11.toFixed(2)}));
float there=smoothstep(front,front-.3,away)*step(length(p),${(I-.05).toFixed(2)});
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
`,ab=`
varying float vAcross;
varying vec3 vLight;
void main(){
float r=abs(vAcross),light=smoothstep(.5,.15,r)+.16*pow(1.-r,2.);
gl_FragColor=vec4(vLight*light,light*step(.02,vLight.b));
}
`,ob=`
${z}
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
`,sb=`
${z}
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
`,cb=class{uniforms;random;current;steam;fire=ef();since={value:0};sinceBubble=0;constructor(e,t,n,r=rr(83)){this.uniforms=e,this.random=r;let i={...e,uSince:this.since,tWater:t};this.current=new X(rb(nb(r)),new R({...f,uniforms:i,vertexShader:ib,fragmentShader:ab,side:2}));let a=new be;a.setAttribute(`position`,new P([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),a.setIndex([0,1,2,1,3,2]);let o=Float32Array.from({length:n},(e,t)=>t);a.setAttribute(`aOwn`,new c(o,1)),a.instanceCount=n,this.steam=new X(a,new R({...f,uniforms:i,vertexShader:ob,fragmentShader:sb}));for(let e of[this.current,this.steam])e.frustumCulled=!1,e.visible=!1,e.renderOrder=3;this.fire.tint.set(.34,.62,1)}step(e,t,n,r){this.current.visible=t<7*.7,this.steam.visible=t<7;let{fire:i}=this;if(i.power=t<7?Math.exp(-t/.9)*Math.min(1,t/.1):0,n&&(i.power*=.3),!this.steam.visible)return;this.since.value=t;let{x:a,z:o}=this.uniforms.uStrike.value;if(i.at.set(a,.35,o),this.sinceBubble+=e,t>eb||this.sinceBubble<E6)return;this.sinceBubble=0;let s=this.random()*Math.PI*2,c=Math.sqrt(this.random())*tb;r(a+Math.cos(s)*c,o+Math.sin(s)*c)}},lb=new s(1,.3,.06),ub=new s(1,.5,.19),db=class{uniforms;still;fire=ef();store=-1;constructor(e,t){this.uniforms=e,this.still=t}clear(){this.store=-1,this.fire.power=0,this.uniforms.uSear.value.set(-1,0)}step(e,{def:t,nodes:n},r=!1){let{fire:i,uniforms:a}=this,o=a.uSear.value,s=t.nodes.reduce((e,r,i)=>n[r.id].strain>(n[t.nodes[e]?.id??``]?.strain??0)?i:e,-1);if(s>=0&&(this.store=s),this.store<0)return;let{strain:c,down:l}=n[t.nodes[this.store].id],u=Math.min(1,c/Cr),d=u>o.y?9:l>0?1.6:3;o.set(this.store,this.still||r?u:o.y+(u-o.y)*(1-Math.exp(-e*d))),i.at.copy(a.uC.value[this.store]),i.at.y*=1-a.uN.value[this.store].y*.9,i.tint.copy(lb).lerp(ub,o.y*o.y),i.power=o.y*Math.sqrt(o.y)*.95,u===0&&o.y<.004&&this.clear()}},fb={right:.95,below:.8,ahead:.3},pb=.55,mb=.45,hb=.8,gb=9,_b=.006,vb=[.07,.16],yb=12.2,bb=12;function xb(e,t){let n=t.x*t.x+t.z*t.z,r=e.x*t.x+e.z*t.z,i=e.x*e.x+e.z*e.z-yb*yb,a=r*r-n*i,o=n>1e-6&&a>=0?(Math.sqrt(a)-r)/n:1/0,s=t.y<0?-e.y/t.y:t.y>0?(bb-e.y)/t.y:1/0;return Math.min(Math.min(o>0?o:1/0,s>0?s:1/0),40)}var Sb=e=>({x:.62*Math.sin(e*.43)+.14*Math.sin(e*1.1),y:.22+.36*Math.sin(e*.29+.8)}),Cb=class{uniforms;calm;power=0;on=0;at=new gr;ray=new s;hand=new s;constructor(e,t){this.uniforms=e,this.calm=t}step(e,t,n,r){let{uTorch:i,uTorchAt:a,uT:o}=this.uniforms,s=L.smoothstep(t,mb,hb);if(s===0&&this.power<.004){this.power=this.on=i.value.w=0;return}let c=this.calm?0:o.value,l=n??Sb(c),u=this.on===0||this.calm?1:1-Math.exp(-e*(n?gb:2));this.at.x+=(l.x-this.at.x)*u,this.at.y+=(l.y-this.at.y)*u,this.on+=e,this.power+=(s-this.power)*(this.calm?1:1-Math.exp(-e*10));let d=!this.calm&&this.on>vb[0]&&this.on<vb[1],{ray:f,hand:p}=this,m=r.position,[h,g]=[this.at.x+(this.calm?0:_b*Math.sin(c*5.1)*Math.sin(c*2.3)),this.at.y+(this.calm?0:_b*Math.sin(c*4.3+1)*Math.sin(c*1.9))];f.set(h,g,.5).unproject(r).sub(m).normalize();let _=xb(m,f),v=r.aspect<1?pb:1;p.set(fb.right*v,-fb.below*v,-fb.ahead).applyQuaternion(r.quaternion).add(m),a.value.copy(p),f.multiplyScalar(_).add(m).sub(p).normalize(),i.value.set(f.x,f.y,f.z,d?0:this.power)}},wb=.25,Tb=.17,Eb=5.5,e8=7.5,t8=11,n8=.3,r8=2.3,i8=22;function a8(e){return e<0||e>=r8?0:i8*(1-Math.max(0,e-n8)/1.9999999999999998)**2.6}var o8=.9,s8=1.7,c8=2.9,l8={x:0,y:3.2,z:0};function u8(e){return e<0||e>=c8?0:e>s8?i8*(1-(e-s8)/1.2)**2:i8*Math.min(1,e/o8)**1.8}var d8=class{uniforms;calm;held=!1;open=0;missed=1/0;printing=1/0;at=new gr;ray=new s;constructor(e,t){this.uniforms=e,this.calm=t}get shut(){return this.open===0&&this.uniforms.uPlan.value.w===0}print(){return this.calm?Promise.resolve():(this.printing=0,new Promise(e=>setTimeout(e,1020)))}step(e,t,n,r=1/0){let{uPlan:i,uStrike:a}=this.uniforms,o=Number(this.held);this.printing+=e;let s=u8(this.printing);if(s>0&&o===0&&this.open===0){i.value.set(l8.x,l8.y,l8.z,s);return}if(o===0&&this.open===0){let{x:e,y:t,z:n}=a.value;this.missed=r<this.missed||this.missed===1/0?1/0:r;let o=!this.calm&&this.missed===1/0;i.value.set(e,t,n,o?a8(r):0);return}this.missed=r;let c=this.open===0||this.calm?1:1-Math.exp(-e*t8);this.held&&this.at.lerp(t,c);let l=this.calm?1/0:this.held?Eb:e8;this.open+=(o-this.open)*(1-Math.exp(-e*l)),o===0&&this.open<.01&&(this.open=0);let{ray:u,at:d}=this,f=n.position;u.set(d.x,d.y,.5).unproject(n).sub(f).normalize();let p=xb(f,u);u.multiplyScalar(p).add(f),i.value.set(u.x,u.y,u.z,this.open*p*(n.aspect<1?Tb:wb))}},f8=3,p8=class{uniforms;floor;group=new pe;buildings=[];outside;up=!1;constructor(e,t){this.uniforms=e,this.floor=t}get place(){return this.up?`surface`:this.building}get building(){return this.buildings.at(-1)?.name}has(e){return e===`surface`?!!this.outside:this.buildings.some(t=>t.name===e)}raise(e,t){this.outside=new lr(this.uniforms,e,t,1);let{group:n}=this.outside;return n.visible=!1,this.group.add(n),n}add(e,t){let n=v3(this.uniforms,t,e);return n.visible=!1,this.group.add(n),this.buildings.splice(Math.max(0,this.buildings.length-1),0,{name:e,assets:t,room:n}),n}enter(e){return e===`surface`?this.outside?(this.up=!0,this.uniforms.uSharp.value.fromArray(ft(e).sharp),!0):!1:(this.up=!1,this.put(e))}under(e){e!==this.building&&this.put(e)&&this.uniforms.uSharp.value.fromArray(ft(`surface`).sharp)}put(e){let t=this.buildings.findIndex(t=>t.name===e);if(t<0)return!1;let[n]=this.buildings.splice(t,1);this.buildings.push(n);for(let{room:e}of this.buildings)e.visible=e===n.room;_3(n.room,this.open),this.floor.wear(n.assets),this.uniforms.uLightScale.value.copy(n.assets.lightScale);let{lamps:r,ripples:i,sharp:a}=ft(e);return this.uniforms.uLampTint.value.fromArray(r),this.uniforms.uRippled.value=i,this.uniforms.uSharp.value.fromArray(a),!0}seenFrom(e){let t=this.buildings.at(-1);t&&(g3(t.room,e),this.show(e.y>12.2&&t.name!==`shaft`))}show(e){if(this.outside&&this.outside.group.visible!==e){this.outside.group.visible=e;for(let{room:t}of this.buildings)_3(t,e)}}get open(){return this.outside?.group.visible??!1}indoors(e){let{open:t}=this;this.show(!1),e(),this.show(t)}async revive(){let e=this.buildings.map(({assets:e})=>e);this.outside&&e.push(this.outside.assets),await Promise.all(e.map(e=>e.revive()))}tidy(e){for(;this.buildings.length>f8;){let t=this.buildings.findIndex(({name:t})=>t!==this.building&&!e.has(t));if(t<0)return;this.forget(...this.buildings.splice(t,1))}}forget({assets:e,room:t}){this.group.remove(t),t.traverse(e=>{let{geometry:t,material:n}=e;t?.dispose(),n?.dispose()}),e.dispose()}},m8=3.4,h8=2.5,g8=new s(.45,.75,1),_8=new s(1,.62,.22),v8=new s(1.6,.98,.5).multiplyScalar(2.2),y8=[1.8,8],b8=new s(.1,.19,.42),x8=1.2,S8=6,C8=.01,w8=600,T8=1.1,E8=20,ex=2.4,tx=.22,nx={wide:1.14,tall:.86,side:.9},rx=6,ix={x:0,y:0,wide:0,tall:0,dx:0,dy:0},ax=3.6,ox=5,sx=18,cx=4,lx=7e-4,ux=(e,t,n)=>{let r=L.clamp((e-t)/(n-t),0,1);return r*r*(3-2*r)},dx=[[.3,.25,.68],[-.35,.1,.8],[.1,-.3,.95],[-.15,.35,1.2]],fx=2,px=.3,mx=.08,hx=.12,gx=new Set([`service`,`store`,`queue`]),_x=4.5,$=(e,t)=>1-Math.exp(-e*t),vx=()=>new Promise(e=>setTimeout(e));function yx(e){let t=e.getExtension(`WEBGL_debug_renderer_info`);return String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)??``)}var bx=[`hall`,`hall`],xx=8.4,Sx=1.4,Cx=1.7,wx=1.5,Tx=.6,Ex=.3,e5=45,t5=.8;async function n5(e,t){let{width:n,height:r}=t,i=new Uint8ClampedArray(n*r*4);try{await e.readRenderTargetPixelsAsync(t,0,0,n,r,i)}finally{t.dispose()}return createImageBitmap(new ImageData(i,n,r),{imageOrientation:`flipY`})}var r5=class{options;renderer;scene=new sr;camera=new wn(46,1,.4,90);uniforms=F();air=new il;floor;surroundings;architecture;post;governor;lamps;shock;projectors;shade;rain;storm;scar;sear;charge;knot;other;whirl;heart;pulse;swell=1;crowd;gates;blaze;torch;shines;night=0;outgrown=!1;blueprint;spark;answer;quality;world;view;focus=new Set;traced;near=new Set;riding;inside;pouring;mending;squeezing;comparing=!1;mends=Tt(8,()=>new p0);sinceRipple=0;recalled;story;arrival;tempo=1;still;moment=new s;returning={seconds:0,side:1};press=0;sinceDrop=0;sinceDrip=0;supply=1;sinceLeft=0;width=1;height=1;layout=`wide`;hidden=0;rig;trip;fall;falling;passage;prepared=new Set;nearby=[];wish;blink;leftFrom;stands={start:new lv,end:new lv,now:new lv};orbit;target=new s;before=new s;cut={shift:0,lift:0};mouse={x:0,y:0,sx:0,sy:0};pointer=new gr;pointing=!1;raycaster=new G;plane=new st(new s(0,0,1),0);ground=new st(new s(0,1,0),0);scratch=new s;labels=[];names=[];packet=new s;reply=new s;gaze=new s;iris;cutter=new Ch(e=>this.relay.deliver(e));lit=[];held;relay=new bh(e=>this.cutter.order({name:e,count:this.quality.particles}),(e,t)=>{this.architecture.place(e,t),this.statue=t.info.size});statue;last=0;frames=0;pace=new vg;attention=new yg;sky=Cn(0);travel=0;intro=0;drawn=0;dressed=!1;roofLit;warm=!1;mirrored=!1;overruns=new Map;effort=.35;request=0;lost=!1;ready=!1;wanted=!0;constructor(e){this.options=e;let{canvas:t,coarsePointer:n,reducedMotion:r}=e;this.world=e.world,this.view=e.view,this.orbit=new dg(r),this.renderer=new bc({canvas:t,antialias:!1,powerPreference:`high-performance`}),this.renderer.setClearColor(131844,1);let i=yx(this.renderer.getContext()),a=__(i,n),o=o1(i);this.quality=x_(a,o),this.governor=new r1(o,e=>{this.quality=x_(a,e),s1(i,e),this.resize()}),this.lamps=new rn(this.uniforms.uLamps.value,r),this.floor=new sh(this.uniforms,e.assets),this.surroundings=new p8(this.uniforms,this.floor),this.surroundings.add(e.place,e.assets),this.surroundings.enter(e.place),this.prepared.add(e.place),this.wish={place:e.place,seconds:0},this.passage=new _y(this.uniforms,e.assets.textures.tConcrete),this.architecture=new im(this.uniforms,this.air,this.quality,n?.03:.0215,this.floor.water.surface),this.shock=new re(this.uniforms),this.projectors=new d2(this.uniforms),this.shade=new _d(this.uniforms),this.rain=new a4(this.uniforms,this.quality.rain),this.storm=new _e(this.uniforms);let s=n?9:18;this.sear=new db(this.uniforms,r),this.charge=new xm(this.uniforms),this.iris=new iu(this.uniforms),this.scar=new cb(this.uniforms,this.floor.water.surface,s),this.whirl=new Cf(this.uniforms),this.heart=new fp(this.uniforms),this.pulse=new S2(this.uniforms,this.heart),this.knot=new C1(this.uniforms,Math.round(this.quality.packets*.6),r),this.other=new C0(this.uniforms,Math.round(this.quality.packets*.4),r),this.crowd=new eh(this.uniforms,Math.round(this.quality.dust*.24)),this.gates=new vh(this.uniforms,Math.round(this.quality.dust*.3),r),this.blaze=new uf(this.uniforms,r),this.torch=new Cb(this.uniforms,r),this.shines=new _6(this.uniforms),this.blueprint=new d8(this.uniforms,r),this.spark=new x6(this.uniforms,g8),this.answer=new x6(this.uniforms,_8),this.post=new m_(this.uniforms,this.quality,this.renderer.extensions.has(`EXT_color_buffer_float`)),this.scene.add(this.surroundings.group,this.passage.group,this.floor.mesh,this.architecture.group,this.projectors.mesh,this.rain.mesh,this.storm.mesh,this.charge.mesh,this.scar.current,this.scar.steam,this.knot.mesh,this.knot.ring,this.other.knot.mesh,this.crowd.mesh,this.gates.iris,this.gates.sparks,this.spark.mesh,this.answer.mesh),e.roof&&(this.surroundings.raise(e.roof,e.assets.textures.tConcrete),this.prepared.add(`surface`),a!==`low`&&o<b_&&(this.surroundings.enter(`surface`),this.fall=new o6,this.falling=c6(this.uniforms),this.falling.visible=!0,this.scene.add(this.falling)));let c=[this.surroundings.group,this.passage.group,this.floor.mesh];for(let e of this.scene.children)c.includes(e)||e.traverse(e=>e.layers.set(2));this.uniforms.uWell.value=Number(this.below),this.resize(),this.rig=new tn(gt(this.view,this)),new ResizeObserver(()=>{this.request?this.outgrown=!0:this.resize()}).observe(t),addEventListener(`pointermove`,e=>this.point(e),{passive:!0});for(let e of[`pointermove`,`pointerdown`,`keydown`,`scroll`,`focus`])addEventListener(e,()=>this.attention.notice(performance.now()),{passive:!0});addEventListener(`pointerup`,e=>e.pointerType===`touch`&&this.rest());for(let e of[`pointerdown`,`keydown`,`wheel`])addEventListener(e,()=>{this.fall?.hurry(),this.leftFrom&&this.trip?.hurry()},{passive:!0});addEventListener(`pointercancel`,()=>this.rest()),document.documentElement.addEventListener(`pointerleave`,()=>this.rest()),t.addEventListener(`webglcontextlost`,()=>{this.lost=!0,this.halt(),e.onLabels(this.labels,!1)}),t.addEventListener(`webglcontextrestored`,async()=>{await this.surroundings.revive(),this.lost=!1,this.resize(),this.wanted&&this.resume()});let l=e.roof&&this.lightRoof(e.roof);this.roofLit=(this.fall&&l)??Promise.resolve(),this.build(),this.dress()}get waiting(){return this.warm&&this.dressed?!1:this.options.reducedMotion||this.intro>=t5}async dress(){await this.roofLit,await this.options.assets.dress(e=>(this.renderer.initTexture(e),vx())),this.dressed=!0,this.open()}async lightRoof(e){let t=new Promise(e=>setTimeout(e,x8*1e3,!0)),n=e.dress(e=>(this.renderer.initTexture(e),vx()));await Promise.race([n,t])&&this.fall&&this.land()}land(){this.fall=void 0,this.uniforms.uDrop.value=this.uniforms.uVeil.value=0,this.falling&&(this.falling.visible=!1),this.moveTo(this.surroundings.building)}furnish(e){let{uFiled:t,uCrowd:n,uRan:r,uAlive:i}=this.uniforms,{nodes:a,waiting:o}=this.world,s=this.surroundings.building,c=L.clamp((this.options.load()-1)/7,0,1);n.value+=(c-n.value)*$(e,.9);let l=o*10*(s===`station`?8:1),u=s===`dispatch`?xy(n.value):l;t.value+=(u-t.value)*$(e,3.5);let{runsOn:d,hurry:f=0}=ft(s),p=d.some(e=>(a[e]?.down??0)>0);i.value+=(Number(!p)-i.value)*$(e,2.2),this.options.reducedMotion||(r.value+=e*i.value*(1+f*n.value))}get shared(){return this.options.assets.shared}has(e){return this.surroundings.has(e)}async prepare(e,t){if(this.has(e))return t.dispose();let n=e===`surface`?this.surroundings.raise(t,this.options.assets.textures.tConcrete):this.surroundings.add(e,t);this.tidy(e);let r=()=>!n.parent;if(await t.whole,await t.dress(e=>(r()||this.renderer.initTexture(e),vx())),r())return;let i=this.camera.clone();i.layers.enableAll(),this.renderer.setRenderTarget(this.post.main);let a=[...n.children,...this.passage.group.children];await Promise.all(a.map(e=>this.renderer.compileAsync(e,i,this.scene)));for(let e of a)r()||await this.prime(e,i);r()||this.prepared.add(e)}tidy(e){let{view:t,trip:n,blink:r}=this,i=new Set([`hall`,...this.nearby,...t.places??[]]);for(let t of[n?.from,n?.to,r?.to,e])t&&i.add(t);this.surroundings.tidy(i);for(let e of this.prepared)this.surroundings.has(e)||this.prepared.delete(e)}get below(){return this.here===`shaft`}get aloft(){return this.here===`surface`}get roof(){return this.aloft||this.trip instanceof ly}moveTo(e){this.here!==e&&(this.mirrored=!1,(e===`shaft`||e===`surface`)&&this.leave(),e===`surface`&&this.below&&this.surroundings.under(`hall`),this.surroundings.enter(e),this.uniforms.uWell.value=Number(this.below),this.warm&&this.showSystem(),this.tidy())}showSystem(){this.camera.layers.enableAll(),this.below&&this.camera.layers.disable(2)}get here(){return this.surroundings.place}open(){this.options.reducedMotion&&!this.waiting&&(this.intro=this.drawn=9)}async build(){let{renderer:e,scene:t,camera:n,post:r,floor:i}=this;this.warm=!1,n.layers.set(1),await vx();let a=[];t.traverse(e=>`material`in e&&a.push(e));let o=a.filter(e=>e.layers.test(n.layers));e.setRenderTarget(r.main);let s=o.map(r=>e.compileAsync(r,n,t));s.push(r.compile(e),this.roofLit),await vx(),e.setRenderTarget(r.main);let[c,l]=[!0,!1].map(e=>a.filter(t=>t.visible===e)),u=c.map(r=>e.compileAsync(r,n,t));u.push(i.water.compile(e));let d=l.map(r=>e.compileAsync(r,n,t));await vx(),this.architecture.empty&&this.architecture.show(this.world.def,this.layout,!1),await Promise.all(s);for(let t of r.passes(e))t(),await vx();this.ready=!0,this.wanted&&this.resume();for(let e of this.options.ahead)await vx(),this.architecture.prepare(e,this.layout);await Promise.all(u);let f=n.clone();f.layers.enableAll();let{late:p,whole:m}=this.options.assets,h=e=>Number(p.has(e.geometry));c.sort((e,t)=>h(e)-h(t));for(let e of c)h(e)&&await m,await this.prime(e,f);this.showSystem(),this.warm=!0,this.open(),await Promise.all(d);for(let e of l)await this.prime(e,f)}async prime(e,t){let{renderer:n,post:r,floor:i}=this,a=t=>{let{visible:n}=e;return e.visible=!0,t(),e.visible=n,this.mirrored=!1,vx()};await a(()=>{n.setRenderTarget(r.main),n.render(e,t)}),await a(()=>i.prime(n,e,t))}show(e){let t=e.def!==this.world.def&&!this.options.reducedMotion;if(this.world=e,!this.architecture.empty){for(let e of this.mends)e.level=0;this.trace(void 0),this.leave(),this.knot.clear(),this.other.clear(),this.whirl.clear(),this.heart.clear(),this.pulse.clear(),this.sear.clear(),this.charge.clear(),t&&(this.gates.clear(),this.names.length=this.labels.length=0),this.overruns.clear(),this.architecture.show(e.def,this.layout,t),t&&(this.uniforms.uMix.value=this.uniforms.uPulse.value=0)}}focusOn(e){this.focus=new Set(e)}trace(e){e!==this.traced&&(this.traced=e,this.near=e?rt(this.world.def,e):new Set)}ride(e){this.comparing=!1,this.riding=new ov(this.world,e)}enter(e){let t=this.world.def.nodes.find(t=>t.id===e);return!t||!gx.has(t.kind)||this.empty(e)?!1:(this.riding=void 0,this.comparing=!1,this.inside=e,!0)}empty(e){let{down:t,bypassed:n}=this.world.nodes[e];return t>0||n}mend(e){return vr(this.world.nodes[e])?(this.leave(),this.mending=e,!0):!1}squeeze(e){return xr(this.world.nodes[e])?(this.leave(),this.squeezing=this.knot.held=e,!0):!1}leave(){this.riding=this.inside=this.pouring=this.recalled=this.story=void 0,this.mending=this.squeezing=this.knot.held=void 0,this.arrival=this.still=void 0,this.comparing=!1,this.tempo=1}mirror(e){this.other.show(e),e||(this.comparing=!1)}compare(){this.leave(),this.trace(void 0),this.comparing=!0}get shore(){let e=this.scratch.set(0,0,this.comparing?0:m8).project(this.camera);return{x:(e.x*.5+.5)*this.width,y:(.5-e.y*.5)*this.height}}stopTime(){if(this.below||this.aloft)return!1;let{story:e,riding:t,inside:n,pouring:r,mending:i,squeezing:a,comparing:o}=this;if(e)this.still=(e.incident.lastFall(e.at)??e.incident.falls[0]).id;else if(t||n||r||i||a||o)return!1;else this.still=this.midair;return this.still!==void 0}goOn(){this.still=void 0}get midair(){if(this.options.reducedMotion)return;let{def:e,nodes:t}=this.world,{uN:n,uRise:r}=this.uniforms;return(e.nodes.find(({id:e},r)=>{let{y:i}=n.value[r];return t[e].down>0&&Number.isFinite(t[e].down)&&i>.01&&i<.998})??e.nodes.find((e,t)=>r.value[t]<1))?.id}get standing(){return!this.waiting&&!this.lost&&this.intro>=4.6}develop(){return this.blueprint.print()}print(e,t,n){if(!this.standing)return;let{renderer:r,camera:i,uniforms:a,post:o}=this,{width:s,height:c}=this,l=[s,c,this.ratioFor(s,c)],{hidden:u}=this,{uPlan:d,uOther:f}=a,p=d.value.clone(),m=f.value.y;f.value.y=0,this.fit(e,t,n),this.hidden=0,a.uIris.value.y=a.uVeil.value=a.uRush.value.z=0,o.drops.uniforms.uWet.value=0,d.value.set(0,3.2,0,60);let h=et(this.world.def.slug,this),{turn:g,height:_}=this.orbit;this.stand(h,L.degToRad(h.turn+g),Math.max(.6,h.height+_)),r.setRenderTarget(o.main),r.render(this.scene,i);let{width:v,height:y}=o.main,b=new ye(v,y,{depthBuffer:!1}),x=i.position.distanceTo(this.target);o.render(r,i,x,!1,void 0,b);let S=n5(r,b),C=this.world.def.nodes.map((e,t)=>({...this.nameUnder(t),dx:0,dy:0}));return c0(C,this.outlines(),e),d.value.copy(p),f.value.y=m,this.fit(...l),this.hidden=u,this.moveCamera(1e-4),{picture:S,names:C.map(({x:e,y:t,dx:n,dy:r})=>({x:e+n,y:t+r}))}}draft(e){return this.standing?(this.point(e),this.blueprint.held=!0):!1}get drafting(){return this.blueprint.held}finish(){this.blueprint.held=!1}arrive(e){!this.options.reducedMotion&&this.world.nodes[e]&&(this.arrival={id:e,seconds:0},this.rig.jump(this.goal()))}get subject(){let{arrival:e}=this;return e&&Sl(e.id,e.seconds,e.next)}recall(e){this.leave(),this.trace(void 0),this.recalled=e.falls[0].id,this.story={incident:e,at:e.seconds,held:!1},this.returning={seconds:0,side:this.rig.pose.turn+this.orbit.turn>2?-1:1},this.uniforms.uPulse.value=0}follows({at:e,tempo:t,held:n}){this.story&&(Object.assign(this.story,{at:e,held:n}),this.options.reducedMotion||(this.tempo=t))}pour(e){this.leave(),this.pouring=e}nodeAt(e,t){let{uForm:n,uMix:r,uAway:i}=this.uniforms;if(this.trip||this.below||this.aloft||n.value<.85||r.value<.85||i.value>.1)return;let a=this.outlines().map(e=>({...e,halfWidth:e.halfWidth*1.3,halfHeight:e.halfHeight*1.3}));return fn(a,e,t)}knotAt(e,t){let n=this.knot.reachable;if(n===void 0||this.trip||this.below||this.aloft||this.uniforms.uAway.value>.1)return;let{place:r}=this.knot,i=this.scratch.set(r.x,r.y,r.z),a=this.height/(2*Math.tan(L.degToRad(this.camera.fov/2))),o=Math.max(26,r.w*a/i.distanceTo(this.camera.position));i.project(this.camera);let s={id:``,x:(i.x*.5+.5)*this.width,y:(.5-i.y*.5)*this.height,halfWidth:o,halfHeight:o};return fn([s,...this.outlines()],e,t)===``?this.world.def.nodes[n].id:void 0}outlines(){let e=this.height/(2*Math.tan(L.degToRad(this.camera.fov/2))),t=er(this.layout);return this.world.def.nodes.map((n,r)=>{let i=this.scratch.copy(this.uniforms.uC.value[r]),a=e*t/i.distanceTo(this.camera.position);i.project(this.camera);let o=n.kind===`queue`,s=(o?.32:.52)*a,c=s*vu(this.uniforms.uN.value[r].w);return{id:n.id,x:(i.x*.5+.5)*this.width,y:(.5-i.y*.5)*this.height-(c-s),halfWidth:(o?.65:.52)*a,halfHeight:c}})}stage(e){this.relay.want(e)}light(e){this.lit=e}turn(e){this.held=e}get knob(){return this.uniforms.uKnob.value.getComponent(Math.round(this.relay.swap))}aim(e){this.view=e}drop(e){let t=this.world.def.nodes.find(t=>t.id===e);if(!t)return;let n=ln(t,this.layout),i=this.world.nodes[e].down>1&&this.storm.strike(n);i&&t.kind===`store`&&this.lamps.cut();let{x:a,z:o}=n,s=this.uniforms.uT.value,{water:c}=this.floor;if(c.drop(a,o,s+r,1.6),c.drop(a+.4,o+.3,s+r*2,.8),this.options.reducedMotion)return;let{uN:l,uC:u}=this.uniforms,d=this.world.def.nodes.flatMap((t,n)=>t.id!==e&&l.value[n].y>.8?n:[]);this.shock.fall(a,o,d,i?1.2:1),d.forEach(e=>{let t=u.value[e],n=s+ae(Math.hypot(t.x-a,t.z-o));for(let[e,r,i]of dx)c.drop(t.x+e*1.6,t.z+r*1.6,n+i*.9,.22)})}recallShock(){if(!this.story||this.options.reducedMotion)return;let{incident:e,at:t}=this.story;this.shock.recall(e.falls.filter(e=>e.at<=t).map(n=>{let{nodes:r}=this.world.def,{x:i,z:a}=ln(r.find(e=>e.id===n.id),this.layout),o=r.flatMap(({id:t},r)=>{let i=t===n.id?void 0:e.fateOf(t,n.at);return i&&i.back<0&&i.lay>.5?r:[]});return{x:i,z:a,since:t-n.at,lying:o}}))}holdStorm(){if(!this.story?.held)return;let{incident:e,at:t}=this.story,n=e.lastFall(t),r=n&&this.world.def.nodes.find(e=>e.id===n.id),i=n?t-n.at:1/0,a=this.storm.hold(r&&ln(r,this.layout),i);this.lamps.cut(a&&r?.kind===`store`?i:1/0)}surface(e){this.uniforms.uRise.value[e]=0;let{x:t,z:n}=this.uniforms.uC.value[e],r=this.uniforms.uT.value,{water:i}=this.floor;i.drop(t,n,r+y0*.3,1.1);for(let[e,a,o]of dx)i.drop(t+e,n+a,r+y0*o,.4)}pause(){this.wanted=!1,this.halt()}halt(){cancelAnimationFrame(this.request),this.request=0}resume(){if(this.wanted=!0,this.request||this.lost||!this.ready)return;this.last=performance.now(),this.attention.notice(this.last);let e=t=>{this.request=requestAnimationFrame(e);let n=this.attention.on(t,document.hasFocus());this.pace.due(t,this.moving,n)&&(n&&this.warm&&this.governor.frame(t-this.last),this.outgrown&&this.resize(),this.frame((t-this.last)/1e3),this.last=t)};this.request=requestAnimationFrame(e)}frame(e){let t=L.clamp(e,.001,.05),{uniforms:n,renderer:r,camera:i}=this;this.frames++;let a=Math.min(e,.6);if(this.drawn+=a,this.fall?this.fallOn(a,this.fall):this.waiting||(this.intro+=a),this.options.onFrame(t),!this.story){let e=+!this.still;this.tempo+=(e-this.tempo)*$(t,this.still?sx:cx),Math.abs(e-this.tempo)<.004&&(this.tempo=e)}n.uStill.value=1-Math.min(1,Math.abs(this.tempo));let o=L.clamp(t*Math.abs(this.tempo),1e-4,.05),s=this.options.reducedMotion?t*.15:t*this.tempo;n.uT.value=Math.max(0,n.uT.value+s),this.holdStorm(),this.story?this.recallShock():this.shock.step(o);let{since:c,faint:l}=this.storm;this.storm.step(o),this.scar.step(o,c,l,(e,t)=>this.floor.water.drop(e,t,n.uT.value,.22)),this.powerOn(t),this.lookUp(),this.follow(o),this.options.reducedMotion||this.beat(o),this.readWorld(o),this.knot.step(o,this.world),this.other.step(o,this.world,this.layout);let{uOther:u}=n;u.value.x=this.other.level,u.value.z=this.other.alarm,u.value.y+=(Number(this.comparing)-u.value.y)*(this.options.reducedMotion?1:$(o,2.2)),this.sear.step(o,this.world,this.story!==void 0),this.charge.step(o,this.world,this.layout,this.storm.since,this.finger()),!this.options.reducedMotion&&this.whirl.step(o,this.world,this.story)&&this.floor.water.drop(0,0,n.uT.value,1.6),this.gather(o),this.gates.step(o,this.world,this.layout,(e,t)=>this.floor.water.drop(e,t,n.uT.value,.4)),this.blaze.step(o,[this.gates.fire,this.knot.fire,this.sear.fire,this.scar.fire,this.whirl.fire,this.heart.fire,this.charge.fire],this.world,this.layout),this.below&&this.calm(t),this.options.reducedMotion||this.air.step(o);let d=lt(this.view),{uAway:f,uShown:p,uTower:m}=n,h=this.options.reducedMotion?1:$(o,2.6);f.value+=(d-f.value)*h;let g=this.relay.shown?mt(this.view,`lab`):0;p.value+=(g-p.value)*h,this.relay.step(o,this.options.reducedMotion||p.value*f.value<.02),n.uSwap.value=this.relay.swap,this.architecture.turn(this.options.reducedMotion?o*.15:o,this.held);let _=this.relay.shown?.info.parts??[];n.uParts.value.forEach((e,t,n)=>{n[t]=e+((this.lit.length?this.lit.includes(_[t])?1.3:0:1)-e)*(1-Math.exp(-o*5))}),m.value+=(mt(this.view,`about`)-m.value)*h;let v=this.trip instanceof Tv?xn(this.trip.door):cn(this.view);J(n.uDoors.value,v,this.options.reducedMotion?9:o),this.furnish(o),n.uNear.value=Number(this.layout===`wide`&&this.quality.softFocus&&!this.trip),this.moveCamera(t),this.goPlaces(t),this.focusLens(t),this.wetLens(t);let{def:y,nodes:b}=this.world,x=(y.nodes.every(e=>b[e.id].down>0)?1:this.lamps.darkness)*ux(this.intro,3,4.6),S=this.below?0:this.whirl.level,C=this.aloft?0:this.pointing?1:1-.8*S;this.night=x*(1-.8*S),this.torch.step(t,x*C,this.pointing?this.pointer:void 0,i),this.projectors.step(o,y.nodes.length,this.layout);let w=this.traced??this.mending??this.squeezing??this.still,T=this.blueprint.held||this.lamps.darkness>.5;if(this.shade.step(t,this.projectors.aims,w||T?void 0:this.finger()),this.blueprint.step(t,this.pointer,i,this.storm.since),!this.options.reducedMotion){let{uRain:e,uSoaked:t}=n,i=this.intro<4.6,a=this.intro>2.6&&!this.below?T2(this.options.load()):0;e.value+=(a-e.value)*$(o,i?2.5:1/w2),t.value=this.quality.rain?n4(t.value,e.value,o):0,this.rain.fall(e.value,t.value),this.floor.water.rain=e.value,this.warm&&this.floor.water.step(r,n.uT.value,o),n.uStir.value=this.floor.water.unrest}this.draw(),this.placeLabels(t)}draw(){let{renderer:e,camera:t,quality:n}=this,{uOther:r}=this.uniforms,i=this.aloft&&!this.fall?S8:n.reflectionEvery;if(this.warm&&(!this.mirrored||this.frames%i===0)){this.mirrored=!0;let{other:n,knot:i}=this;this.floor.close=r.value.y>.02;let a=[this.architecture.dust,this.rain.mesh];n.shows&&a.push(i.mesh,i.ring);let{uSoaked:o}=this.uniforms,s=o.value;o.value=0,this.surroundings.indoors(()=>n.draw(()=>this.floor.reflect(e,this.scene,t,a))),o.value=s}e.setRenderTarget(this.post.main),e.render(this.scene,t);let a=this.below&&!this.trip?xx:t.position.distanceTo(this.target);this.post.render(e,t,a,n.softFocus,this.iris)}get moving(){return this.intro<5||this.uniforms.uMix.value<1||this.uniforms.uFlash.value>.03||this.riding!==void 0||this.inside!==void 0||this.mending!==void 0||this.squeezing!==void 0||this.recalled!==void 0||this.arrival!==void 0||this.still!==void 0||this.press>0||this.heart.beating||!this.blueprint.shut||this.travel>C8}calm(e){let{uFlash:t,uBlaze:n,uWhirl:r,uHolo:i,uDeep:a,uRain:o,uSoaked:s,uMains:c,uAt:l,uT:u}=this.uniforms;t.value=n.value.w=r.value=i.value=a.value=0,o.value=s.value=0;let{def:d,nodes:f}=this.world,p=d.nodes.every(e=>f[e.id].down>0);if(this.supply=p?0:Math.min(1,this.supply+e/wx),c.value=14*this.supply,l.value+=(this.camera.position.y-l.value)*(this.trip?1:$(e,4)),(this.sinceDrip+=e)<Cx)return;this.sinceDrip=0;let m=u.value*2.4,h=1+3*Math.abs(Math.sin(u.value*1.3));this.floor.water.drop(Math.sin(m)*h,Math.cos(m)*h,u.value,.35)}powerOn(e){let{uniforms:t,intro:n}=this;t.uLines.value=ux(Math.max(n,this.drawn),0,2.4)*52,t.uWave.value=n>4.4?60:ux(n,.8,4.4)*50;let r=.35+.65*ux(n,1.4,4);this.frames%w8===1&&(this.sky=Cn(this.options.hour())),t.uCool.value.fromArray(this.sky.shade).multiplyScalar(r),t.uBeam.value.fromArray(this.sky.beam).multiplyScalar(r);for(let e of[t.uCool.value,t.uBeam.value])e.addScaledVector(or,t.uFlash.value);let i=this.below?1:this.sky.lamps,a=this.trip instanceof Tv?ux(this.trip.legs[0],.2,.55):0,o=i*(this.here===this.trip?.from?1-.87*a:1)*ux(n,3,4.6)*this.flicker(n);t.uNight.value=ux(this.sky.lamps,.92,1),t.uDeep.value=ux(n,3.4,4.6)*this.lamps.powered/14,t.uWarm.value.copy(v8).multiplyScalar(o),t.uForm.value=L.clamp((n-2)/2.6,0,1),t.uHolo.value=t.uForm.value*(.8+.8*this.effort)*this.swell,t.uPulse.value<60&&(t.uPulse.value+=e*17),t.uMix.value=Math.min(1,t.uMix.value+e/1.7)}lookUp(){let{outside:e}=this.surroundings;if(!e)return;let{uUp:t,uOver:n,uGlow:r,uHolo:i,uWarm:a}=this.uniforms,o=ux(this.drawn,.3,2.4)*(1-ux(this.intro,1.4,3.4));t.value.copy(b8).multiplyScalar(o),t.value.addScaledVector(r.value,i.value*.42).addScaledVector(a.value,.07);let{y:s}=this.camera.position;n.value=this.surroundings.open?ux(s,me-.6,me+2.4):0,e.light(this.sky,this.lamps.powered/14)}flicker(e){return e>4.2||Math.sin(e*41)>-.35?1:.25}place=e=>this.uniforms.uC.value[this.world.def.nodes.findIndex(t=>t.id===e)];follow(e){this.inside&&this.empty(this.inside)&&this.leave(),this.riding?.step(e,this.world),this.riding?.over&&this.leave();let t=this.options.reducedMotion?void 0:this.riding,n=t?.at(this.packet,this.place),r=t?.closing?void 0:n,i=t?.answerAt(this.reply,this.place);this.spark.step(e,r),this.answer.step(e,i),this.gaze.copy(this.packet),i&&this.gaze.lerp(i,.5)}gather(e){if(this.options.reducedMotion)return;let t=this.pouring?this.place(this.pouring):void 0;if(this.press=this.crowd.step(e,t),this.sinceDrop+=e,!t||this.sinceDrop<.3)return;this.sinceDrop=0;let n=this.uniforms.uT.value,r=n*2.4,{water:i}=this.floor;i.drop(t.x+Math.sin(r)*.7,t.z+Math.cos(r)*.7,n,this.press*.6)}finger(){if(!(!this.pointing||this.riding||this.inside||this.pouring||this.aloft))return this.raycaster.setFromCamera(this.pointer,this.camera),this.raycaster.ray}ripple(e,t){if(this.sinceRipple+=e,this.sinceRipple<.24)return;this.sinceRipple=0;let n=this.uniforms.uT.value,r=n*3.1;this.floor.water.drop(t.x+Math.sin(r)*.6,t.z+Math.cos(r)*.6,n,.5)}beat(e){let{uniforms:t}=this;this.heart.step(e,this.world,this.story,(e,n)=>{if(this.tempo<=0)return;let{x:r,z:i}=t.uC.value[e];this.floor.water.drop(r,i,t.uT.value,.9*n)})&&this.tempo>0&&(t.uPulse.value=0);let n=this.standing&&t.uMix.value===1&&t.uAway.value<.02,r=this.options.load(),i=e=>(n,r)=>{let{x:i,z:a}=t.uC.value[n];this.floor.water.drop(i,a,t.uT.value,e*r)},a=e=>i(.6)(e,1);this.swell=this.pulse.step(e,this.world,r,n,i(.7),a)}readWorld(e){let{world:t,uniforms:n,focus:r,riding:i,pouring:a}=this,{traced:o,near:s,inside:c}=this;this.mending&&t.nodes[this.mending].down<=0&&(this.mending=void 0);let{mending:l,squeezing:u}=this;u&&!xr(t.nodes[u])&&this.leave();let d=e=>f(e)*(this.heart.asleep(e)?hx:1),f=e=>l||u?1:a?e===a?fx:1:c?e===c?1:mx:i?.closing?i.shines(e)?fx:px:i?e===i.here?fx:i.passed(e)?1:px:e===o?fx:o?s.has(e)?1:px:r.size===0||r.has(e)?1:0,p=$(e,this.heart.beating?12:o?9:4),m=$(e,7),h=0,g=!1;t.def.nodes.forEach((r,i)=>{let a=t.nodes[r.id],o=n.uN.value[i],s=h0(r,a),u=_0(t,r.id),f=n.uCable.value,_=this.options.reducedMotion?1:e/T8;if(f[i]+=L.clamp(Number(a.bypassed)-f[i],-_,_),r.kind===`queue`){this.switchBreaker(n.uBreak.value[i],a,e);let t=n.uPause.value[i],r=Number(a.backoff&&!a.breaker);t.x+=(r-t.x)*(this.options.reducedMotion?1:$(e,6)),!r&&t.x<.01&&(t.x=0),t.y=_1(a)}o.x+=(s-o.x)*m,h+=s/t.def.nodes.length,!this.recalled&&a.overrun>(this.overruns.get(r.id)??0)&&this.drop(r.id),this.overruns.set(r.id,a.overrun);let v=n.uRise.value,y=this.options.reducedMotion?void 0:this.story?.incident.fateOf(r.id,this.story.at),b=this.mends[i],x=!this.options.reducedMotion&&!y&&b.step(e,a,l===r.id,o.y);if(n.uMend.value[i]=y?0:b.level,y){let e=1-Math.exp(-3*y.lay),t=y.back>=0;t&&this.tempo>0&&o.y>.95&&v[i]===1&&this.surface(i),v[i]=t&&e>.95?Math.min(1,y.back/y0):1,o.y=t?e*Math.exp(-3*y.back):e}else a.down>0||b.level>0?v[i]=1:o.y>.95&&v[i]===1&&!this.options.reducedMotion?this.surface(i):v[i]=Math.min(1,v[i]+e/y0),o.y+=(Number(a.down>0||x)-o.y)*$(e,3);this.options.reducedMotion||this.standBeside(i,a,e),o.z+=(u-o.z)*m*.5;let S=a.down>0||v[i]===0;o.w=b.level>0&&!y?r.min:S||this.options.reducedMotion?a.instances:yu(o.w,a.instances,e);let C=n.uKept.value[i],w=1-.72*this.knot.grasp;C.x=Tu(a,o.y,v[i],n.uAside.value[i].w)*w,C.y=Eu(a),C.z=a.down>0?ed(a,r.min):o.w,g||=C.x>0;let T=n.uLit.value;T[i]+=(d(r.id)-T[i])*p;let E=n.uOpen.value;E[i]+=(Number(r.id===c)-E[i])*$(e,1/lu)}),this.architecture.keeping=g||this.other.shows,l&&!this.options.reducedMotion&&this.ripple(e,this.place(l)),this.effort+=(h-this.effort)*$(e,2);let _=t.def.nodes.map(({id:e})=>t.nodes[e].down>0||this.heart.asleep(e));this.lamps.step(e,this.camera.position,n.uC.value,n.uN.value,_),n.uMains.value=this.lamps.powered,t.flow.forEach((e,n)=>{let r=this.architecture.flow[n],{from:s,to:l}=t.def.links[n],f=i?.closing&&i.takes(s,l);r.x+=((f?Math.max(e,_x):e)-r.x)*m;let h=i?i.closing?i.takes(s,l):i.link?.[0]===s&&i.link[1]===l:s===(c??o)||l===(c??o),[g,_]=[t.nodes[s],t.nodes[l]],v=g.down>0&&_.down>0||g.open>0||_.open>0?0:(c||o||i)&&!a&&!u?h?fx:px:d(s)*d(l);r.z+=(v-r.z)*p}),this.redirect(d,e),v0(t.success,n.uGlow.value)}redirect(e,t){let{world:n,uniforms:r}=this,{nodes:i}=n.def,a=i.findIndex(e=>n.nodes[e.id].fallback),o=a<0?void 0:Tr(n.def,i[a].id);if(o===void 0){let e=this.architecture.detour(this.scratch,this.scratch,0);e.x=e.z=0;return}let{id:s}=i[a],c=n.nodes[s],[l,u]=[r.uBefore.value[a],r.uC.value[a]],{x:d,y:f}=r.uBreak.value[a],p=(.045*d+.3*f)/Math.max(l.distanceTo(u),.5),m=av(this.scratch,l,u,1-p),h=r.uC.value[i.findIndex(e=>e.id===o)],g=this.architecture.detour(h,m,Math.min(1,c.age/E8));g.x+=(c.served*ex-g.x)*$(t,5),g.z+=(Number(c.served>0)*Math.max(e(s),e(o))-g.z)*$(t,4)}standBeside(e,t,n){let r=this.uniforms.uAside.value[e],{beside:i,lying:a}=xp(t),o=this.story?1:n/pp;r.w+=L.clamp(i-r.w,-o,o),r.z=a,this.architecture.stand(e);let s=this.uniforms.uCopy.value[e],{id:c,kind:l}=this.world.def.nodes[e];if(l!==`store`)return;let u=c===this.traced&&!this.inside&&!this.riding&&t.down<=0&&t.standby===0,d=t.standby>0&&r.w<1,f=u||d||Sr(this.world,c);s.z+=(Number(f)-s.z)*$(n,f?5:3),s.z<.003&&!f&&(s.z=0);let{gone:p,way:m,missing:h}=wp(t);this.uniforms.uLost.value[e].set(p,m);let g=p>0?h:Sp(t.lag);if(s.w+=(g-s.w)*(this.story?1:$(n,6)),m<=0||m>.6||this.story||(this.sinceLeft+=n,this.sinceLeft<.3))return;this.sinceLeft=0;let{x:_,z:v}=this.uniforms.uC.value[e],y=this.uniforms.uT.value*5,{water:b}=this.floor,[x,S]=[Math.sin(y)*.7,Math.cos(y*1.3)*.6];b.drop(_-r.x+x,v-mp*r.w+S,this.uniforms.uT.value,.35)}switchBreaker(e,t,n){let r=t.open>0,i=this.options.reducedMotion;e.x+=(Number(t.breaker)-e.x)*(i?1:$(n,6)),e.y+=(Number(r)-e.y)*(i?1:$(n,r?16:7));let a=t.open<tx||t.open>3-tx;e.z+=(Number(r&&a&&!i)-e.z)*$(n,14),e.w+=(Number(t.served>0)-e.w)*(i?1:$(n,5))}goal(){let e=this.shot();if(!this.still||this.options.reducedMotion)return e;let t=this.world.def.nodes.findIndex(e=>e.id===this.still),{y:n}=this.uniforms.uN.value[t];return this.moment.copy(this.uniforms.uC.value[t]).multiply({x:1,y:1-.55*n,z:1}),ir(e,this.moment,this.layout)}shot(){if(this.riding&&!this.riding.closing&&!this.options.reducedMotion)return cv(this.gaze,this.layout);if(this.inside&&!this.options.reducedMotion)return this.closeTo(this.inside);if(this.squeezing&&!this.options.reducedMotion){let{to:e}=this.world.def.links.find(e=>e.from===this.squeezing);return this.closeTo(e,h8)}let e=this.below||this.aloft?0:this.whirl.level,t=vt(gt(this.view,this),e,this.layout);if(this.comparing)return tr(t,this.layout,this.width/this.height);if(this.recalled&&!this.options.reducedMotion){let{seconds:e,side:n}=this.returning;return an(t,this.place(this.recalled),n,e,this.layout)}if(this.arrival){let{id:e,seconds:n,next:r}=this.arrival,i=ml(this.closeTo(e,al),t,n);return r?wl(i,this.closeTo(r.id,gl),t,r):i}if(this.focus.size===0||this.layout!==`wide`)return t;let n=this.scratch.set(0,0,0);return this.world.def.nodes.forEach((e,t)=>{this.focus.has(e.id)&&n.add(this.uniforms.uC.value[t])}),mn(t,n.divideScalar(this.focus.size))}wetLens(e){let{iris:t,post:n,uniforms:r}=this,i=this.story||this.still||this.quality.rain===0?0:ux(t.open,.4,.8);n.drops.step(e,r.uRain.value*i,this.width/this.height,t.aim)}focusLens(e){let{iris:t,camera:n,arrival:r,world:i,uniforms:a}=this;if(this.options.reducedMotion)return;if(this.riding&&!this.riding.closing)return t.step(e,n,this.gaze,.6);if(this.still)return t.step(e,n,this.moment,.9);let o=this.inside??(r&&Cl(r.id,r.seconds,r.next)),s=i.def.nodes.findIndex(e=>e.id===o);if(s<0)return t.step(e,n,void 0);let c=a.uTall.value[s]*vu(a.uN.value[s].w);t.step(e,n,a.uC.value[s],c/2+.3)}closeTo(e,t){let n=this.world.def.nodes.findIndex(t=>t.id===e),{x:r,y:i,z:a}=this.uniforms.uC.value[n],o=this.uniforms.uTall.value[n],s=o*vu(this.uniforms.uN.value[n].w),c=er(this.layout)*(this.world.def.nodes[n].kind===`queue`?1.5:1);return fu({x:r,y:i+(s-o)/2,z:a,tall:s,wide:c},this.layout,this.width/this.height,t)}moveCamera(e){let{rig:t,mouse:n,camera:r,orbit:i}=this;this.still||(this.returning.seconds+=e);let{arrival:a}=this;if(a&&!this.still&&(a.seconds>0||this.world.nodes[a.id].down>0)){a.seconds+=e;let t=a.next?void 0:bl(this.world,a.id);t&&(a.next={id:t,seconds:0,over:0}),a.next&&xl(a.next,this.world,e);let n=this.world.nodes[a.id].down>0;(a.next?Tl(a.next):hl(a.seconds)&&!n)&&(this.arrival=void 0)}let o=this.goal(),s=this.layout===`wide`,{height:c}=o,l=this.below?[c-Sx,c+Sx]:c>13.9?[me+y8[0],me+y8[1]]:void 0;i.step(e,o,s,l),this.options.reducedMotion?t.jump(o):(t.follow(o,e,this.riding?.closing===!1?ox:ax),n.sx+=(n.x-n.sx)*$(e,3),n.sy+=(n.y-n.sy)*$(e,3));let u=this.before.copy(r.position);this.look(t.pose),this.travel=u.distanceTo(r.position)/e}look(e){let{rig:t,mouse:n,orbit:r}=this,i=e.height>me,a=this.layout===`wide`&&!i,o=1-ux(this.intro,.2,4.2),s=L.degToRad(e.turn+r.turn)-n.sx*.075,{pan:c,look:l,shift:u,lift:d}=e,f=Math.min(Math.max(.6,e.height+r.height+n.sy*.55+o*2.6),this.below?Tn-.7:1/0),p=a?lg(e,e.turn+r.turn,f):{back:e.back,fov:e.fov,height:f};this.stand({back:p.back*(1+(this.below?0:o*.3)),fov:p.fov+o*8+this.press*3,pan:c,look:l,shift:u,lift:d},s,p.height,-n.sx*.006-L.clamp(t.turning*lx,-.02,.02)),Object.assign(this.cut,{shift:u,lift:d})}fallOn(e,t){let{hit:n}=t,r=t.step(e,this.warm&&this.dressed);this.uniforms.uDrop.value=t.since,t.hit&&!n&&(this.intro=t5,this.floor.water.drop(0,0,this.uniforms.uT.value,2.6)),this.intro+=r}fallIn(e,t){let{end:n,now:r}=this.stands;(this.view.blend>0||this.view.from!==`opening`)&&t.hurry(),this.captured(n),t.stand(n,this.layout,r),this.aloft&&r.position.y<13.9&&this.moveTo(this.surroundings.building),this.uniforms.uVeil.value=1-ux(this.drawn,0,.7),this.stepInto(r),this.rush(e),!t.over||this.intro<4.6||(this.uniforms.uRush.value.z=0,this.land())}goPlaces(e){if(this.fall)return this.fallIn(e,this.fall);let{view:t,wish:n,prepared:r,uniforms:i}=this,a=t.places??bx,o=a[t.blend<.5?0:1];o===n.place?n.seconds+=e:this.wish={place:o,seconds:0};let s=e=>e===`surface`&&!r.has(e)?`hall`:e,[c,l]=[s(a[0]),s(a[1])],u=s(o);if(this.intro<4.6||this.blink||this.options.reducedMotion){this.blinkTo(u,e,c!==l);return}let d=c!==l,f=fr(t.blend);if(!this.trip){if(d&&r.has(c)&&r.has(l)){let e=+(this.here===l);e!==f&&(this.trip=uy(c,l,e)),this.leftFrom=void 0}else if(!d&&u!==this.here&&r.has(u)){if(this.wish.seconds>Tx)return this.blinkTo(u,e,!1);this.leave(),this.trip=uy(this.here,u),this.leftFrom=this.captured(new lv),this.orbit.forget(),this.rig.jump(this.goal())}}let{trip:p}=this;if(!p)return;let m=d&&p.from===c&&p.to===l;if(p.step(e,m?f:+(p.to===u)),(p.at===0||p.at===1)&&(!m||f===p.at)){this.moveTo(p.place),this.trip=this.leftFrom=void 0,this.tidy(),this.passage.hide(),i.uVeil.value=i.uRush.value.z=0,this.rig.jump(this.goal()),this.look(this.rig.pose);return}let{start:h,end:g,now:_}=this.stands;this.leftFrom?h.copy(this.leftFrom):(this.look(gt({...t,to:t.from,blend:0},this)),this.captured(h)),this.look(this.leftFrom?this.rig.pose:gt({...t,from:t.to,blend:1},this)),this.captured(g),p.lay(h,g),p.stand(h,g,_),p instanceof ly&&p.place===`surface`&&this.surroundings.under(p.building),this.moveTo(p.place),p instanceof Tv?p.place===p.from?this.passage.leave(p.door):this.passage.arrive(Sv(g),En[xn(p.door)].tint):this.passage.hide(),i.uVeil.value=p.veil,this.stepInto(_),this.rush(e)}captured(e){let{position:t,quaternion:n,fov:r}=this.camera;return e.position.copy(t),e.turn.copy(n),Object.assign(e,{fov:r,...this.cut})}stepInto({position:e,turn:t,fov:n,shift:r,lift:i}){let{camera:a}=this;a.position.copy(e),a.quaternion.copy(t),a.fov=n,this.offset(r,i),this.surroundings.seenFrom(e),this.target.set(0,0,-11).applyQuaternion(t).add(e)}rush(e){let{camera:t,before:n}=this,{uRush:r}=this.uniforms,i=this.scratch.copy(t.position).sub(n),a=i.length()/e;if(this.travel=a,a<1)return void(r.value.z=0);i.normalize();let o=i.dot(t.getWorldDirection(this.moment)),s=i.multiplyScalar(Math.sign(o)*30).add(t.position).project(t),c=Math.min(1,a/e5)*ux(Math.abs(o),.6,.95);r.value.set(s.x*.5+.5,s.y*.5+.5,c*.05)}blinkTo(e,t,n){let{uVeil:r}=this.uniforms;if(!this.blink){if(e===this.here||!this.prepared.has(e))return;if(n||this.intro<2)return this.moveTo(e);this.blink={to:e,seconds:0}}let{blink:i}=this;i.seconds+=t;let a=i.seconds;r.value=a<Ex?ux(a,0,Ex):1-ux(a,Ex,Ex*2.6),a>=Ex&&this.here!==i.to&&(this.moveTo(i.to),this.rig.jump(this.goal())),a>=Ex*2.6&&(this.blink=void 0)}stand(e,t,n,r=0){let{target:i,camera:a}=this;i.set(e.pan,e.look,0),a.position.set(Math.sin(t)*e.back,n,Math.cos(t)*e.back),a.fov=e.fov,a.lookAt(i),a.rotateZ(r),this.offset(e.shift,e.lift),this.surroundings.seenFrom(a.position)}offset(e,t){let{camera:n,width:r,height:i}=this;n.setViewOffset(r,i,-e*r,t*i,r,i),n.updateMatrixWorld()}get shining(){let{night:e,camera:t,width:n,height:r}=this;return this.aloft?{left:1,lights:[]}:this.shines.read(this.world.def.nodes.length,e,t,n,r)}nameUnder(e){let{wide:t=0,tall:n=0,above:r=0}=this.options.nameSizes()[e]??{},i=this.scratch.copy(this.uniforms.uC.value[e]);return i.y-=(this.world.def.nodes[e].kind===`queue`?.42:.66)*nx[this.layout],i.project(this.camera),{x:(i.x*.5+.5)*this.width,y:(.5-i.y*.5)*this.height+r,wide:t,tall:n}}placeLabels(e){let{nodes:t}=this.world.def,{labels:n,names:r}=this,i=this.options.nameSizes();n.length=r.length=t.length,t.forEach((e,t)=>{r[t]=Object.assign(r[t]??={...ix},this.nameUnder(t))}),this.frames%rx===0&&c0(r,this.outlines(),this.width),r.forEach(({x:t,y:r,dx:a,dy:o},s)=>{let c=n[s]??={x:t,y:r,dx:a,dy:o},l=this.options.reducedMotion?1:$(e,7);c.dx+=(a-c.dx)*l,c.dy+=(o-c.dy)*l,c.x=t+c.dx,c.y=r-(i[s]?.above??0)+c.dy});let{uForm:a,uMix:o}=this.uniforms,s=!this.trip||this.trip.at===0||this.trip.legs[1]>.94;this.options.onLabels(this.labels,s&&!this.aloft&&a.value>.85&&o.value>.85)}resize(){this.outgrown=!1;let{canvas:e}=this.options,[t,n]=[Math.max(1,e.clientWidth),Math.max(1,e.clientHeight)];this.measure(t,n,this.ratioFor(t,n)),this.hidden=Math.max(0,this.height-document.documentElement.clientHeight);let r=pt(this.width,this.height);r!==this.layout&&(this.layout=r,this.architecture.empty||this.architecture.show(this.world.def,r,!1))}ratioFor(e,t){return S_(this.quality,e,t,devicePixelRatio||1)}measure(e,t,n){let r=e=>Math.max(2,Math.floor(e*n));this.renderer.setSize(r(e),r(t),!1),this.fit(e,t,n)}fit(e,t,n){this.mirrored=!1,this.width=e,this.height=t;let r=Math.max(2,Math.floor(this.width*n)),i=Math.max(2,Math.floor(this.height*n));this.post.resize(r,i,w_(this.quality,n)),this.floor.resize(r,i,this.quality.reflectionScale),this.uniforms.uPx.value=i,this.uniforms.uBeamSteps.value=this.quality.beamSteps,this.camera.aspect=this.width/this.height}point(e){this.mouse.x=e.clientX/this.width*2-1,this.mouse.y=1-e.clientY/this.height*2,this.pointer.set(this.mouse.x,this.mouse.y),this.pointing=!0,this.raycaster.setFromCamera(this.pointer,this.camera);let t=this.raycaster.ray.intersectPlane(this.plane,this.scratch);t&&this.air.point(t.x,t.y);let n=this.raycaster.ray.intersectPlane(this.ground,this.scratch);this.floor.water.touch(n?.x,n?.z)}rest(){this.pointing=!1,this.air.release(),this.floor.water.touch(),this.mouse.x=this.mouse.y=0}};export{r5 as Hall};