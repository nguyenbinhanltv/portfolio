import{$t as e,B as t,C as n,D as r,E as i,F as a,Ft as o,G as s,Gt as c,H as l,I as u,J as d,K as f,Kt as p,Lt as m,M as h,N as g,Nt as _,O as v,P as y,Pt as b,Qt as x,R as S,Rt as C,S as w,T,Tt as E,U as D,V as O,W as k,Wt as ee,X as te,Xt as A,Y as j,Yt as M,Z as ne,Zt as N,_ as re,_n as ie,an as ae,b as oe,bn as P,c as se,cn as F,d as ce,dn as le,en as ue,f as I,fn as de,gn as fe,h as pe,hn as me,i as L,in as he,l as R,ln as z,m as ge,mn as B,n as _e,nt as et,o as tt,on as nt,p as rt,pn as it,q as at,qt as V,r as H,rn as ot,rt as st,s as ct,sn as U,tn as lt,u as ut,un as dt,v as ft,vn as pt,x as mt,y as ht,yn as W,z as gt,zt as _t}from"./three.core.BumJxsml.js";import{_ as en,a as tn,c as nn,d as rn,f as G,g as an,h as K,i as on,l as q,m as sn,n as J,o as Y,p as cn,r as ln,s as un,t as dn,u as fn,v as pn}from"./Page.astro_astro_type_script_index_0_lang.BkLZ1tTf.js";function mn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var gn={alphahash_fragment:``,alphahash_pars_fragment:``,alphamap_fragment:``,alphamap_pars_fragment:``,alphatest_fragment:``,alphatest_pars_fragment:``,aomap_fragment:``,aomap_pars_fragment:``,batching_pars_vertex:``,batching_vertex:``,begin_vertex:``,beginnormal_vertex:``,bsdfs:``,iridescence_fragment:``,bumpmap_pars_fragment:``,clipping_planes_fragment:``,clipping_planes_pars_fragment:``,clipping_planes_pars_vertex:``,clipping_planes_vertex:``,color_fragment:``,color_pars_fragment:``,color_pars_vertex:``,color_vertex:``,common:``,defaultnormal_vertex:``,displacementmap_pars_vertex:``,displacementmap_vertex:``,emissivemap_fragment:``,emissivemap_pars_fragment:``,colorspace_fragment:``,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:``,envmap_common_pars_fragment:``,envmap_pars_fragment:``,envmap_pars_vertex:``,envmap_physical_pars_fragment:``,envmap_vertex:``,fog_vertex:``,fog_pars_vertex:``,fog_fragment:``,fog_pars_fragment:``,gradientmap_pars_fragment:``,lightmap_pars_fragment:``,lights_lambert_fragment:``,lights_lambert_pars_fragment:``,lights_pars_begin:``,lights_toon_fragment:``,lights_toon_pars_fragment:``,lights_phong_fragment:``,lights_phong_pars_fragment:``,lights_physical_fragment:``,lights_physical_pars_fragment:``,lights_fragment_begin:``,lights_fragment_maps:``,lights_fragment_end:``,lightprobes_pars_fragment:``,logdepthbuf_fragment:``,logdepthbuf_pars_fragment:``,logdepthbuf_pars_vertex:``,logdepthbuf_vertex:``,map_fragment:``,map_pars_fragment:``,map_particle_fragment:``,map_particle_pars_fragment:``,metalnessmap_fragment:``,metalnessmap_pars_fragment:``,morphinstance_vertex:``,morphcolor_vertex:``,morphnormal_vertex:``,morphtarget_pars_vertex:``,morphtarget_vertex:``,normal_fragment_begin:``,normal_fragment_maps:``,normal_pars_fragment:``,normal_pars_vertex:``,normal_vertex:``,normalmap_pars_fragment:``,clearcoat_normal_fragment_begin:``,clearcoat_normal_fragment_maps:``,clearcoat_pars_fragment:``,iridescence_pars_fragment:``,opaque_fragment:``,packing:``,premultiplied_alpha_fragment:``,project_vertex:``,dithering_fragment:``,dithering_pars_fragment:``,roughnessmap_fragment:``,roughnessmap_pars_fragment:``,shadowmap_pars_fragment:``,shadowmap_pars_vertex:``,shadowmap_vertex:``,shadowmask_pars_fragment:``,skinbase_vertex:``,skinning_pars_vertex:``,skinning_vertex:``,skinnormal_vertex:``,specularmap_fragment:``,specularmap_pars_fragment:``,tonemapping_fragment:``,tonemapping_pars_fragment:``,transmission_fragment:``,transmission_pars_fragment:``,uv_pars_fragment:``,uv_pars_vertex:``,uv_vertex:``,worldpos_vertex:``,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},_n={};new t().set(-1,0,0,0,1,0,0,0,1);function er(e,t,n,r,i,a){let o=new se(0),s={},c=n.buffers,l=i===!0?0:1,u=()=>{o.getRGB(s,fe(e)),c.color.setClear(s.r,s.g,s.b,l,a)};return{getClearColor:()=>o,getClearAlpha:()=>l,setClearColor(e,t=1){o.set(e),l=t,u()},setClearAlpha(e){l=e,u()},render(){u(),e.autoClear&&(c.depth.setTest(!0),c.depth.setMask(!0),c.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList(){},dispose(){}}}function tr(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function nr(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rr(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ir(){this.uniform={value:null,needsUpdate:!1},this.numPlanes=this.numIntersection=0,this.init=()=>!1,this.beginShadows=this.endShadows=this.setGlobalState=this.setState=()=>{}}function ar(){return{get:()=>null,dispose(){}}}function or(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&P(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sr(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?N:A)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function cr(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function lr(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function ur(){return{update(){}}}function dr(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}function fr(){}var pr=new M,mr=new ft(1,1),hr=new ut(1),gr=new ge,_r=new rt,ei=new ce,ti=[],ni=[],ri=new Float32Array(16),ii=new Float32Array(9),X=new Float32Array(4);function ai(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ti[i];if(a===void 0&&(a=new Float32Array(i),ti[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Z(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Q(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function oi(e,t){let n=ni[t];n===void 0&&(n=new Int32Array(t),ni[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function si(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ci(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Z(n,t))return;e.uniform2fv(this.addr,t),Q(n,t)}}function li(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Z(n,t))return;e.uniform3fv(this.addr,t),Q(n,t)}}function ui(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Z(n,t))return;e.uniform4fv(this.addr,t),Q(n,t)}}function di(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Z(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Q(n,t)}else{if(Z(n,r))return;X.set(r),e.uniformMatrix2fv(this.addr,!1,X),Q(n,r)}}function fi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Z(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Q(n,t)}else{if(Z(n,r))return;ii.set(r),e.uniformMatrix3fv(this.addr,!1,ii),Q(n,r)}}function pi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Z(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Q(n,t)}else{if(Z(n,r))return;ri.set(r),e.uniformMatrix4fv(this.addr,!1,ri),Q(n,r)}}function mi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function hi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Z(n,t))return;e.uniform2iv(this.addr,t),Q(n,t)}}function gi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Z(n,t))return;e.uniform3iv(this.addr,t),Q(n,t)}}function _i(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Z(n,t))return;e.uniform4iv(this.addr,t),Q(n,t)}}function ea(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ta(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Z(n,t))return;e.uniform2uiv(this.addr,t),Q(n,t)}}function na(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Z(n,t))return;e.uniform3uiv(this.addr,t),Q(n,t)}}function ra(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Z(n,t))return;e.uniform4uiv(this.addr,t),Q(n,t)}}function ia(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function aa(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ia(mr):pr,n.setTexture2D(t||a,i)}function oa(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||_r,i)}function sa(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ia(hr):ei,n.setTextureCube(t||a,i)}function ca(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||gr,i)}function la(e){switch(e){case 5126:return si;case 35664:return ci;case 35665:return li;case 35666:return ui;case 35674:return di;case 35675:return fi;case 35676:return pi;case 5124:case 35670:return mi;case 35667:case 35671:return hi;case 35668:case 35672:return gi;case 35669:case 35673:return _i;case 5125:return ea;case 36294:return ta;case 36295:return na;case 36296:return ra;case 35678:case 36198:case 36298:case 36306:case 35682:return aa;case 35679:case 36299:case 36307:return oa;case 35680:case 36300:case 36308:case 36293:return sa;case 36289:case 36303:case 36311:case 36292:return ca}}function ua(e,t){e.uniform1fv(this.addr,t)}function da(e,t){let n=ai(t,this.size,2);e.uniform2fv(this.addr,n)}function fa(e,t){let n=ai(t,this.size,3);e.uniform3fv(this.addr,n)}function pa(e,t){let n=ai(t,this.size,4);e.uniform4fv(this.addr,n)}function ma(e,t){let n=ai(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ha(e,t){let n=ai(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ga(e,t){let n=ai(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _a(e,t){e.uniform1iv(this.addr,t)}function eo(e,t){e.uniform2iv(this.addr,t)}function to(e,t){e.uniform3iv(this.addr,t)}function no(e,t){e.uniform4iv(this.addr,t)}function ro(e,t){e.uniform1uiv(this.addr,t)}function io(e,t){e.uniform2uiv(this.addr,t)}function ao(e,t){e.uniform3uiv(this.addr,t)}function oo(e,t){e.uniform4uiv(this.addr,t)}function so(e,t,n){let r=this.cache,i=t.length,a=oi(n,i),o;Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ia(mr):pr;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function co(e,t,n){let r=this.cache,i=t.length,a=oi(n,i);Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||_r,a[e])}function lo(e,t,n){let r=this.cache,i=t.length,a=oi(n,i),o;Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ia(hr):ei;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function uo(e,t,n){let r=this.cache,i=t.length,a=oi(n,i);Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||gr,a[e])}function fo(e){switch(e){case 5126:return ua;case 35664:return da;case 35665:return fa;case 35666:return pa;case 35674:return ma;case 35675:return ha;case 35676:return ga;case 5124:case 35670:return _a;case 35667:case 35671:return eo;case 35668:case 35672:return to;case 35669:case 35673:return no;case 5125:return ro;case 36294:return io;case 36295:return ao;case 36296:return oo;case 35678:case 36198:case 36298:case 36306:case 35682:return so;case 35679:case 36299:case 36307:return co;case 35680:case 36300:case 36308:case 36293:return lo;case 36289:case 36303:case 36311:case 36292:return uo}}var po=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=la(t.type)}},mo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fo(t.type)}},ho=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},go=/(\w+)(\])?(\[|\.)?/g;function _o(e,t){e.seq.push(t),e.map[t.id]=t}function es(e,t,n){let r=e.name,i=r.length;for(go.lastIndex=0;;){let a=go.exec(r),o=go.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_o(n,l===void 0?new po(s,e,t):new mo(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ho(s),_o(n,e)),n=e}}}var ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);es(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ns(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var rs=37297,is=0;function as(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var os=new t;function ss(e){R._getMatrix(os,R.workingColorSpace,e);let t=`mat3( ${os.elements.map(e=>e.toFixed(4))} )`;switch(R.getTransfer(e)){case S:return[t,`LinearTransferOETF`];case c:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function cs(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+as(e.getShaderSource(t),r)}return i}var ls={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},us=new F;function ds(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function fs(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ps(e){return e!==``}function ms(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hs(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gs=/^[ \t]*#include +<([\w\d./]+)>/gm;function _s(e){return e.replace(gs,ec)}function ec(e,t){let n=gn[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return _s(n)}var tc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nc(e){return e.replace(tc,rc)}function rc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ic(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ac={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},oc={302:`ENVMAP_MODE_REFRACTION`},sc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function cc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ac[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=function(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:oc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}(n),d=function(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:sc[e.combine]||`ENVMAP_BLENDING_NONE`}(n),f=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ps).join(`
`)}(n),p=ds(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ps).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ps).join(`
`)).length>0&&(g+=`
`)):(h=[ic(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ps).join(`
`),g=[ic(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:gn.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ls[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,gn.colorspace_pars_fragment,function(e,t){let n=ss(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(R.getLuminanceCoefficients(us),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${us.x.toFixed(4)}, ${us.y.toFixed(4)}, ${us.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ps).join(`
`)),o=_s(o),o=ms(o,n),o=hs(o,n),s=_s(s),s=ms(s,n),s=hs(s,n),o=nc(o),s=nc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ns(i,i.VERTEX_SHADER,v),x=ns(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=cs(i,b,`vertex`),n=cs(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ts(i,m),w=fs(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,rs)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=is++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var lc=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dc(e),t.set(e,n)),n}},dc=class{constructor(e){this.id=lc++,this.code=e,this.usedTimes=0}};function fc(e,t,n,r,i,a){let o=new h,s=new uc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function g(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`);let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0,E,D,O,k;if(_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3),x){let e=_n[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,P=!!i.normalMap,se=!!i.displacementMap,F=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,I=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,L=i.sheen>0,he=i.transmission>0,z=ue&&!!i.anisotropyMap,ge=I&&!!i.clearcoatMap,B=I&&!!i.clearcoatNormalMap,_e=I&&!!i.clearcoatRoughnessMap,et=de&&!!i.diffuseRoughnessMap,tt=me&&!!i.iridescenceMap,nt=me&&!!i.iridescenceThicknessMap,rt=L&&!!i.sheenColorMap,it=L&&!!i.sheenRoughnessMap,at=!!i.specularMap,V=!!i.specularColorMap,H=!!i.specularIntensityMap,ot=he&&!!i.transmissionMap,st=he&&!!i.thicknessMap,ct=!!i.gradientMap,U=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,mt={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:R.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?pt.length-1:null,envMapSize:re?pt[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:P,displacementMap:se,emissiveMap:F,normalMapObjectSpace:P&&i.normalMapType===1,normalMapTangentSpace:P&&i.normalMapType===0,packedNormalMap:P&&i.normalMapType===0&&function(e){return e===1030||e===37490||e===36285}(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:z,clearcoat:I,clearcoatMap:ge,clearcoatNormalMap:B,clearcoatRoughnessMap:_e,diffuseRoughness:de,diffuseRoughnessMap:et,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:L,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:V,specularIntensityMap:H,transmission:he,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:U,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:P&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:F&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:z&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:B&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:V&&p(i.specularColorMap.channel),specularIntensityMapUv:H&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:U&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(P||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||U),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&P===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&R.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:F&&i.emissiveMap.isVideoTexture===!0&&R.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),g(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=_n[t];n=x.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new cc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function pc(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function mc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gc(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||mc),r.length>1&&r.sort(t||hc),i.length>1&&i.sort(t||hc)}}}function _c(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new gc,e.set(t,[i])):n>=r.length?(i=new gc,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function el(){let e={version:0,numSpotLightShadowsWithMaps:0,numLightProbes:0,rectAreaLTC1:null,rectAreaLTC2:null};for(let t of`ambient probe sun sunShadow sunShadowMap sunShadowMatrix sunShadowCascade directional directionalShadow directionalShadowMap directionalShadowMatrix spot spotLightMap spotShadow spotShadowMap spotLightMatrix rectArea point pointShadow pointShadowMap pointShadowMatrix hemi`.split(` `))e[t]=[];return{setup(){},setupView(){},state:e}}function tl(e){let t=new el(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function nl(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new tl(e),t.set(n,[a])):r>=i.length?(a=new tl(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}function rl(){this.enabled=this.needsUpdate=!1,this.autoUpdate=!0,this.type=1,this.render=()=>{}}function il(e,t){let n=new function(){let t=!1,n=new z,r=null,i=new z(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_t[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new se(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,te=0,A=e.getParameter(e.VERSION);A.indexOf(`WebGL`)===-1?A.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),ee=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(A)[1]),ee=te>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new z().fromArray(ne),ie=new z().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),P(e.DEPTH_TEST),r.setFunc(3),I(!1),de(1),P(e.CULL_FACE),ue(0);function P(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(P(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function I(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?F(e.CULL_FACE):(P(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(P(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:P,disable:F,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):P(e.CULL_FACE);let o=t.side===1;a&&(o=!o),I(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:I,setCullFace:de,setLineWidth:function(t){t!==E&&(ee&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?P(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+k-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new se(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function al(e,t,n,r,i,o,c){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,d=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),p=new U,m=new WeakMap,h=new Set,g,_=new WeakMap,v=new Set,b=new FinalizationRegistry(e=>v.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return x?new OffscreenCanvas(e,t):it(`canvas`)}function T(e,t,n){let r=1,i=lt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);g===void 0&&(g=w(n,a));let o=t?w(n,a):g;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function O(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?S:R.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=new WeakRef(e);r.get(e).__ref=t,v.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(v.delete(t),b.unregister(t))}function N(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,N),ne(e),P(e),e.isVideoTexture&&m.delete(e),e.isHTMLTexture&&h.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),ne(e),F(e)}function P(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=_.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&se(e),Object.keys(i).length===0&&_.delete(n)}r.remove(e)}function se(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=_.get(i);delete a[n.__cacheKey],c.memory.textures--}function F(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),r.remove(a[t])}r.remove(t)}let ce=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=c.render.frame;m.get(e)!==t&&(m.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function I(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?et(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[C]:e.REPEAT,[ct]:e.CLAMP_TO_EDGE,[D]:e.MIRRORED_REPEAT},fe={[k]:e.NEAREST,[f]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[y]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[a]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function L(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,de[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),M(n));let i=n.source,a=_.get(i);a===void 0&&(a={},_.set(i,a));let o=le(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function z(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=z(n.start,r.width,4),c=z(t.start,r.width,4);n.start<=i+1&&a===c&&z(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,a,s){let c=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(c=e.TEXTURE_3D);let l=he(t,a),u=a.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&a.image instanceof ImageBitmap)){let t=R.getPrimaries(R.workingColorSpace),r=a.colorSpace===``?null:R.getPrimaries(a.colorSpace),i=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let t=T(a.image,!1,i.maxTextureSize);t=st(a,t);let r=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=te(a.internalFormat,r,f,a.normalized,a.colorSpace,a.isVideoTexture);L(c,a);let m,g=a.mipmaps,_=a.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,b=j(a,t);if(a.isDepthTexture)p=A(a.format===re,a.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(a.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)m=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);a.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&ge(a,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(a.isCompressedTexture){if(a.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,g[0].width,g[0].height,t.depth);for(let i=0,o=g.length;i<o;i++)if(m=g[i],a.format!==1023){if(r!==null){if(_){if(y){if(a.layerUpdates.size>0){let t=me(m.width,m.height,a.format,a.type);for(let o of a.layerUpdates){let a=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,o,m.width,m.height,1,r,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)m=g[t],a.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(a.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(a.layerUpdates.size>0){let i=me(t.width,t.height,a.format,a.type);for(let o of a.layerUpdates){let a=t.data.subarray(o*i/t.data.BYTES_PER_ELEMENT,(o+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,f,a)}a.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(a.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(a.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(a.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),h.add(a),n.onpaint=e=>{let t=e.changedElements;for(let e of h)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=lt(g[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)m=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);a.generateMipmaps=!1}else if(_){if(v){let r=lt(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);E(a)&&a.mipmapsAutoUpdate===!0&&O(c),d.__version=u.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function et(t,a,s){if(a.image.length!==6)return;let c=he(t,a),l=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=R.getPrimaries(R.workingColorSpace),r=a.colorSpace===``?null:R.getPrimaries(a.colorSpace),d=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=a.isCompressedTexture||a.image[0].isCompressedTexture,p=a.image[0]&&a.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=T(a.image[e],!0,i.maxCubemapSize):m[e]=p?a.image[e].image:a.image[e],m[e]=st(a,m[e]);let h=m[0],g=o.convert(a.format,a.colorSpace),_=o.convert(a.type),v=te(a.internalFormat,g,_,a.normalized,a.colorSpace),y=a.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=j(a,h),C;if(L(e.TEXTURE_CUBE_MAP,a),a.isDepthTexture){if(v=A(a.format===re,a.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];a.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=a.mipmaps,y&&b){C.length>0&&S++;let t=lt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(a)&&a.mipmapsAutoUpdate===!0&&O(e.TEXTURE_CUBE_MAP),u.__version=l.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function tt(t,i,a,s,c,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=te(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(c,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ot(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,h.__webglTexture,0,H(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function nt(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ot(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,H(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,H(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),c=o.convert(a.type),u=te(a.internalFormat,s,c,a.normalized,a.colorSpace);ot(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,H(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,H(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function rt(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?I(i.depthTexture,0):ue(i.depthTexture,0);let u=s.__webglTexture,d=H(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ot(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ot(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function at(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)rt(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?rt(i.__webglFramebuffer[0],t,0):rt(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),nt(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),nt(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let V=[];function H(e){return Math.min(i.maxSamples,e.samples)}function ot(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function st(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(R.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function lt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(p.width=e.naturalWidth||e.width,p.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(p.width=e.displayWidth,p.height=e.displayHeight):(p.width=e.width,p.height=e.height),p}this.allocateTextureUnit=function(){let e=ce;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ce+=1,e},this.resetTextureUnits=function(){ce=0},this.getTextureUnits=function(){return ce},this.setTextureUnits=function(e){ce=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=I,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&tt(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&at(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),s=r.get(i);t.addEventListener(`dispose`,ie),M(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(s.__webglTexture===void 0&&(s.__webglTexture=e.createTexture()),s.__version=i.version,c.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&ot(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=te(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=H(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),nt(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),L(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)tt(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else tt(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)?O(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),L(c,o),tt(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),E(o)&&O(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,s.__webglTexture),L(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)tt(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else tt(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)?O(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&at(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),O(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ot(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),d===!0&&(V.length=0,V.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&V.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,V))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&d){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=ot,this.dispose=function(){for(let e of v){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}v.clear(),h.clear()}}function ol(e,t){return{convert:function(n,r=``){let i,a=R.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var sl=class extends ht{constructor(){super(),this.enabled=this.isPresenting=!1,this.cameraAutoUpdate=!0}getCamera(){}updateCamera(){}getDepthSensingMesh(){return null}hasDepthSensing(){return!1}getEnvironmentBlendMode(){}setAnimationLoop(){}dispose(){}};new t().set(-1,0,0,0,1,0,0,0,1);function cl(){return{refreshFogUniforms(){},refreshMaterialUniforms(e,t){t.uniformsNeedUpdate=!1}}}function ll(){return{bind(){},update(){},dispose(){}}}function ul(){return null}var dl=class{constructor(t={}){let{canvas:r=de(),context:o=null,depth:s=!0,stencil:c=!1,alpha:l=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1,outputBufferType:_=e}=t;this.isWebGLRenderer=!0;let v;if(o!==null){if(typeof WebGLRenderingContext<`u`&&o instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=o.getContextAttributes().alpha}else v=l;let y=_,x=new Set([st,b,m]),S=new Set([e,ot,nt,lt,he,ae]),C=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},D=null,k=null,te=[],A=[],j=null;this.domElement=r,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ne=!1,N=null,re=null,oe=null,P=null;this._outputColorSpace=ee;let ce=0,ue=0,I=null,fe=-1,pe=null,me=new z,L=new z,ge=null,_e=new se(0),et=0,tt=r.width,rt=r.height,it=1,at=null,V=null,H=new z(0,0,tt,rt),ct=new z(0,0,tt,rt),U=!1,ut=new w,ft=new n,mt=!1,ht=!1,gt=new O,_t=new F,en=new z,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nn=!1;function rn(){return I===null?it:1}let G=o;function an(e,t){return r.getContext(e,t)}let K,on,q,sn,J,Y,cn,ln,un,dn,fn,pn,gn,_n,pr,mr,hr,gr,_r,ei,ti,ni,ri;try{let e={alpha:!0,depth:s,stencil:c,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in r&&r.setAttribute(`data-engine`,`three.js r187`),r.addEventListener(`webglcontextlost`,ai,!1),r.addEventListener(`webglcontextrestored`,Z,!1),r.addEventListener(`webglcontextcreationerror`,Q,!1),G===null){let t=`webgl2`;if((G=an(t,e))===null)throw an(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ii()}catch(e){throw r.removeEventListener(`webglcontextlost`,ai,!1),r.removeEventListener(`webglcontextrestored`,Z,!1),r.removeEventListener(`webglcontextcreationerror`,Q,!1),B(`WebGLRenderer: `+e.message),e}function ii(){K=new or(G),K.init(),ti=new ol(G,K),on=new rr(G,K,t,ti),q=new il(G,K),on.reversedDepthBuffer&&g&&q.buffers.depth.setReversed(!0),re=G.createFramebuffer(),oe=G.createFramebuffer(),P=G.createFramebuffer(),sn=new lr(G),J=new pc,Y=new al(G,K,q,J,on,ti,sn),cn=new ar(M),ln=new hn(G),ni=new tr(G,ln),un=new sr(G,ln,sn,ni),dn=new dr(G,un,ln,ni,sn),gr=new ur(G,on,Y),pr=new ir(J),fn=new fc(M,cn,K,on,ni,pr),pn=new cl(M,J),gn=new _c,_n=new nl(K),hr=new er(M,cn,q,dn,v,d),mr=new rl(M,dn,on),ri=new ll(G,sn,on,q),_r=new nr(G,K,sn),ei=new cr(G,K,sn),sn.programs=fn.programs,M.capabilities=on,M.extensions=K,M.properties=J,M.renderLists=gn,M.shadowMap=mr,M.state=q,M.info=sn}y!==1009&&(j=new fr(y,r.width,r.height,u,s,c));let X=new sl(M,G);this.xr=X,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let e=K.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=K.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(e){e!==void 0&&(it=e,this.setSize(tt,rt,!1))},this.getSize=function(e){return e.set(tt,rt)},this.setSize=function(e,t,n=!0){X.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(tt=e,rt=t,r.width=Math.floor(e*it),r.height=Math.floor(t*it),n===!0&&(r.style.width=e+`px`,r.style.height=t+`px`),j!==null&&j.setSize(r.width,r.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(tt*it,rt*it).floor()},this.setDrawingBufferSize=function(e,t,n){tt=e,rt=t,it=n,r.width=Math.floor(e*n),r.height=Math.floor(t*n),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(y===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}j.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(H)},this.setViewport=function(e,t,n,r){e.isVector4?H.set(e.x,e.y,e.z,e.w):H.set(e,t,n,r),q.viewport(me.copy(H).multiplyScalar(rn()).round())},this.getScissor=function(e){return e.copy(ct)},this.setScissor=function(e,t,n,r){e.isVector4?ct.set(e.x,e.y,e.z,e.w):ct.set(e,t,n,r),q.scissor(L.copy(ct).multiplyScalar(rn()).round())},this.getScissorTest=function(){return U},this.setScissorTest=function(e){q.setScissorTest(U=e)},this.setOpaqueSort=function(e){at=e},this.setTransparentSort=function(e){V=e},this.getClearColor=function(e){return e.copy(hr.getClearColor())},this.setClearColor=function(){hr.setClearColor(...arguments)},this.getClearAlpha=function(){return hr.getClearAlpha()},this.setClearAlpha=function(){hr.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=x.has(t)}if(e){let e=I.texture.type,t=S.has(e),n=hr.getClearColor(),r=hr.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(C[0]=i,C[1]=a,C[2]=o,C[3]=r,G.clearBufferuiv(G.COLOR,0,C)):(T[0]=i,T[1]=a,T[2]=o,T[3]=r,G.clearBufferiv(G.COLOR,0,T))}else r|=G.COLOR_BUFFER_BIT}t&&(r|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&G.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){r.removeEventListener(`webglcontextlost`,ai,!1),r.removeEventListener(`webglcontextrestored`,Z,!1),r.removeEventListener(`webglcontextcreationerror`,Q,!1),hr.dispose(),gn.dispose(),_n.dispose(),Y.dispose(),J.dispose(),cn.dispose(),dn.dispose(),un.dispose(),ni.dispose(),ri.dispose(),fn.dispose(),X.dispose(),X.removeEventListener(`sessionstart`,li),X.removeEventListener(`sessionend`,ui),di.stop()};function ai(e){e.preventDefault(),ie(`WebGLRenderer: Context Lost.`),ne=!0}function Z(){ie(`WebGLRenderer: Context Restored.`),ne=!1;let e=sn.autoReset,t=mr.enabled,n=mr.autoUpdate,r=mr.needsUpdate,i=mr.type;ii(),sn.autoReset=e,mr.enabled=t,mr.autoUpdate=n,mr.needsUpdate=r,mr.type=i}function Q(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function oi(e){let t=e.target;t.removeEventListener(`dispose`,oi),function(e){(function(e){let t=J.get(e).programs;t!==void 0&&(t.forEach(function(e){fn.releaseProgram(e)}),e.isShaderMaterial&&fn.releaseShaderCache(e))})(e),J.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=tn);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ia(e,t,n,r,i);q.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=un.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ni.setup(i,r,s,n,c);let h,g=_r;if(c!==null&&(h=ln.get(c),(g=ei).setIndex(h)),i.isMesh)r.wireframe===!0?(q.setLineWidth(r.wireframeLinewidth*rn()),g.setMode(G.LINES)):g.setMode(G.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),q.setLineWidth(e*rn()),i.isLineSegments?g.setMode(G.LINES):i.isLineLoop?g.setMode(G.LINE_LOOP):g.setMode(G.LINE_STRIP)}else i.isPoints?g.setMode(G.POINTS):i.isSprite&&g.setMode(G.TRIANGLES);if(i.isBatchedMesh){if(K.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ln.get(c).bytesPerElement:1,o=J.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(G,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function si(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),mt===!0&&pr.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ea(e,t,r),e.side=0,e.needsUpdate=!0,ea(e,t,r),e.side=2):ea(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),k=_n.get(n),k.init(t),A.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),N!==null&&N.updateLights(k.state.lightsArray),ht=this.localClippingEnabled,(mt=pr.init(this.clippingPlanes,ht))===!0&&pr.setGlobalState(this.clippingPlanes,t),N!==null&&mr.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];si(o,n,t,e),r.add(o)}else si(i,n,t,e),r.add(i)}}),k=A.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=J.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}K.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ci=null;function li(){di.stop()}function ui(){di.start()}let di=new mn;di.setAnimationLoop(function(e){ci&&ci(e)}),typeof self<`u`&&di.setContext(self),this.setAnimationLoop=function(e){ci=e,X.setAnimationLoop(e),e===null?di.stop():di.start()},X.addEventListener(`sessionstart`,li),X.addEventListener(`sessionend`,ui),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;N!==null&&N.renderStart(e,t);let n=X.enabled===!0&&X.isPresenting===!0,r=j!==null&&(I===null||n)&&j.begin(M,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(t),t=X.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,I),k=_n.get(e,A.length),k.init(t),k.state.textureUnits=Y.getTextureUnits(),A.push(k),gt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ft.setFromArrayCamera(t):ut.setFromProjectionMatrix(gt,dt,t.reversedDepth),ht=this.localClippingEnabled,mt=pr.init(this.clippingPlanes,ht),D=gn.get(e,te.length),D.init(),te.push(D),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&fi(e,t,-1/0,M.sortObjects)}fi(e,t,0,M.sortObjects),D.finish(),N!==null&&N.updateLights(k.state.lightsArray),M.sortObjects===!0&&D.sort(at,V),(nn=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1)&&hr.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),mt===!0&&pr.beginShadows();let i=k.state.shadowsArray;if(mr.render(i,e,t),mt===!0&&pr.endShadows(),(r&&j.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mi(n,r,e,i[t]);nn&&hr.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pi(D,e,n,n.viewport)}}else r.length>0&&mi(n,r,e,t),nn&&hr.render(e),pi(D,e,t)}I!==null&&ue===0&&(Y.updateMultisampleRenderTarget(I),Y.updateRenderTargetMipmap(I)),r&&j.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),ni.resetDefaultState(),fe=-1,pe=null,A.pop(),A.length>0?(k=A[A.length-1],Y.setTextureUnits(k.state.textureUnits),mt===!0&&pr.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,te.pop(),D=te.length>0?te[te.length-1]:null,N!==null&&N.renderEnd()};function fi(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ft:ut;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&en.setFromMatrixPosition(e.matrixWorld).applyMatrix4(gt);let i=dn.update(e),a=e.material;a.visible&&D.push(e,i,a,n,en.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ft:ut;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=dn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),en.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),en.copy(e.boundingSphere.center)),en.applyMatrix4(e.matrixWorld).applyMatrix4(gt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,en.z,s,t)}}else a.visible&&D.push(e,i,a,n,en.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)fi(i[e],t,n,r)}function pi(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),mt===!0&&pr.setGlobalState(M.clippingPlanes,n),r&&q.viewport(me.copy(r)),i.length>0&&hi(i,t,n),a.length>0&&hi(a,t,n),o.length>0&&hi(o,t,n),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function mi(t,n,r,o){if((r.isScene===!0?r.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[o.id]===void 0){let t=K.has(`EXT_color_buffer_half_float`)||K.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[o.id]=new le(1,1,{generateMipmaps:!0,type:t?i:e,minFilter:a,samples:Math.max(4,on.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:R.workingColorSpace})}let s=k.state.transmissionRenderTarget[o.id],l=o.viewport||me;s.setSize(l.z*M.transmissionResolutionScale,l.w*M.transmissionResolutionScale);let u=M.getRenderTarget(),d=M.getActiveCubeFace(),f=M.getActiveMipmapLevel();M.setRenderTarget(s),M.getClearColor(_e),(et=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),nn&&hr.render(r);let p=M.toneMapping;M.toneMapping=0;let m=o.viewport;if(o.viewport!==void 0&&(o.viewport=void 0),k.setupLightsView(o),mt===!0&&pr.setGlobalState(M.clippingPlanes,o),hi(t,r,o),Y.updateMultisampleRenderTarget(s),Y.updateRenderTargetMipmap(s),K.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let t=0,i=n.length;t<i;t++){let{object:i,geometry:a,material:s,group:c}=n[t];if(s.side===2&&i.layers.test(o.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,gi(i,r,o,a,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Y.updateMultisampleRenderTarget(s),Y.updateRenderTargetMipmap(s))}M.setRenderTarget(u,d,f),M.setClearColor(_e,et),m!==void 0&&(o.viewport=m),M.toneMapping=p}function hi(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&gi(o,t,n,s,l,c)}}function gi(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function _i(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ea(e,t,n){t.isScene!==!0&&(t=tn);let r=J.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=fn.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=fn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=cn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,oi),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ra(e,s),d}else s.uniforms=fn.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=fn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=pr.uniform),ra(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=_i(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ta(e,t,n,r,i){let a=J.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ea(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function na(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ts.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ra(e,t){let n=J.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ia(e,t,n,r,i){t.isScene!==!0&&(t=tn),Y.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:R.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=cn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=J.get(r),y=k.state.lights;if(mt===!0&&(ht===!0||e!==pe)){let t=e===pe&&r.id===fe;pr.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==pr.numPlanes||v.numIntersection!==pr.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===_i(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?ta(r,t,i,s,h):ea(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,D=S.getUniforms(),O=v.uniforms;if(q.useProgram(S.program)&&(T=w=C=!0),r.id!==fe&&(fe=r.id,w=!0),C||pe!==e){q.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(G,`projectionMatrix`,e.projectionMatrix),D.setValue(G,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(G,_t.setFromMatrixPosition(e.matrixWorld)),on.logarithmicDepthBuffer&&D.setValue(G,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(G,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(G,`sunShadowMap`,y.state.sunShadowMap,Y),y.state.directionalShadowMap.length>0&&D.setValue(G,`directionalShadowMap`,y.state.directionalShadowMap,Y),y.state.spotShadowMap.length>0&&D.setValue(G,`spotShadowMap`,y.state.spotShadowMap,Y),y.state.pointShadowMap.length>0&&D.setValue(G,`pointShadowMap`,y.state.pointShadowMap,Y)),i.isSkinnedMesh){D.setOptional(G,i,`bindMatrix`),D.setOptional(G,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(G,`boneTexture`,e.boneTexture,Y))}i.isBatchedMesh&&(D.setOptional(G,i,`batchingTexture`),D.setValue(G,`batchingTexture`,i._matricesTexture,Y),D.setOptional(G,i,`batchingIdTexture`),D.setValue(G,`batchingIdTexture`,i._indirectTexture,Y),D.setOptional(G,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(G,`batchingColorTexture`,i._colorsTexture,Y));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&gr.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(G,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=ul()),w){if(D.setValue(G,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&aa(O,T),a&&r.fog===!0&&pn.refreshFogUniforms(O,a),pn.refreshMaterialUniforms(O,r,it,rt,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=E,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}ts.upload(G,na(v),O,Y)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ts.upload(G,na(v),O,Y),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(G,`center`,i.center),D.setValue(G,`modelViewMatrix`,i.modelViewMatrix),D.setValue(G,`normalMatrix`,i.normalMatrix),D.setValue(G,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ri.update(n,S),ri.bind(n,S)}}return S}function aa(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=J.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),J.get(e.texture).__webglTexture=t,J.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=J.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,ce=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=J.get(e);if(o.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(G.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),L.copy(e.scissor),ge=e.scissorTest,q.viewport(me),q.scissor(L),q.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)Y.setupRenderTarget(e);else if(o.__hasExternalTextures)Y.rebindTextures(e,J.get(e.texture).__webglTexture,J.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&J.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Y.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=J.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Y.useMultisampledRTT(e)===!1?J.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),L.copy(e.scissor),ge=e.scissorTest}else me.copy(H).multiplyScalar(it).floor(),L.copy(ct).multiplyScalar(it).floor(),ge=U;if(n!==0&&(r=re),q.bindFramebuffer(G.FRAMEBUFFER,r)&&q.drawBuffers(e,r),q.viewport(me),q.scissor(L),q.setScissorTest(ge),i){let r=J.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=J.get(e.textures[t]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=J.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function oa(e){let t=J.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=on.textureFormatReadable(e.format),t.__typeReadable=on.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=J.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){q.bindFramebuffer(G.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let u=oa(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&G.readPixels(t,n,r,i,ti.convert(c),ti.convert(l),a)}finally{let e=I===null?null:J.get(I).__webglFramebuffer;q.bindFramebuffer(G.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=J.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){q.bindFramebuffer(G.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let d=oa(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.bufferData(G.PIXEL_PACK_BUFFER,a.byteLength,G.STREAM_READ),G.readPixels(t,n,r,i,ti.convert(l),ti.convert(u),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let p=I===null?null:J.get(I).__webglFramebuffer;q.bindFramebuffer(G.FRAMEBUFFER,p);let m=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await pt(G,m,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,a),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(f),G.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Y.setTexture2D(e,0),G.copyTexSubImage2D(G.TEXTURE_2D,n,0,0,o,s,i,a),q.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ti.convert(t.format),_=ti.convert(t.type),v;t.isData3DTexture?(Y.setTexture3D(t,0),v=G.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Y.setTexture2DArray(t,0),v=G.TEXTURE_2D_ARRAY):(Y.setTexture2D(t,0),v=G.TEXTURE_2D),q.activeTexture(G.TEXTURE0),q.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,t.flipY),q.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),q.pixelStorei(G.UNPACK_ALIGNMENT,t.unpackAlignment);let y=q.getParameter(G.UNPACK_ROW_LENGTH),b=q.getParameter(G.UNPACK_IMAGE_HEIGHT),x=q.getParameter(G.UNPACK_SKIP_PIXELS),S=q.getParameter(G.UNPACK_SKIP_ROWS),C=q.getParameter(G.UNPACK_SKIP_IMAGES);q.pixelStorei(G.UNPACK_ROW_LENGTH,h.width),q.pixelStorei(G.UNPACK_IMAGE_HEIGHT,h.height),q.pixelStorei(G.UNPACK_SKIP_PIXELS,l),q.pixelStorei(G.UNPACK_SKIP_ROWS,u),q.pixelStorei(G.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=J.get(e),r=J.get(t),h=J.get(n.__renderTarget),g=J.get(r.__renderTarget);q.bindFramebuffer(G.READ_FRAMEBUFFER,h.__webglFramebuffer),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,J.get(e).__webglTexture,i,d+n),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,J.get(t).__webglTexture,a,m+n)),G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.DEPTH_BUFFER_BIT,G.NEAREST);q.bindFramebuffer(G.READ_FRAMEBUFFER,null),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||J.has(e)){let n=J.get(e),r=J.get(t);q.bindFramebuffer(G.READ_FRAMEBUFFER,oe),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,P);for(let e=0;e<c;e++)w?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,n.__webglTexture,i),T?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,r.__webglTexture,a),i===0?T?G.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):G.copyTexSubImage2D(v,a,f,p,l,u,o,s):G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.COLOR_BUFFER_BIT,G.NEAREST);q.bindFramebuffer(G.READ_FRAMEBUFFER,null),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?G.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h);q.pixelStorei(G.UNPACK_ROW_LENGTH,y),q.pixelStorei(G.UNPACK_IMAGE_HEIGHT,b),q.pixelStorei(G.UNPACK_SKIP_PIXELS,x),q.pixelStorei(G.UNPACK_SKIP_ROWS,S),q.pixelStorei(G.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&G.generateMipmap(v),q.unbindTexture()},this.initRenderTarget=function(e){J.get(e).__webglFramebuffer===void 0&&Y.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Y.setTextureCube(e,0):e.isData3DTexture?Y.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Y.setTexture2DArray(e,0):Y.setTexture2D(e,0),q.unbindTexture()},this.resetState=function(){ce=0,ue=0,I=null,q.reset(),ni.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return dt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=R._getDrawingBufferColorSpace(e),t.unpackColorSpace=R._getUnpackColorSpace()}},fl=64,pl=36,ml=12,hl=6.75,gl=3,_l=ml/fl,eu=25,tu=4e-4,nu=`
uniform sampler2D tAir;
vec2 airCell(vec2 c) { return texelFetch(tAir, ivec2(clamp(c, vec2(0.), vec2(63., 35.))), 0).xy; }
vec2 airAt(vec3 p) {
vec2 u = vec2(p.x / ${ml.toFixed(2)} + .5, (p.y - ${gl.toFixed(2)}) / ${hl.toFixed(2)} + .5);
if (u.x < 0. || u.x > 1. || u.y < 0. || u.y > 1.) return vec2(0.);
vec2 g = u * vec2(${fl}., ${pl}.) - .5, i = floor(g), f = g - i;
return mix(mix(airCell(i), airCell(i + vec2(1, 0)), f.x), mix(airCell(i + vec2(0, 1)), airCell(i + vec2(1, 1)), f.x), f.y);
}
`,ru=()=>new Float32Array(2304),iu=class{texture;vx=ru();vy=ru();nextX=ru();nextY=ru();pressure=ru();divergence=ru();offset=new Float32Array(9216);pointer=null;last={x:0,y:0};atRest=!0;constructor(){this.texture=new pe(this.offset,fl,pl,et,mt),this.texture.minFilter=this.texture.magFilter=k,this.texture.needsUpdate=!0}point(e,t){this.pointer||(this.last={x:e,y:t}),(this.pointer?.x!==e||this.pointer.y!==t)&&(this.pointer={x:e,y:t},this.atRest=!1)}release(){this.pointer=null}step(e){if(this.atRest)return;this.stir(e),this.carry(e),this.project();let t=Math.exp(-e*2.6),n=0;this.each(r=>{let i=this.offset[r*4]=(this.offset[r*4]+this.vx[r]*e)*t,a=this.offset[r*4+1]=(this.offset[r*4+1]+this.vy[r]*e)*t;n=Math.max(n,Math.abs(i),Math.abs(a),Math.abs(this.vx[r]),Math.abs(this.vy[r]))}),n<tu&&this.settle(),this.texture.needsUpdate=!0}settle(){for(let e of[this.vx,this.vy,this.pressure,this.offset])e.fill(0);this.atRest=!0}each(e){for(let t=1;t<35;t++)for(let n=1;n<63;n++)e(t*fl+n,n,t)}stir(e){if(!this.pointer)return;let t=(this.pointer.x-this.last.x)/e,n=(this.pointer.y-this.last.y)/e;this.last={...this.pointer};let r=Math.hypot(t,n);if(r<.05)return;let i=Math.min(1,eu/r);t*=i,n*=i;let a=(this.pointer.x/ml+.5)*fl,o=((this.pointer.y-gl)/hl+.5)*pl;this.each((e,r,i)=>{let s=(r-a)**2+(i-o)**2;if(s>49)return;let c=Math.exp(-s/6)*.5;this.vx[e]+=(t-this.vx[e])*c,this.vy[e]+=(n-this.vy[e])*c})}carry(e){let{vx:t,vy:n}=this,r=Math.exp(-e*1.4);this.each((i,a,o)=>{let s=Math.min(62.99,Math.max(0,a-t[i]*e/_l)),c=Math.min(34.99,Math.max(0,o-n[i]*e/_l)),l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u,p=u*fl+l,m=e=>(e[p]*(1-d)+e[p+1]*d)*(1-f)+(e[p+fl]*(1-d)+e[p+fl+1]*d)*f;this.nextX[i]=m(t)*r,this.nextY[i]=m(n)*r}),[this.vx,this.nextX]=[this.nextX,this.vx],[this.vy,this.nextY]=[this.nextY,this.vy]}project(){let{vx:e,vy:t,pressure:n,divergence:r}=this;this.each(i=>{r[i]=(e[i+1]-e[i-1]+t[i+fl]-t[i-fl])*.5,n[i]*=.6});for(let e=0;e<6;e++)this.each(e=>n[e]=(n[e-1]+n[e+1]+n[e-fl]+n[e+fl]-r[e])*.25);this.each(r=>{e[r]-=(n[r+1]-n[r-1])*.5,t[r]-=(n[r+fl]-n[r-fl])*.5})}},au=1.75,ou=.7,su=3.4,cu=.9,lu=.45,uu=1.15,du=[`turn`,`height`,`back`,`look`,`fov`,`shift`,`lift`,`pan`],fu=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function pu(e,t,n){let r=fu((n-ou)/su),i={...e};for(let n of du)i[n]+=(t[n]-e[n])*r;let a=Math.min(uu,e.look*lu);return i.look-=a*fu(n/cu)*(1-r),i}var mu=e=>e>4.1,hu=[`turn`,`sway`,`walk`,`assemble`,`climb`],gu=2.7,_u=.3,ed=.25,td=e=>(e*gu).toFixed(3),nd=`
void swing(inout vec3 p, inout vec3 n, vec3 joint, float angle) {
float s = sin(angle), c = cos(angle);
p -= joint;
p = vec3(p.x, p.y * c + p.z * s, p.z * c - p.y * s) + joint;
n = vec3(n.x, n.y * c + n.z * s, n.z * c - n.y * s);
}
void walk(inout vec3 p, inout vec3 n, float bone, float at) {
float side = p.x < 0. ? -1. : 1.;
at += side > 0. ? 0. : 3.14159;
float hip = .44 * sin(at), lift = max(cos(at), 0.);
if (bone > 2.5 && bone < 4.5) swing(p, n, vec3(0., ${td(.5)}, 0.), -.12 - .95 * lift * lift);
if (bone > .5 && bone < 4.5) swing(p, n, vec3(0., ${td(.92)}, 0.), hip + .04);
if (bone > 6.5) swing(p, n, vec3(0., ${td(1.13)}, 0.), .42 - .22 * sin(at));
if (bone > 4.5) swing(p, n, vec3(0., ${td(1.41)}, 0.), -.40 * sin(at));
p.y += .12 + ${td(.018)} * cos(2. * at);
}
`,rd={copies:5,apart:.62,step:.7},id=`
vec3 pixelled(vec3 p, float part, float bone, float size) {
float edge = ${_u} * size;
vec2 q = vec2(p.x, p.y - ${ed});
if (part < .5) {
vec2 line = floor((q + .02) / ${_u}) * ${_u}, kept = floor((q + .02) / edge) * edge;
if (bone < 1.5) p.x += kept.x - line.x;
else p.y += kept.y - line.y;
return p;
}
vec2 cell = floor(q / edge);
p.xy = (cell + .5) * edge + (q - (floor(q / ${_u}) + .5) * ${_u}) * size + vec2(0., ${ed});
p.z *= sqrt(size);
float h = h1(cell + 3.5), g = h1(cell.yx + 9.5);
float late = (8. - cell.x * size) / 16. * .75 + h * .35;
float loose = smoothstep(0., .25, late - .84 - .34 * sin(uT * .32));
return p + loose * vec3(-.3 - 1.1 * h, (g - .5 * smoothstep(0., 1.6, cell.y * edge)) * 1.9 + .12 * sin(uT * .9 + h * 20.), (h - .5) * 2.);
}
`,ad=e=>`abs(motion - ${hu.indexOf(e)}.) < .5`,od=`
void yaw(inout vec3 p, inout vec3 n, float angle) {
float s = sin(angle), c = cos(angle);
p.xz = vec2(p.x * c + p.z * s, p.z * c - p.x * s);
n.xz = vec2(n.x * c + n.z * s, n.z * c - n.x * s);
}
${nd}
${id}
vec3 posed(vec3 p, vec4 facing, float motion, float knob, float pick, out vec3 n, out float part, out float faint) {
part = floor((facing.w + .5) / 16.);
float bone = facing.w - part * 16.;
n = facing.xyz / 127.;
faint = 1.;
if (${ad(`turn`)}) {
yaw(p, n, bone > 1.5 ? uT * -.05 : .5 + uT * .16);
} else if (${ad(`sway`)}) {
yaw(p, n, .42 + .2 * sin(uT * .35));
} else if (${ad(`walk`)}) {
if (part > 2.5) {
yaw(p, n, uT * -.06);
} else {
float copy = part > 1.5 ? 1. + floor(pick * ${rd.copies}. * .9999) : 0.;
walk(p, n, bone, knob * 6.28319 - copy * ${rd.step});
p.z += 1. - copy * ${rd.apart};
if (copy > .5) faint = .8 * pow(.68, copy - 1.);
yaw(p, n, -1. + .2 * sin(uT * .22));
if (dot(n, n) < .01) p += (cameraPosition - p) * .04;
}
} else if (${ad(`assemble`)}) {
float fine = knob * 2., from = min(floor(fine), 1.);
vec3 a = pixelled(p, part, bone, exp2(2. - from)), b = pixelled(p, part, bone, exp2(1. - from));
p = mix(a, b, fine - from);
yaw(p, n, .24 + .12 * sin(uT * .3));
} else {
p.y += part > .5 ? .13 * sin(uT * 1.7) : .09 * sin(uT * .9 - bone * .6);
yaw(p, n, .6 + uT * .12);
}
return p;
}
`,sd=()=>Array.from({length:8},()=>1);function cd(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var ld=e=>e*18-117,ud=12.6,dd=12,fd=.02,pd=.011,md=.44,hd=.84,gd=.5,_d=20,ef=.12,tf=3,nf=.17,rf=.9,af=[.1,.2],of=99,sf=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function cf(e,t){let[n,r]=[e.x-t.x,e.z-t.z],i=n*n+r*r;if(i<1e-6)return 0;let a=t.x*n+t.z*r,o=t.x*t.x+t.z*t.z-ud*ud,s=(Math.sqrt(Math.max(0,a*a-i*o))-a)/i;return Math.atan2(t.x+n*s,-(t.z+r*s))*180/Math.PI}var lf=class{light;calm;supplies=[];dark=1/0;constructor(e,t){this.light=e,this.calm=t}cut(e=0){this.dark=e}get powered(){return this.dark<ef?14:Math.min(14,Math.max(0,(this.dark-tf)/nf))}get darkness(){let e=0;for(let{x:t}of this.light)e+=t;return Math.max(0,1-e/14/hd)}step(e,t,n,r,i){this.supplies.length!==i.length&&(this.supplies=i.map((e,r)=>({angle:cf(n[r],t),down:e,since:of}))),this.supplies.forEach((r,a)=>{i[a]!==r.down&&Object.assign(r,{down:i[a],since:0}),r.since+=e,r.since>(r.down?of:2)&&(r.angle=cf(n[a],t))}),this.dark+=e,this.light.forEach((t,n)=>{let i=1,a=0,o=0,s=0;for(let e=0;e<this.supplies.length;e++){let t=this.supplies[e],c=Math.abs(ld(n)-t.angle);i*=1-this.outage(t,c)*(1-sf((c-dd)/44));let l=1/(1+(c/_d)**4),u=r[e];a+=u.x*l,o+=Math.min(1,Math.max(0,u.z,(u.x-.75)*4))*l,s+=l}let c=this.supplyOf(n),l=fd+(hd+gd*a/s-fd)*i*c;t.x+=(l-t.x)*(1-Math.exp(-e*18));let u=this.dark-tf-n*nf,d=u>0&&u<rf?1-u/rf:0,f=Math.max(o/s,d)*i;t.y+=(f-t.y)*(1-Math.exp(-e*(d?18:2.5)))})}supplyOf(e){if(this.dark<ef)return 1.8;let t=this.dark-tf-e*nf;return t<0||t>af[0]&&t<af[1]?0:1}outage({down:e,since:t},n){let r=t-n*pd,i=r>0?e:!e;return!this.calm&&r>0&&r<md&&Math.sin(r*29)<-.2&&(i=!i),+i}},uf=32767,df=e=>Math.round(e/8*uf),ff=e=>e/uf*8;function pf(e,t){return e/t<.85?`tall`:t<480?`side`:`wide`}function mf({at:[e,t,n]},r){return r===`tall`?new F(t*2.35,3.6-e*1.95,n*.8):r===`side`?new F(e*2.5,3.35-t*2.5,n*.5):new F(e*2.7,3.35-t*1.95,n*1.7)}var hf=Math.PI*2,gf=(e,t)=>Math.floor(e()*t)/(t-1)-.5,_f=e=>e()-.5,ep={service(e){let t=()=>_f(e)*.92,n=()=>e()<.5?-.46:.46,r=e()<.16?[n(),n(),t()]:[n(),t(),t()],i=Math.floor(e()*3);return[r[i],r[(i+1)%3],r[(i+2)%3]]},store(e){let t=e()*hf;if(e()<.62){let n=e()<.6?.5:Math.sqrt(e())*.5;return[Math.cos(t)*n,gf(e,4)*.92,Math.sin(t)*n]}return[Math.cos(t)*.5,_f(e)*.92,Math.sin(t)*.5]},queue(e){let t=e()*hf;return[(e()<.7?gf(e,7):_f(e))*1.5,Math.cos(t)*.27,Math.sin(t)*.27]},client(e){let t=_f(e)*.04;return e()<.42?e()<.5?[e()<.5?-.4:.4,_f(e)*1.05,t]:[_f(e)*.8,e()<.5?-.525:.525,t]:[_f(e)*.64,e()<.75?gf(e,7)*.8:_f(e)*1.05,t]},device(e){let t=Math.floor(e()*3)-1,n=e()<.5?gf(e,6):_f(e);return[t*.36+_f(e)*.26,n,e()<.5?.14:-.14]},external(e){let t=e()*hf,n=Math.cos(t)*.48,r=Math.sin(t)*.48;return[[n,r,0],[0,n,r],[n,0,r]][Math.floor(e()*3)]}},tp=.5,np=Math.cos(tp),rp=Math.sin(tp),ip={service:.92,store:.92,queue:.54,client:1.05,device:1,external:0},ap={wide:1.22,tall:.9,side:.95},op=e=>ap[e];function sp(e,t,n,r){let i=e.nodes.map(e=>mf(e,t)),a=op(t),o=e.nodes.map(e=>ep[e.kind]);for(let e=0;e<r.length/4;e++){let t=e%o.length,[s,c,l]=o[t](n),u=i[t];r[e*4]=df(u.x+(s*np+l*rp)*a),r[e*4+1]=df(u.y+c*a),r[e*4+2]=df(u.z+(l*np-s*rp)*a)}}var[cp,lp]=[Math.cos(tp).toFixed(4),Math.sin(tp).toFixed(4)],up=`
uniform float uT, uLines, uWave, uPulse, uHolo, uBeamSteps, uStir, uRain, uFlash, uMains;
uniform vec4 uStrike, uBlaze, uTorch;
uniform vec3 uBlazeTint, uTorchAt;
uniform vec3 uGlow, uCool, uBeam, uWarm, uLightScale;
uniform vec4 uN[8];
uniform vec2 uLamps[14];
float h1(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float ns(vec2 p) {
vec2 i = floor(p), f = fract(p);
f = f * f * (3. - 2. * f);
return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
return ns(p) * .5 + ns(p * 2.03) * .25 + ns(p * 4.1) * .125 + ns(p * 8.3) * .0625;
}
const vec3 CENTRE = vec3(0., 2., 0.);
const vec3 OCULUS = vec3(0., 12.9, -1.5);
const float OCULUS_R = 5.6;
const vec3 MOONWARD = vec3(9.3, 8.2, 8.6);
vec3 amounts(vec3 stored) {
stored = clamp(stored, 0., 1.);
return stored * stored * stored * uLightScale;
}
float mains(vec3 p) {
return smoothstep(0., 1., uMains - clamp(atan(p.x, -p.z) / .314159 + 6.5, 0., 13.));
}
vec3 lampLight(vec3 p) {
float a = clamp(atan(p.x, -p.z) / .314159 + 6.5, 0., 13.);
int i = int(min(a, 12.));
vec2 near = mix(uLamps[i], uLamps[i + 1], smoothstep(.25, .75, a - float(i)));
vec2 all = (uLamps[3] + uLamps[5] + uLamps[8] + uLamps[10]) * .25;
vec2 l = mix(all, near, smoothstep(3., 9., length(p.xz)));
return uWarm * l.x * mix(vec3(1.), vec3(1.3, .66, .30), l.y);
}
vec3 skyLight(float a) { return mix(uCool, uBeam, smoothstep(.10, .45, a / uLightScale.x)) * a; }
vec3 lightFrom(vec3 a, vec3 p) { return skyLight(a.x) + lampLight(p) * a.y + uGlow * uHolo * a.z; }
const vec3 TORCH = vec3(1., .93, .80);
float cone(vec3 way) {
float c = dot(way, uTorch.xyz);
return uTorch.w * (.56 * smoothstep(.9915, .9985, c) + .40 * smoothstep(.9745, .9815, c) + .04 * smoothstep(.76, .975, c));
}
`,dp=`
uniform vec3 uMid[8], uBulk[8];
uniform int uStand;
vec3 facing(vec3 v) { return vec3(v.x * ${cp} - v.z * ${lp}, v.y, v.x * ${lp} + v.z * ${cp}); }
float past(vec3 p, vec3 to, float d2) {
float a = 1., per = 1. / d2;
for (int k = 0; k < 8; k++) {
if (k >= uStand) break;
vec3 off = uMid[k] - p;
float t = clamp(dot(off, to) * per, 0., .98);
vec3 q = (off - to * t) * uBulk[k];
q *= q;
float soft = .05 + .42 * t;
a *= smoothstep(1. - soft, 1. + soft, sqrt(sqrt(dot(q, q))));
}
return a;
}
`,fp=`
${up}
vec3 fog(vec3 c, vec3 p, vec3 eye) {
float far = max(length(p - eye) - 9., 0.);
float air = 1. - exp(-far * mix(.075, .035, smoothstep(0., 9., p.y)));
return mix(c, uCool * .022, air);
}
${dp}
vec3 blaze(vec3 p, vec3 n) {
if (uBlaze.w < .004) return vec3(0.);
vec3 to = uBlaze.xyz - p;
float d2 = dot(to, to), a = max(dot(n, to) / sqrt(d2), 0.) * uBlaze.w * 74. / (d2 + 26.);
return a < .003 ? vec3(0.) : uBlazeTint * a * mix(.12, 1., past(facing(p), facing(to), d2));
}
vec3 torch(vec3 p, vec3 n) {
if (uTorch.w < .004) return vec3(0.);
vec3 to = uTorchAt - p;
float d2 = dot(to, to), d = sqrt(d2), a = max(dot(n, to) / d, 0.) * cone(-to / d) * 4300. / (d2 + 290.);
return a < .003 ? vec3(0.) : TORCH * a * mix(.05, 1., past(facing(p), facing(to), d2));
}
uniform vec4 uPlan;
float drawing(vec3 p) {
if (uPlan.w < .01) return -1.;
float d = length(p - uPlan.xyz), rim = min(uPlan.w * .11, .7);
if (d > uPlan.w + rim) return -1.;
vec3 tile = floor(vec3(length(p.xz) * 4., p.y * 4., atan(p.x, -p.z) / ${(Math.PI/100).toFixed(5)}));
return uPlan.w - d + (h1(tile.xy + tile.z * 7.) * 2. - 1.) * rim;
}
float ruled(float x, float bold) {
float w = fwidth(x) * .75, near = abs(fract(x + .5) - .5), far = abs(fract(x / bold + .5) - .5) * bold;
return (1. - smoothstep(w * .4, w * 1.6, near)) * smoothstep(.5, .12, w) * .35 + (1. - smoothstep(w * .6, w * 2., far));
}
vec4 paper(vec3 p, vec3 n, float inside) {
float r = length(p.xz), a = atan(p.x, -p.z);
vec3 out_ = vec3(p.x, 0., p.z) / max(r, .01);
float ring = smoothstep(.25, .6, 1. - pow(dot(n, out_), 2.)), storey = smoothstep(.25, .6, 1. - n.y * n.y);
float spoke = smoothstep(.25, .6, 1. - pow(dot(n, vec3(-out_.z, 0., out_.x)), 2.)) * smoothstep(.8, 2.4, r);
float grid = max(max(ruled(r * 2., 4.) * ring, ruled(p.y * 2., 4.) * storey), ruled(a / ${(Math.PI/100).toFixed(5)}, 5.) * spoke);
float hand = atan(uPlan.x, -uPlan.z), turn = abs(a - hand);
turn = min(turn, 6.28319 - turn) * r;
float w = max(fwidth(p.x) + fwidth(p.y) + fwidth(p.z), .004) * .7;
float level = abs(n.y) > .7 ? abs(r - length(uPlan.xz)) : abs(p.y - uPlan.y);
float along = abs(n.y) > .7 ? r : p.y;
float dash = step(.12, abs(fract(along * .8) - .5)), dash2 = step(.12, abs(fract(a * r * .8) - .5));
float centre = max(smoothstep(w * 1.6, w * .6, turn) * dash, smoothstep(w * 1.6, w * .6, level) * dash2);
float facing = abs(dot(n, normalize(cameraPosition - p)));
vec3 c = vec3(.006, .016, .042) * (.55 + .75 * facing) + vec3(.05, .12, .30) * grid * .55 + vec3(.55, .80, 1.) * centre * .7;
c += vec3(.10, .22, .52) * smoothstep(min(uPlan.w * .10, .6), 0., inside) * .55;
return vec4(c, 1.2);
}
float band(float d) {
float a = smoothstep(uWave - 1.6, uWave, d) * step(d, uWave) * step(uWave, 50.);
float b = smoothstep(uPulse - 1.1, uPulse, d) * step(d, uPulse) * smoothstep(34., 4., uPulse);
return a * 1.2 + b * .35;
}
`,pp=`
float moonAt(vec3 p) {
vec2 q = p.xz - OCULUS.xz + MOONWARD.xz / MOONWARD.y * (OCULUS.y - p.y);
float edge = smoothstep(OCULUS_R, OCULUS_R - .5, length(q));
vec2 g = abs(vec2(mod(q.x, 2.2), mod(q.y + 1.5, 3.)) - vec2(1.1, 1.5));
return edge * smoothstep(.16, .42, g.x) * smoothstep(.16, .42, g.y);
}
`,mp=`
${up}
${dp}
${pp}
float beam(vec3 eye, vec3 ray, float far) {
vec2 k = MOONWARD.xz / MOONWARD.y;
vec2 o = eye.xz - OCULUS.xz + k * (OCULUS.y - eye.y), d = ray.xz - k * ray.y;
float a = dot(d, d), b = dot(o, d), c = dot(o, o) - OCULUS_R * OCULUS_R, h = b * b - a * c;
if (h <= 0.) return 0.;
h = sqrt(h);
float from = max((-b - h) / a, 0.), to = min((-b + h) / a, far);
if (to <= from) return 0.;
if (uBeamSteps < 1.) return (to - from) * .5;
float dt = (to - from) / uBeamSteps, sum = 0.;
float t = from + dt * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + floor(uT * 24.)) * 43758.5);
for (float i = 0.; i < uBeamSteps; i++, t += dt) sum += moonAt(eye + ray * t);
return sum * dt;
}
vec3 blazing(vec3 eye, vec3 r, float l) {
if (uBlaze.w < .004) return vec3(0.);
float at = dot(uBlaze.xyz - eye, r), off = max(length(uBlaze.xyz - eye - r * at), .22);
float from = atan(-at / off), to = atan((l - at) / off), seen = .66;
if (uBeamSteps >= 1.) {
float step_ = 1. / uBeamSteps;
float x = step_ * fract(sin(dot(gl_FragCoord.xy, vec2(39.346, 11.135)) + floor(uT * 24.)) * 43758.5);
seen = 0.;
vec3 here = facing(eye + r * at), along = facing(r) * off, light = facing(uBlaze.xyz);
for (float i = 0.; i < uBeamSteps; i++, x += step_) {
vec3 p = here + along * tan(mix(from, to, x)), way = light - p;
seen += past(p, way, max(dot(way, way), .01)) * step_;
}
}
return uBlazeTint * uBlaze.w * (to - from) * pow(off, -.55) * seen * seen * (.076 + .028 * uRain);
}
vec3 torchlight(vec3 eye, vec3 r, float l) {
if (uTorch.w < .004) return vec3(0.);
float steps = max(uBeamSteps, 5.), sum = 0.;
float x = fract(sin(dot(gl_FragCoord.xy, vec2(21.317, 47.853)) + floor(uT * 24.)) * 43758.5);
for (float i = 0.; i < steps; i++) {
float t = (i + x) / steps, far = l * t * t;
vec3 p = eye + r * far, to = uTorchAt - p;
float d2 = max(dot(to, to), .01), light = cone(-to / sqrt(d2));
if (light > .01) sum += light * past(facing(p), facing(to), d2) * 2. * t / (d2 + 9.);
}
return TORCH * sum * l / steps * .42;
}
vec3 airLight(vec3 eye, vec3 r, float l) {
vec3 c = uBeam * beam(eye, r, l) * .018;
vec3 m = vec3(clamp(eye.x + r.x * 12., -3., 3.), 3.3, 0.) - eye;
float along = dot(m, r), away = max(length(m - r * along), .5);
c += uGlow * uHolo * (atan((l - along) / away) + atan(along / away)) / away * .017;
c += blazing(eye, r, l) + torchlight(eye, r, l);
vec3 p = eye + r * l;
float mist = exp(-max(p.y, 0.) * 1.1) * smoothstep(9., 3., length(p.xz)) * fbm(p.xz * .5 + vec2(uT * .05, uT * .03));
return c + (uCool * .012 + uGlow * uHolo * .010) * mist * (1. + 1.6 * uRain);
}
`,hp=`
attribute vec2 aLight;
varying vec3 vP, vN;
varying vec2 vL;
void main() {
vP = position;
vN = normal;
vL = aLight;
gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
}
`,gp=`
uniform sampler2D tCool, tWarm, tHolo;
uniform sampler2D tConcrete;
varying vec3 vP, vN;
varying vec2 vL;
vec3 bakedAt(vec2 uv) { return amounts(vec3(texture2D(tCool, uv).r, texture2D(tWarm, uv).r, texture2D(tHolo, uv).r)); }
float tilt(vec3 flat_, vec3 bumped, vec3 to) {
to = normalize(to);
return clamp((max(dot(bumped, to), 0.) + .22) / (max(dot(flat_, to), 0.) + .22), .3, 2.2);
}
vec3 lampNear(vec3 p) {
float a = atan(p.x, -p.z), s = .314159;
a = (floor(a / s) + .5) * s;
return vec3(12.1 * sin(a), .4, -12.1 * cos(a));
}
vec2 across(vec3 p, vec3 n, out vec3 u, out vec3 v) {
if (abs(n.y) > .7) { u = vec3(1., 0., 0.); v = vec3(0., 0., 1.); return p.xz; }
u = normalize(cross(vec3(0., 1., 0.), n));
v = cross(n, u);
return vec2(dot(p, u), p.y / max(v.y, .3));
}
const float CAUSTICS = .9;
vec3 caustics(vec3 p, vec3 n) {
if (uBeamSteps < 1.) return vec3(0.);
vec3 to = vec3(p.x, 0., p.z);
to = to * min(3.5 / max(length(to), .01), 1.) - p;
float far = length(to);
float reach = max(dot(n, to / far), 0.) * smoothstep(9., 1.5, p.y) * smoothstep(17., 6., far);
if (reach < .01) return vec3(0.);
vec2 q = vec2(atan(p.x, -p.z) * 11., p.y * .8) * mix(1.5, .8, smoothstep(0., 8., p.y));
if (n.y < -.7) q = p.xz * 1.3;
q += (vec2(ns(q * .7 + uT * .11), ns(q * .7 - uT * .13)) - .5) * 1.4;
float a = abs(ns(q + uT * vec2(.16, .22)) - ns(q * 1.07 + 7.3 - uT * vec2(.19, .12)));
float net = pow(1. - a, 14.) + .5 * pow(1. - a, 4.);
return (uGlow * uHolo + uCool * .25) * net * reach * (1. + uStir * 1.5);
}
vec3 struck(vec3 p, vec3 n) {
if (uFlash < .01) return vec3(0.);
vec3 to = vec3(uStrike.x, 8.9, uStrike.z) - p;
float d = length(to), a = max(dot(n, to / d), 0.) * 260. / (d * d + 12.);
if (p.y < 7.6) a *= smoothstep(.12, .5, abs(length(p.xz + to.xz * (7.6 - p.y) / to.y) - 3.6));
return vec3(.72, .85, 1.) * uFlash * a;
}
vec3 relit(vec3 stored, vec3 n, vec3 bumped) {
stored.x *= tilt(n, bumped, OCULUS - vP);
stored.y *= tilt(n, bumped, lampNear(vP) - vP);
stored.z *= tilt(n, bumped, vec3(clamp(vP.x, -3., 3.), 3., 0.) - vP);
return lightFrom(stored, vP) + struck(vP, bumped);
}
`,_p=`
uniform float uRise[8];
float sunk(int k, float homeY, float tall) {
return (homeY + tall * .5 + .1) * (1. - smoothstep(.22, 1., uRise[k]));
}
`,em=`
vec3 working(float busy) {
return mix(vec3(.62, .76, 1.), vec3(1., .74, .44), smoothstep(.6, .98, busy));
}
`,tm=`
varying vec4 vC;
void main() {
float a = smoothstep(.5, .12, length(gl_PointCoord - .5));
gl_FragColor = vec4(vC.rgb, 1.) * vC.a * a;
}
`,nm=`
varying vec4 vC;
void main() {
vec2 q = gl_PointCoord - .5;
float r = length(q);
if (r > .5) discard;
gl_FragColor = vec4(vC.rgb * (1.1 - r * .9 - q.y * .35), smoothstep(.5, .38, r));
}
`,$=(e,t)=>Array.from({length:e},(e,n)=>t(n));function rm(){return{uT:{value:0},uLines:{value:0},uWave:{value:0},uPulse:{value:99},uCool:{value:new F},uBeam:{value:new F},uWarm:{value:new F},uHolo:{value:0},uGlow:{value:new F(.75,.88,1)},uLightScale:{value:new F(1,1,1)},uBeamSteps:{value:10},uStir:{value:0},uRain:{value:0},uFlash:{value:0},uStrike:{value:new z},uBlaze:{value:new z},uBlazeTint:{value:new F(1,.58,.24)},uTorch:{value:new z(0,0,-1,0)},uTorchAt:{value:new F},uPlan:{value:new z(0,0,0,0)},uMid:{value:$(8,()=>new F)},uStand:{value:0},uBulk:{value:$(8,()=>new F)},uN:{value:$(8,()=>new z)},uC:{value:$(8,()=>new F)},uRise:{value:$(8,()=>1)},uKept:{value:$(8,()=>new F(0,0,1))},uAside:{value:$(8,()=>new z)},uCopy:{value:$(8,()=>new z)},uLost:{value:$(8,()=>new U)},uCable:{value:$(8,()=>0)},uBefore:{value:$(8,()=>new F)},uAfter:{value:$(8,()=>new F)},uBreak:{value:$(8,()=>new F)},uTall:{value:$(8,()=>0)},uLit:{value:$(8,()=>1)},uOpen:{value:$(8,()=>0)},uMains:{value:14},uLamps:{value:$(14,()=>new U(1,0))},uAway:{value:0},uShown:{value:0},uMotion:{value:new U},uEmber:{value:new U(-1,-1)},uKnob:{value:new U},uSwap:{value:0},uParts:{value:sd()},uTower:{value:0},uCount:{value:1},uMix:{value:1},uForm:{value:0},uPx:{value:1}}}var im={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendEquation:100},am=[.16,.52,.32],om=`
${up}
${pp}
${nu}
uniform vec3 uC[8];
uniform float uPx, uCount, uMix, uAway;
attribute vec2 aKind;
varying vec4 vC;
void main() {
float s = aKind.y, own = fract(s * 71.7), sink = uT * (.03 + .04 * own);
vec3 p = position, red = vec3(0.);
float there = 1.;
if (aKind.x < .5) {
p.x += sin(uT * .13 + p.z) * .5;
p.y = mod(p.y - sink, 10.);
} else if (aKind.x < 1.5) {
p.y = 2. + mod(p.y - sink, 10.5);
p.xz += OCULUS.xz - MOONWARD.xz / MOONWARD.y * (OCULUS.y - p.y);
p.xz += vec2(sin(uT * .11 + s * 40.), cos(uT * .09 + s * 70.)) * .35;
} else {
int k = int(min(s * uCount, uCount - 1.));
float turn = uT * .12 * (own - .5), down = uN[k].y;
p.xz = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * p.xz;
if (own > .66) p = vec3(p.x * .45, .6 - mod(uT * .22 + own * 30., uC[k].y + .5), p.z * .45);
p += uC[k];
red = vec3(3.2, .62, .22) * down * (.6 + .4 * sin(uT * 2.3 + s * 90.));
there = smoothstep(.6, 1., uMix) * smoothstep(.3, 0., uAway);
}
float reach = cameraPosition.z / max(cameraPosition.z - p.z, .5);
vec2 push = airAt(mix(cameraPosition, p, reach)) / clamp(reach, .4, 3.);
p.xy += push * 1.6;
vec4 mv = viewMatrix * vec4(p, 1.);
gl_Position = projectionMatrix * mv;
float size = .020 + .050 * own * own * own;
gl_PointSize = max(1.5, size * (1. + .5 * step(.1, red.x)) * uPx / -mv.z);
float flash = pow(.5 + .5 * sin(uT * (.5 + 1.6 * own) + s * 200.), 5.) + min(length(push) * 4., 1.6);
vec3 light = uCool * .06 + uBeam * moonAt(p) * (.45 + 2.2 * flash) + uGlow * uHolo * .25 * flash * step(1.5, aKind.x) + red;
if (uTorch.w > .004) {
vec3 to = uTorchAt - p;
float d2 = dot(to, to);
light += TORCH * cone(-to / sqrt(d2)) * (.35 + 1.8 * flash) * 60. / (d2 + 30.);
}
vC = vec4(light, there * smoothstep(8., 40., uWave) * smoothstep(1., 4., -mv.z));
}
`;function sm(e){let t=cd(11),n=new Float32Array(e*3),r=new Float32Array(e*2);for(let i=0;i<e;i++){let a=(i+.5)/e,o=a<am[0]?0:a<am[0]+am[1]?1:2,s=t()*Math.PI*2,c=o===1?Math.sqrt(t())*5.5:.35+t()*.95,l=o===0?[(t()-.5)*20,t()*10,11-t()*22]:[Math.cos(s)*c,o===1?t()*10.5:(t()-.5)*1.7,Math.sin(s)*c];n.set(l,i*3),r.set([o,t()],i*2)}return{position:n,kind:r}}function cm(e,t,n){let{position:r,kind:i}=sm(n),a=new L;a.setAttribute(`position`,new H(r,3)),a.setAttribute(`aKind`,new H(i,2));let o=new V({...im,uniforms:{...e,tAir:{value:t.texture}},vertexShader:om,fragmentShader:tm}),s=new ne(a,o);return s.frustumCulled=!1,s}var lm=.28,um=13,dm=40;function fm(e,t,n,r=1){let i=Math.max(e.tall*1.55,e.wide*1.25/n)*r/(2*Math.tan(dm*Math.PI/360))+e.wide/2,a=tp+um*Math.PI/180,[o,s]=[e.x+Math.sin(a)*i,e.z+Math.cos(a)*i],c=e.y+e.tall*.22,l=s/(s-e.z);return{turn:Math.atan2(o,s)*180/Math.PI,height:c,back:Math.hypot(o,s),look:c+(e.y-c)*l,fov:dm,shift:t===`side`?.08:0,lift:.08,pan:o+(e.x-o)*l}}var pm=`
const vec2 OWN = vec2(${Math.cos(tp).toFixed(5)}, ${Math.sin(tp).toFixed(5)});
vec3 own(vec3 p) { return vec3(p.x * OWN.x - p.z * OWN.y, p.y, p.x * OWN.y + p.z * OWN.x); }
`,mm=.1,hm=.05,gm=.3,_m=1.1,eh=e=>1+mm*Math.max(e-1,0);function th(e,t,n){let r=t-e,i=n/_m*Math.max(1,Math.abs(r));return Math.abs(r)<=i?t:e+Math.sign(r)*i}function nh(e,t){let n=Math.floor(t),r=t-n,i=r*r*(3-2*r),a=n+i,o=eh(a)/a,s=e<n?1:i,c=e<n?0:gm*Math.sin(Math.PI*r),l=hm*Math.min(a-1,1);return[-.5+o*(e+s/2)+c,Math.max(o*s-l,0)]}function rh(e,t){let n=0;for(let r=2;r<=t;r++)e*(61+37*r)%1<1/r&&(n=r-1);return n}var ih=`
vec2 storey(float i, float w) {
float whole = floor(w), t = w - whole;
float grown = t * t * (3. - 2. * t);
float all = whole + grown;
float tall = 1. + ${mm} * (all - 1.);
float each = tall / all;
float own = i < whole ? 1. : grown;
float lift = i < whole ? 0. : ${gm} * sin(3.14159 * t);
float gap = ${hm} * min(all - 1., 1.);
return vec2(-.5 + each * (i + own * .5) + lift, max(each * own - gap, 0.));
}
float instanceOf(float seed, float n) {
float mine = 0.;
for (float m = 2.; m <= n; m++) if (fract(seed * (61. + 37. * m)) < 1. / m) mine = m - 1.;
return mine;
}
`,ah=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},oh=.7;function sh({down:e,standby:t},n,r,i){if(!Number.isFinite(e))return 0;let a=r<1&&e<=0?1-ah((r-oh)/.30000000000000004):ah((n-.15)/.45);return t>0?a*(1-ah(i*2)):a}function ch(e){return e.down>0?Math.max(0,1-e.down/q(e)):1}function lh(e,t){let n=q(e)-e.down;return e.instances+(t-e.instances)*ah(n/_m)}var uh=`
${up}
${ih}
attribute float aOwner, aLevel, aInstance;
attribute vec4 aPatch, aBody;
uniform vec3 uC[8], uKept[8];
uniform float uMix, uForm, uAway, uTall[8], uCable[8];
varying vec3 vP, vN, vAt;
varying vec4 vPatch, vSeen;
${pm}
void main() {
int k = int(aOwner + .5);
vec3 kept = uKept[k];
vec2 place = storey(aInstance, kept.z);
float later = aInstance - floor(kept.z), seen = later < 0. ? 1. : later < 1. ? fract(kept.z) : 0.;
seen *= kept.x * smoothstep(.25, 0., uCable[k]) * smoothstep(.8, 1., uForm) * smoothstep(.8, 1., uMix) * smoothstep(.2, 0., uAway);
vP = uC[k] + vec3(position.x, place.x * uTall[k] + position.y * place.y, position.z);
vN = normal;
vAt = own(vec3(position.x, position.y * place.y, position.z));
vPatch = aPatch * vec4(1., abs(normal.y) < .5 ? place.y : 1., 1., abs(normal.y) < .5 ? place.y : 1.);
float tall = 1. + .1 * max(kept.z - 1., 0.);
vSeen = vec4(seen, kept.y, (place.x + .5 + (aLevel - .5) * place.y) / tall, aBody.w);
gl_Position = seen > .004 ? projectionMatrix * viewMatrix * vec4(vP, 1.) : vec4(2., 2., 2., 1.);
}
`,dh=`
${up}
varying vec3 vP, vN, vAt;
varying vec4 vPatch, vSeen;
void main() {
vec3 n = normalize(vN);
float facing = dot(n, normalize(cameraPosition - vP)), side = abs(facing);
float inside = min(vPatch.z - abs(vPatch.x), vPatch.w - abs(vPatch.y));
float line = smoothstep(1.5, .5, inside / max(fwidth(inside), 1e-4));
float turns = smoothstep(1.6, .6, side / max(fwidth(side), 1e-4)) * step(8., vPatch.z);
float along = vSeen.w > .5 && vSeen.w < 1.5 ? atan(vAt.z, vAt.x) * .5
: vSeen.w > 1.5 ? atan(vAt.z, vAt.y) * .27 : dot(vAt, vec3(1.));
float dash = mix(smoothstep(.40, .60, abs(fract(along / .11) - .5) * 2.), 1., turns * .5);
float height = vSeen.z, share = vSeen.y, wide = max(fwidth(height), .002);
float done = smoothstep(-wide, wide, share - height);
line = max(line, turns) * mix(.42 * dash, 1.25, done);
float wall = 1. - pow(abs(n.y), 8.);
float now = exp(-pow((height - share) / (wide * 1.3), 2.)) * step(.004, share) * step(share, .996);
float layer = smoothstep(1.4, .4, abs(fract(height * 12.) - .5) / (wide * 12.)) * done;
float light = line + wall * (now * 1.7 + layer * .10 + done * .022);
light *= mix(.45, 1., step(0., facing)) * vSeen.x * step(0., vP.y);
gl_FragColor = vec4(mix(vec3(.46, .70, 1.), vec3(.80, .92, 1.), done) * light, light);
}
`,fh=class{mesh;constructor(e){this.mesh=new l(new L,new V({...im,uniforms:e,vertexShader:uh,fragmentShader:dh,side:2,forceSinglePass:!0})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=2}},ph={service:0,store:1,queue:2},mh=9;function hh(e,t,n,r=0){return{geometry:new _e(e,t,n),patch:(r,i)=>Math.abs(i.x)>.5?[r.z,r.y,n/2,t/2]:Math.abs(i.y)>.5?[r.x,r.z,e/2,n/2]:[r.x,r.y,e/2,t/2],level:e=>e.y/t+.5,offset:r,half:[e/2,t/2,n/2]}}function gh(e,t,n=!1){return{geometry:new I(e,e,t,48),patch:(n,r)=>Math.abs(r.y)>.5?[Math.hypot(n.x,n.z),0,e,mh]:[0,n.y,mh,t/2],level:r=>(n?-r.x/(2*e):r.y/t)+.5,half:n?[t/2,e,e]:[e,t/2,e]}}var _h={service:()=>[hh(.9,.9,.9)],store:()=>[gh(.485,.9)],queue:()=>[gh(.255,1.5,!0)],client:()=>[hh(.79,1.04,.03)],device:()=>[-.36,0,.36].map(e=>hh(.25,.98,.26,e)),external:()=>[]},eg=`
${up}
${_p}
${ih}
attribute float aOwner, aLevel, aInstance;
attribute vec4 aPatch, aBody;
uniform vec3 uC[8];
uniform vec4 uAside[8], uCopy[8];
uniform float uMix, uForm, uAway, uLit[8], uTall[8], uCable[8], uOpen[8];
varying vec3 vP, vN, vAt, vEye;
varying vec4 vPatch, vState, vBody;
varying float vLevel, vShow, vOpen, vId, vKept;
${pm}
void main() {
int k = int(aOwner + .5);
vec4 s = uN[k];
vec2 place = storey(aInstance, s.w);
float later = aInstance - floor(s.w);
float there = later < 0. ? 1. : later < 1. ? smoothstep(.8, 1., fract(s.w)) : 0.;
there *= smoothstep(.25, 0., uCable[k]);
vP = uC[k] + vec3(position.x, place.x * uTall[k] + position.y * place.y, position.z);
vP.y -= sunk(k, uC[k].y, uTall[k]);
vN = normal;
vAt = own(vec3(position.x, position.y * place.y, position.z));
vEye = own(cameraPosition - uC[k] - vec3(0., place.x * uTall[k] - sunk(k, uC[k].y, uTall[k]), 0.));
vBody = aBody * vec4(1., place.y, 1., 1.);
vOpen = aBody.w < 0. ? 0. : uOpen[k];
vId = aOwner * 9. + aInstance;
vPatch = aPatch * vec4(1., abs(normal.y) < .5 ? place.y : 1., 1., abs(normal.y) < .5 ? place.y : 1.);
vState = vec4(s.xyz, max(uLit[k], max(s.y, s.z)));
vLevel = aLevel;
vKept = 1. - uAside[k].w * uCopy[k].w;
vShow = there * smoothstep(.8, 1., uForm) * smoothstep(.8, 1., uMix) * (1. - smoothstep(0., .3, s.y)) * smoothstep(.2, 0., uAway);
gl_Position = there > 0. ? projectionMatrix * viewMatrix * vec4(vP, 1.) : vec4(2., 2., 2., 1.);
}
`,tg=`
${up}
${em}

vec4 insides(vec3 o, vec3 d, vec3 half_, float kind, vec4 state, float id, vec3 tint, float pixel) {
vec3 n = max(floor(2. * half_ / 0.118), 1.);
vec3 cell = 2. * half_ / n;
float most = min(cell.x, min(cell.y, cell.z)) * .5;
float line = kind > 1.5 ? uT * .12 * (1. - state.x * .7) : 0.;
vec3 g = (o + half_) / cell;
g.x -= line / cell.x;
d += step(abs(d), vec3(1e-5)) * 2e-5;
vec3 dir = d / cell, at = floor(g + dir * 1e-3);
vec3 side = step(0., dir), way = side * 2. - 1.;
vec3 next = (at + side - g) / dir, each = way / dir;
vec3 sum = vec3(0.);
float left = 1.;
for (int i = 0; i < 30; i++) {
vec3 middle = (at + .5) * cell - half_ + vec3(line, 0., 0.);
if (any(greaterThan(abs(middle.yz), half_.yz)) || abs(middle.x) > half_.x + cell.x) break;
float round = kind < .5 ? 0. : kind < 1.5 ? length(middle.xz) / half_.x : length(middle.yz) / half_.y;
if (round < .92 && abs(middle.x) < half_.x) {
vec2 key = vec2(at.x * 7.13 + at.z * 3.7 + id * 11.9, at.y * 5.31 + at.z * 1.9);
float luck = h1(key), other = h1(key + 41.7);
float pace = uT * (.35 + .5 * other) + luck * 9., done = fract(pace);
float works, grown, flash;
if (kind < .5) {
works = smoothstep(luck - .03, luck + .03, state.x * 1.04 - .02);
grown = mix(.34, .82, done);
flash = smoothstep(.86, .97, done) * smoothstep(1., .97, done);
} else if (kind < 1.5) {
works = smoothstep(0., .1, state.x + .06 - (middle.y / half_.y * .5 + .5));
grown = .62;
flash = step(h1(key + floor(pace)), state.x * .5) * smoothstep(.5, 0., done);
} else {
works = smoothstep(0., .08, state.x + .02 - (.5 - middle.x / half_.x * .5) + (luck - .5) * .1);
grown = .74;
flash = 0.;
}
float r = most * mix(.13, grown, works);
vec3 to = middle - o;
float t = dot(to, d);
float off = length(to - d * t), over = off / r;
float cover = smoothstep(r + pixel, r - pixel, off) * step(0., t);
float deep = exp(-t * 1.1);
float core = kind < .5 ? .12 + .88 * done * done : kind < 1.5 ? .22 : .5;
vec3 light = tint * works * core + tint * flash * 3.5;
sum += left * light * deep * .10 * pow(max(1. - off / most, 0.), 2.) * step(0., t);
if (cover > 0.) {
float edge = pow(min(over, 1.), 5.);
vec3 up = normalize(o + d * (t - sqrt(max(r * r - off * off, 0.))) - middle);
float shine = pow(max(dot(up, normalize(vec3(-.45, .75, .50))), 0.), 24.);
vec3 bead = tint * (.03 + .42 * edge) + uCool * (.10 * shine + .05 * edge * max(up.y, 0.));
bead += light * exp(-over * over * 3.2) * 1.25;
bead = mix(tint * .10, bead, works);
float veil = cover * mix(.25, .92, works);
sum += left * veil * bead * deep;
left *= 1. - veil;
if (left < .02) break;
}
}
vec3 pick = step(next, min(next.yzx, next.zxy));
pick = pick.x > 0. ? vec3(1., 0., 0.) : pick.y > 0. ? vec3(0., 1., 0.) : vec3(0., 0., 1.);
at += pick * way;
next += pick * each;
}
return vec4(sum, 1. - left);
}

uniform float uPx;
varying vec3 vP, vN, vAt, vEye;
varying vec4 vPatch, vState, vBody;
varying float vLevel, vShow, vOpen, vId, vKept;
vec3 overhead(vec3 p, vec3 r) {
if (r.y < .02) return vec3(0.);
float sky = smoothstep(OCULUS_R, OCULUS_R - 1.5, length(p.xz + r.xz * (OCULUS.y - p.y) / r.y - OCULUS.xz));
float ring = length(p.xz + r.xz * (7.6 - p.y) / r.y);
float lit = smoothstep(.12, 0., abs(ring - 3.6) - .22) + smoothstep(.1, 0., abs(ring - 1.87) - .1);
return uCool * sky * .30 + uGlow * uHolo * lit * 1.5;
}
void main() {
if (vShow < .01 || vP.y < 0.) discard;
vec3 n = normalize(vN), v = normalize(cameraPosition - vP);
float side = dot(n, v), front = step(0., side);
n *= sign(side);
float fresnel = .05 + .95 * pow(1. - abs(side), 4.);
vec3 skin = mix(vec3(.62, .78, 1.), vec3(1., .55, .16), vState.z);
vec3 fill = mix(working(vState.x), skin, vState.z);
vec3 r = reflect(-v, n);
vec3 c = (overhead(vP, r) + uWarm * pow(1. - abs(r.y), 12.) * .12 + uCool * .03) * fresnel;
float inside = min(vPatch.z - abs(vPatch.x), vPatch.w - abs(vPatch.y));
float edge = 1. - smoothstep(0., max(fwidth(inside) * 1.5, .010), inside);
c += skin * edge * mix(.12, .75, front);
float full = clamp(vState.x, 0., 1.);
float depth = clamp(full - vLevel, 0., 1.);
float body = step(vLevel, full) * mix(.20, .05, smoothstep(0., .8, depth));
body *= 1. - .8 * vOpen;
float line = .45 * (vBody.w > .5 && vBody.w < 1.5 ? 1. : 1. - vOpen);
c += fill * (body + smoothstep(.018, 0., abs(vLevel - full)) * line * step(.01, full)) * mix(.4, 1., front);
float empty = vKept < .98 ? smoothstep(-.03, .03, vLevel - vKept) : 0.;
c *= mix(.14, 1., vState.w) * (1. - .82 * empty);
float solid = mix(.25, .5, front) * (1. - .7 * empty);
if (vOpen > .01 && front > .5) {
vec3 sight = vAt - vEye;
float away = length(sight);
vec4 jobs = insides(vAt, sight / away, vBody.xyz, vBody.w, vState, vId, fill, away * .73 / uPx);
c += jobs.rgb * vOpen;
solid = mix(solid, max(.9, jobs.a), vOpen);
}
gl_FragColor = vec4(c, solid) * vShow;
}
`,ng=class{meshes;constructor(e){this.meshes=[1,0].map((t,n)=>{let r=new l(new L,new V({uniforms:e,vertexShader:eg,fragmentShader:tg,transparent:!0,depthWrite:!1,side:t,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:201}));return r.frustumCulled=!1,r.renderOrder=1+n/2,r})}show(e){for(let t of this.meshes)t.geometry=e}};function rg(e,t){let n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=new F,u=new F,d=new F(0,1,0),f=new F(0,0,1),p=e.nodes.map((e,n)=>({node:e,k:n,z:mf(e,t).z})).sort((e,t)=>e.z-t.z);for(let{node:e,k:m}of p)for(let p of _h[e.kind]()){let h=p.geometry.toNonIndexed(),g=h.getAttribute(`position`),_=h.getAttribute(`normal`);for(let h=0;h<g.count*e.max;h++){let v=h%g.count;s.push(Math.floor(h/g.count)),l.fromBufferAttribute(g,v),u.fromBufferAttribute(_,v),i.push(...p.patch(l,u)),a.push(p.level(l)),o.push(m),l.x+=p.offset??0,e.kind===`queue`&&(l.applyAxisAngle(f,-Math.PI/2),u.applyAxisAngle(f,-Math.PI/2)),l.applyAxisAngle(d,tp).multiplyScalar(op(t)),u.applyAxisAngle(d,tp),c.push(...p.half.map(e=>e*op(t)),ph[e.kind]??-1),n.push(l.x,l.y,l.z),r.push(u.x,u.y,u.z)}p.geometry.dispose(),h.dispose()}let m=new L,h=(e,t,n)=>m.setAttribute(e,new oe(t,n));return h(`position`,n,3),h(`normal`,r,3),h(`aPatch`,i,4),h(`aBody`,c,4),h(`aLevel`,a,1),h(`aOwner`,o,1),h(`aInstance`,s,1),m}var ig=.8,ag=.55,og=[1.1,.85,1.35,.6],sg=[0,.25,-.25,.5],cg=.62,lg=.6,ug=1.5,dg=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function fg({down:e,standby:t}){if(t===0)return{beside:0,lying:0};if(t<0)return{beside:dg(1-(9-e)/ig),lying:1};let n=dg(t/on),r=1-Math.exp(-3*(9-t));return{beside:Math.min(n,dg(1-e/ln)),lying:Math.min(n,r)}}var pg=e=>lg*(1-Math.exp(-Math.max(0,e-Y)/ug)),mg=.4;function hg({lag:e,lost:t}){let n=pg(t);if(n===0)return{gone:n,way:0,missing:0};let r=1-(e-Y)/(t-Y);return{gone:n,way:r,missing:n*Math.min(1,(1-r)/.6)}}function gg(e,t,n){let r=op(n)*ip.store,i=mf(e.nodes.find(e=>e.id===t),n),a=e.nodes.filter(e=>e.id!==t).map(e=>mf(e,n)),o=Math.max(Math.abs(i.x),...a.map(e=>Math.abs(e.x))),s=Math.max(i.y,...a.map(e=>e.y)),c=(e,t)=>{let n=0;for(let o of a){let a=2*cg*r-Math.abs(i.x+e-o.x),s=1.6*r-Math.abs(i.y+t-o.y);n+=Math.max(0,a)*Math.max(0,s)}return n+Math.max(0,Math.abs(i.x+e)-o)+Math.max(0,i.y+t-s)*.3},l={x:0,y:0,cost:1/0};for(let e of og)for(let t of sg)for(let n of[1,-1]){let[i,a]=[n*e*r,t*r],o=c(i,a);o<l.cost-.01&&(l={x:i,y:a,cost:o})}return{x:l.x,y:l.y}}var _g=`
${up}
${nu}
${em}
${_p}
${ih}
const float REACH = ${8 .toFixed(1)};
attribute vec3 aFrom, aRest0, aRest1;
attribute vec4 aFacing0, aFacing1;
attribute vec4 aSeed;
uniform vec3 uC[8], uBefore[8], uAfter[8], uBreak[8];
uniform vec4 uAside[8], uCopy[8];
uniform float uTall[8], uLit[8], uCable[8], uOpen[8];
uniform vec2 uLost[8];
uniform float uMix, uPx, uForm, uSize, uAway, uCount, uShown, uTower;
uniform float uSwap, uParts[8];
uniform vec2 uMotion, uEmber, uKnob;
varying vec4 vC;
${od}

const float STOREY = .78, FOOT = .16;
vec2 plan(float a, out vec2 n) {
vec2 d = vec2(cos(a), sin(a)), q = abs(d);
n = normalize(sign(d) * q * q * q * q + 1e-5);
return d / pow(pow(q.x, 5.) + pow(q.y, 5.), .2);
}
vec3 tower(vec4 seed, float time, out vec3 n, out float level, out float warm) {
vec4 r = fract(seed * vec4(61.7, 83.1, 47.3, 71.9) + seed.wxyz * 13.7);
float a = r.z * 6.28318, reach, up;
vec2 flat_ = vec2(0.);
float slab = floor(r.x * 7.), storey = floor(r.x * 6.);
bool edge = r.y < .46, plate = !edge && r.y < .66, column = !edge && !plate && r.y < .88;
if (edge || plate) {
level = slab;
up = slab + (r.w - .5) * .10;
reach = edge ? 1. : sqrt(r.w);
} else {
level = storey;
up = storey + r.w;
if (column) a = (floor(r.z * 14.) + .5 + (fract(r.z * 14.) - .5) * .12) / 14. * 6.28318;
reach = column ? .84 : .30;
}
vec2 at = plan(a, flat_) * reach * mix(1.42, 1.0, up / 6.);
n = plate ? vec3(0., 1., 0.) : vec3(flat_.x, 0., flat_.y);
float turn = up * .17 + time * .07, s = sin(turn), c = cos(turn);
at = vec2(at.x * c - at.y * s, at.x * s + at.y * c);
n.xz = vec2(n.x * c - n.z * s, n.x * s + n.z * c);
float first = 2.;
float lit = step(first, level) * (edge || plate ? step(level, 6.) : 1.);
warm = lit * (column ? .55 : edge ? .30 : plate ? mix(1.1, .25, reach) : 1.25);
return vec3(at.x, FOOT + up * STOREY, at.y);
}

vec3 arc(vec3 a, vec3 b, float t) { return mix(a, b, t) + vec3(0., .22, .5) * sin(t * 3.1416); }
void main() {
vec3 spot = position * REACH, start = aFrom * REACH, rest0 = aRest0 * REACH, rest1 = aRest1 * REACH;
int k = gl_VertexID % int(uCount);
vec4 s = uN[k], aside = uAside[k];
vec3 c = uC[k], first = c - vec3(aside.xy, ${ag.toFixed(2)} * aside.w);
vec3 rd = aSeed.xyz - .5;
vec3 l = spot - first;
bool wreck = aside.z > 0. && fract(aSeed.z * 31.) < .3;
float gone = uLost[k].x, newest = l.y / max(uTall[k], .01) + .5 + (aSeed.x - .5) * .22 - 1. + gone;
bool lost = !wreck && aside.z > 0. && gone > .02 && newest > 0.;
float home = lost ? clamp((uLost[k].y - (newest / (gone + .11) * .88 + aSeed.w * .12) * ${(1-mg).toFixed(2)}) / ${mg.toFixed(2)}, 0., 1.) : 0.;
vec3 now = c;
wreck = wreck || lost;
if (wreck) {
c = first;
s.y = aside.z * (1. - home);
}
float delay = clamp((start.x + 5.) / 10., 0., 1.) * .45 + aSeed.x * .2;
float t = clamp((uMix - delay) / .35, 0., 1.);
float e = t * t * (3. - 2. * t);
float mid = 4. * e * (1. - e);
float drop = 0.;
if (s.w > 1.) {
float whole = floor(s.w), grow = s.w - whole, size = uTall[k];
vec2 mine = storey(instanceOf(aSeed.y, whole), s.w);
vec3 there = vec3(l.x, mine.x * size + l.y * mine.y, l.z);
if (grow > 0. && instanceOf(aSeed.y, whole + 1.) == whole) {
vec2 next = storey(whole, s.w);
vec3 layer = vec3(l.x, l.y * next.y, l.z);
vec3 round = normalize(l + 1e-3) * size * .27 * (.8 + .2 * aSeed.w);
layer = mix(round, layer, smoothstep(.5, .95, grow));
layer.y += next.x * size;
float over = smoothstep(0., 1., clamp(grow * 2.2 - aSeed.x * .8, 0., 1.));
drop = smoothstep(0., .25, grow) * smoothstep(1., .6, grow) * over;
there = mix(there, layer, over);
there.xz *= 1. - .8 * sin(3.14159 * over);
}
l = there;
}
float cable = 0., contact = 0., behind = 0., jump = 0.;
vec3 side = vec3(0.), breaker = uBreak[k];
if (uCable[k] > 0.) {
vec3 axis = vec3(${Math.cos(tp).toFixed(4)}, 0., ${(-Math.sin(tp)).toFixed(4)});
float q = dot(l, axis) / (uTall[k] * 2.78) + .5, u = clamp(q * .72 + aSeed.y * .28, 0., 1.);
cable = smoothstep(0., 1., clamp(uCable[k] * 1.7 - abs(u - .5) * 1.4, 0., 1.));
side = normalize(l - axis * dot(l, axis) + 1e-3);
contact = step(aSeed.w, .16);
behind = contact > 0. ? step(.5, aSeed.y) : step(.5, u);
vec2 gap = (.045 * breaker.x + .30 * breaker.y) / max(vec2(distance(uBefore[k], c), distance(c, uAfter[k])), .5);
float t = contact > 0. ? 1. - behind : fract(u * 1.9999);
vec3 line = behind < .5 ? arc(uBefore[k], c, t * (1. - gap.x)) : arc(c, uAfter[k], mix(gap.y, 1., t));
line += side * mix(.022, uTall[k] * mix(.27, .22 * mix(1., sqrt(aSeed.x), .8), breaker.x), contact);
if (breaker.z > .01 && aSeed.w > .16 && aSeed.w < .19) {
jump = breaker.z;
vec2 kink = vec2(floor(aSeed.x * 7.), floor(uT * 22.));
line = mix(arc(uBefore[k], c, 1. - gap.x), arc(c, uAfter[k], gap.y), aSeed.x);
line += (vec3(h1(kink), h1(kink + 3.7), h1(kink + 8.1)) - .5) * .16 * sin(aSeed.x * 3.1416);
}
l = mix(l, line - c, cable);
}
l += (cable > 0. ? vec3(0.) : normalize(l + 1e-3)) * s.z * .10 * aSeed.y * (1. + sin(uT * 9. + aSeed.x * 40.));
vec3 p = mix(start, c + l, e) + rd * mid * vec3(1.4, 2.2, 3.);
p.y += mid * .5 * aSeed.w;
float turn = float(k) / max(uCount - 1., 1.);
float rise = clamp(uForm * 2.2 - turn * .7 - aSeed.w * .5, 0., 1.);
float f = rise * rise * (3. - 2. * rise);
float spin = turn * 5.4 + aSeed.x * .8 + f * 4.5;
float wide = mix(2.7, .7, smoothstep(0., .7, f)) + (aSeed.y - .5) * mix(.9, .3, f);
vec3 strand = vec3(cos(spin) * wide, .04 + f * c.y, sin(spin) * wide);
p = mix(strand, p, smoothstep(.3, 1., f));
float away = clamp(uAway * 1.4 - aSeed.w * .4, 0., 1.);
away = away * away * (3. - 2. * away);
vec3 drift = vec3(rd.x * 15., 1. + aSeed.y * 8., rd.z * 10.) + sin(uT * .2 + aSeed.zxy * 6.) * .3;
float shown = clamp(uShown * 1.5 - aSeed.y * .5, 0., 1.);
shown = shown * shown * (3. - 2. * shown);
vec3 skinward = vec3(0.);
float part = 0., ember = 0., flight = 0., wire = 0., faint = 1.;
if (uShown > 0.) {
float swap = clamp(uSwap * 1.6 - aSeed.x * .25 - clamp((rest0.x + 2.5) / 5., 0., 1.) * .35, 0., 1.);
swap = swap * swap * (3. - 2. * swap);
vec3 body = vec3(0.);
if (swap < 1.) {
body = posed(rest0, aFacing0, uMotion.x, uKnob.x, aSeed.x, skinward, part, faint);
ember = 1. - step(.5, abs(part - uEmber.x));
}
if (swap > 0.) {
vec3 facing;
float other, left;
body = mix(body, posed(rest1, aFacing1, uMotion.y, uKnob.y, aSeed.x, facing, other, left), swap);
skinward = mix(skinward, facing, swap);
ember = mix(ember, 1. - step(.5, abs(other - uEmber.y)), swap);
faint = mix(faint, left, swap);
if (swap > .5) part = other;
}
flight = 4. * swap * (1. - swap);
body += rd * flight * vec3(1.2, 1.5, 1.8);
wire = 1. - min(length(skinward), 1.);
drift = mix(drift, body, shown);
}
float built = 0., warm = 0., level = 0.;
if (uTower > 0.) {
vec3 wall;
vec3 place = tower(aSeed, uT, wall, level, warm);
built = clamp(uTower * 2.6 - level * .2 - aSeed.y * .4, 0., 1.);
built = built * built * (3. - 2. * built);
drift = mix(drift, place, built);
skinward = mix(skinward, wall, built);
}
p = mix(p, drift, away);
shown *= away;
built *= away;
float stands = max(shown, built);
float tall = uTall[k], height = tall > 0. ? (spot.y - first.y) / tall + .5 : 0.;
float depth = tall > 0. ? clamp(s.x - height, 0., 1.) : 0.;
float idle = tall > 0. ? smoothstep(-.02, .03, height - s.x) * (1. - s.y) * e * f : .4;
idle *= 1. - cable;
depth *= 1. - cable;
float down = clamp(s.y * 1.5 - aSeed.x * .5, 0., 1.);
down *= down;
vec3 ground = vec3(c.x + rd.x * 2.4 * (.4 + aSeed.w), .02 + aSeed.y * .05, c.z + rd.z * 2.4 * (.4 + aSeed.w));
float wet = 0., shed = 1.;
if (home > 0.) {
float t = home * home * (3. - 2. * home), u = 1. - t;
vec3 up = vec3(mix(first.x, now.x, .35), now.y * .7, mix(first.z, now.z, .35)) + rd * .5;
vec3 rim = now + vec3(0., tall * 1.5, 0.) + rd * vec3(.45, .2, .45);
vec3 way = ground * (u * u * u) + up * (3. * u * u * t) + rim * (3. * u * t * t) + (now + l) * (t * t * t);
p = mix(way, p, max(stands, away));
down = u * u * u;
} else if (wreck || uRise[k] >= 1.) {
p = mix(p, ground, down * (1. - stands));
} else {
float r = uRise[k];
float together = smoothstep(0., .36, r - aSeed.x * .1);
float under = sunk(k, c.y, tall);
vec3 home = c + l;
home.y = max(home.y - under, .02 + aSeed.y * .05);
wet = smoothstep(.5, 0., home.y) * together;
float run = (r - .42 - aSeed.y * .34) / .2;
if (aSeed.w > .89 && run > 0.) {
float fall = min(run, 1.);
home.y = mix(max(c.y - tall * .5 - under, .02), .02, fall * fall);
shed = 1. - smoothstep(.85, 1., run) + smoothstep(1.2, 1.7, run);
if (run > 1.2) home = c + l - vec3(0., under, 0.);
}
p = mix(p, mix(ground, home, together), (1. - stands) * (1. - away));
down = 1. - together;
}
float ghost = 0., late = 0.;
if (uCopy[k].z > 0.) {
float own = fract(aSeed.z * 17.) * 7.;
if (own < 1.) {
ghost = clamp(uCopy[k].z * 1.6 - own * .6, 0., 1.);
ghost = ghost * ghost * (3. - 2. * ghost) * (1. - away);
vec3 beside = vec3(uCopy[k].xy, ${ag.toFixed(2)}), at;
float from = (aSeed.x - .5) * 2.;
if (abs(from) > (1. - uCopy[k].w) * .94) {
late = 1. - s.y;
ghost *= late;
float t = fract(aSeed.y + uT * .32);
at = first + beside * t + vec3(0., tall * (.52 + .42 * sin(t * 3.1416)), 0.) + rd * .05;
} else {
float a = from * 3.1416 + ${(Math.PI+tp).toFixed(4)};
at = first + beside + vec3(sin(a) * tall * .52, (floor(aSeed.y * 3.) - 1.) * tall * .46, cos(a) * tall * .52);
}
p = mix(p, at, ghost);
down *= 1. - ghost;
}
}
float w = uT * .8;
float fine = wire * shown;
p += vec3(sin(w + spot.y * 4. + aSeed.x * 6.), sin(w * 1.3 + spot.z * 4. + aSeed.y * 6.), sin(w * .7 + spot.x * 4. + aSeed.z * 6.)) * .010 * (1. - fine);
vec2 push = airAt(p);
p.xy += push * (.6 + .9 * aSeed.w) * (1. - down);
float moved = length(push);
vec4 mv = viewMatrix * vec4(p, 1.);
gl_Position = projectionMatrix * mv;
gl_PointSize = max(1.2, uSize * (.6 + aSeed.z * .9) * (1. - .35 * idle) * (1. - .28 * fine) * (1. - .72 * uOpen[k]) * (1. - .3 * ghost) * shed * uPx / -mv.z);
if (away > .97 && fract(aSeed.z * 57.) > mix(.08, .8, smoothstep(0., .3, stands))) gl_Position = vec4(2., 2., 2., 1.);
vec3 n = normalize(l * l * l * sign(l) * sign(l) + 1e-4);
n = normalize(mix(n, skinward, stands) + 1e-4);
n = normalize(mix(n, side, cable) + 1e-4);
float key = max(n.y, 0.) * 1.05 + pow(max(dot(n, vec3(-.62, .40, .67)), 0.), 2.) * .60;
float lamps = max(dot(n, vec3(.62, -.62, .48)), 0.);
vec3 seen = normalize(cameraPosition - p);
float rim = pow(1. - abs(dot(n, seen)), 4.) * (.12 + .88 * max(dot(n, vec3(-.35, .75, -.55)), 0.));
float hurt = wreck ? s.y : s.y * (1. - aside.w);
vec3 skin = mix(mix(vec3(.62, .74, .95), working(s.x), 1. - idle), vec3(1., .55, .16), s.z);
skin = mix(skin, vec3(1., .13, .05), smoothstep(.1, .7, hurt));
vec3 col = skin * (.045 + key * .85 + s.x * .10) + vec3(1., .62, .30) * lamps * .30 * (1. - s.y);
col += mix(vec3(.55, .74, 1.), skin, s.y) * rim * .95;
col *= mix(mix(1.5, .62, smoothstep(0., .7, depth)), .45, idle);
float twinkle = .5 + .5 * step(.9, h1(vec2(aSeed.x * 91., floor(uT * 3. + aSeed.y * 9.))));
float spark = smoothstep(.955 - s.x * .05, 1., aSeed.w) * twinkle;
col += mix(skin, vec3(1., .96, .88), .6) * (spark * 5. + mid * 1.1 + (1. - f) * .15);
col = mix(col, vec3(1.15), clamp(moved * 1.6, 0., .75));
col *= 1. - .62 * drop;
col *= 1. - .8 * cable * breaker.y * behind;
col = mix(col, vec3(1., .30, .06) * (.3 + aSeed.x), .85 * cable * contact * breaker.y);
col = mix(col, vec3(1.6, 2.2, 3.2), cable * jump);
col += vec3(.62, .82, 1.) * wet * (.25 + .9 * aSeed.z);
col *= 1. - .45 * away * (1. - stands);
col *= 1. - .55 * uOpen[k];
col += vec3(.72, .85, 1.) * uFlash * (key * .7 + rim * 1.8 + 3. * aSeed.w * smoothstep(1.2, .2, distance(c, uStrike.xyz)));
if (uBlaze.w > .004) {
vec3 hot = uBlaze.xyz - p;
float far = dot(hot, hot);
col += uBlazeTint * uBlaze.w * (max(dot(n, hot / sqrt(far)), 0.) * 2.4 + rim) / (1. + far * .8);
}
if (uTorch.w > .004) {
vec3 hot = normalize(uTorchAt - p);
col += TORCH * cone(-hot) * (skin * .5 + .5) * (max(dot(n, hot), 0.) * 1.5 + rim);
}
col *= mix(.14, 1., max(uLit[k], max(s.y, s.z)));
if (lost) {
vec3 clean = vec3(.70, .86, 1.) * (.5 + 1.6 * aSeed.w);
col = mix(col, clean * (1. + 2.4 * sin(home * 3.1416)), smoothstep(.2, .8, aside.z) * (1. - smoothstep(.8, 1., home)));
}
if (ghost > 0.) {
vec3 line = mix(vec3(.55, .76, 1.) * (.35 + .5 * aSeed.w), vec3(1., .74, .40) * (.5 + 1.4 * uCopy[k].w), late);
col = mix(col, line * (late > 0. || abs(aSeed.x - .5) * 2. <= (1. - uCopy[k].w) * .94 ? 1. : 0.), ghost);
}
if (shown > 0.) {
float scan = exp(-pow((p.y - 2.6 - 2.7 * sin(uT * .55)) * 11., 2.));
vec3 lit = vec3(.62, .76, 1.) * (.03 + key * .42 + rim * 2.2) + vec3(1., .62, .30) * lamps * .34;
lit = mix(lit, vec3(.62, .80, 1.) * (.25 + .8 * aSeed.z), wire);
lit = mix(lit, vec3(1., .58, .24) * (.35 + key * .5 + aSeed.z * .7), ember);
lit += mix(vec3(.62, .78, 1.), vec3(1.), .4) * (scan * 1.1 + spark * 1.6 + flight * .2);
lit *= mix(.12, 1., uParts[int(part + .5)]) * faint;
col = mix(col, lit, shown);
}
if (built > 0.) {
vec3 lit = vec3(.62, .76, 1.) * (.05 + key * .30 + rim * 1.6) + vec3(1., .66, .34) * (warm + lamps * .22);
lit += mix(vec3(.62, .78, 1.), vec3(1., .8, .55), min(warm, 1.)) * spark * 1.4;
col = mix(col, lit, built);
}
vC = vec4(col * smoothstep(.02, .5, rise) * mix(1., .55, down), 1.);
}
`,e_=`
${nu}
attribute float aLink;
uniform vec3 uA[10], uB[10];
uniform vec3 uF[10];
uniform float uT, uMix, uPx, uForm, uAway;
varying vec4 vC;
void main() {
int k = int(aLink + .5);
vec3 a = uA[k], b = uB[k];
bool rail = position.x < .42;
float t = rail ? position.y : fract(position.y + uT * mix(.42, .24, uF[k].y) * (.8 + .4 * position.z));
vec3 p = mix(a, b, t);
float arc = sin(t * 3.1416);
p.y += arc * .22;
p.z += arc * .5;
p += vec3(position.z - .5, fract(position.z * 7.3) - .5, fract(position.z * 13.7) - .5) * (rail ? .012 : .075);
p.xy += airAt(p) * .8;
vec4 mv = viewMatrix * vec4(p, 1.);
gl_Position = projectionMatrix * mv;
gl_PointSize = max(1.2, (rail ? .014 : .034) * uPx / -mv.z);
float vis = rail ? .13 : step((position.x - .42) / .58, clamp(uF[k].x * .22, 0., 1.)) * 1.15;
vis *= smoothstep(0., .08, t) * smoothstep(1., .92, t) * step(.01, length(a - b));
vC = vec4(mix(vec3(.75, .9, 1.), vec3(.95, .98, 1.), position.z), vis * smoothstep(.6, 1., uMix) * smoothstep(.7, 1., uForm) * smoothstep(.25, 0., uAway) * mix(.12, 1., uF[k].z) * smoothstep(0., .05, uF[k].z));
}
`,t_=(e,t,n)=>Float32Array.from({length:t*n},e);function n_(e,t,n,r=!1){let i=new L;for(let[t,n]of Object.entries(e))i.setAttribute(t,n);let a=new V({...r?{alphaToCoverage:!0}:im,uniforms:n,vertexShader:t,fragmentShader:r?nm:tm}),o=new ne(i,a);return o.frustumCulled=!1,o}var r_=class{uniforms;group=new T;dust;flow=$(10,()=>new F(0,0,1));shells;outline;random=cd(7);seeds;bodies=new Map;from;to;places;knobs=[];starts=$(10,()=>new F);ends=$(10,()=>new F);def;homes=[];berths=[];constructor(e,t,n,r){this.uniforms=e;let{random:i}=this,a=n.particles;this.seeds=new Uint16Array(a*4);for(let e=0;e<a*4;e++)this.seeds[e]=i()*65535;let o=()=>new H(new Int16Array(a*4),4,!0);this.from=o(),this.to=o();let s={...e,tAir:{value:t.texture}};this.places=[0,1].map(()=>({rest:o(),facing:new H(new Int8Array(a*4),4)}));let[c,l]=this.places,u=n_({aRest0:c.rest,aFacing0:c.facing,aRest1:l.rest,aFacing1:l.facing,position:this.to,aFrom:this.from,aSeed:new H(this.seeds,4,!0)},_g,{...s,uSize:{value:r}},!0),d=n_({position:new H(t_(i,n.packets,3),3),aLink:new H(Float32Array.from({length:n.packets},(e,t)=>t%10),1)},e_,{...s,uA:{value:this.starts},uB:{value:this.ends},uF:{value:this.flow}});this.dust=cm(e,t,n.dust),this.shells=new ng(e),this.outline=new fh(e),d.renderOrder=this.dust.renderOrder=2,this.group.add(u,...this.shells.meshes,this.outline.mesh,d,this.dust)}place(e,{info:t,rest:n,facing:r}){let i=this.places[e];i.rest.array=n,i.facing.array=r,i.rest.needsUpdate=i.facing.needsUpdate=!0,this.knobs[e]=t.knob,this.uniforms.uKnob.value.setComponent(e,dn(t.knob)),this.uniforms.uMotion.value.setComponent(e,hu.indexOf(t.motion)),this.uniforms.uEmber.value.setComponent(e,t.warm?t.parts.indexOf(t.warm):-1)}turn(e,t){let{value:n}=this.uniforms.uKnob;n.set(J(n.x,this.knobs[0],t,e),J(n.y,this.knobs[1],t,e))}leave(e,t){e.set(t);let n=this.def.nodes.length,{uN:r,uC:i,uTall:a}=this.uniforms,o=r.value.map(({w:e},t)=>{let n=Math.round(e);return{whole:n,layers:Array.from({length:n},(e,t)=>nh(t,n)),y:i.value[t].y,tall:a.value[t]}});for(let r=0;r<t.length/4;r++){let{whole:i,layers:a,y:s,tall:c}=o[r%n];if(i<2)continue;let[l,u]=a[rh(this.seeds[r*4+1]/65535,i)];e[r*4+1]=df(s+l*c+(ff(t[r*4+1])-s)*u)}}get empty(){return!this.def}prepare(e,t){let n=this.bodies.get(e.slug);if(n?.layout===t)return n;n?.glass.dispose();let r=this.seeds.length/4,i=new Int16Array(r*4);sp(e,t,this.random,i);let a={layout:t,to:i,glass:rg(e,t)};return this.bodies.set(e.slug,a),a}stand(e){let t=this.uniforms.uAside.value[e],[n,r]=[this.homes[e],this.berths[e]],[i,a]=[r.x*t.w,r.y*t.w];if(i===t.x&&a===t.y)return;t.x=i,t.y=a;let o=this.uniforms.uC.value[e];o.set(n.x+i,n.y+a,n.z+ag*t.w);let{id:s}=this.def.nodes[e];this.def.links.forEach(({from:e,to:t},n)=>{e===s&&this.starts[n].copy(o),t===s&&this.ends[n].copy(o)})}set keeping(e){this.outline.mesh.visible=e}show(e,t,n){if(e.nodes.length>8||e.links.length>10)throw Error(`${e.slug} is too big for the hall`);let{to:r,glass:i}=this.prepare(e,t),a=this.from.array;n?this.leave(a,this.to.array):a.set(r),this.to.array=r,this.from.needsUpdate=this.to.needsUpdate=!0,this.shells.show(i),this.outline.mesh.geometry=i;let o=new Map(e.nodes.map(e=>[e.id,mf(e,t)]));this.def=e,this.homes=[...o.values()],this.berths=e.nodes.map(n=>gg(e,n.id,t)),this.uniforms.uCount.value=e.nodes.length,e.nodes.forEach((n,r)=>{this.uniforms.uC.value[r].copy(o.get(n.id)),this.uniforms.uN.value[r].set(0,0,0,n.min),this.uniforms.uRise.value[r]=1,this.uniforms.uKept.value[r].set(0,0,n.min),this.uniforms.uAside.value[r].set(0,0,0,0),this.uniforms.uCopy.value[r].set(this.berths[r].x,this.berths[r].y,0,0),this.uniforms.uTall.value[r]=ip[n.kind]*op(t),this.uniforms.uCable.value[r]=0,this.uniforms.uBreak.value[r].set(0,0,0),n.kind===`queue`&&(this.uniforms.uBefore.value[r].copy(o.get(e.links.find(e=>e.to===n.id).from)),this.uniforms.uAfter.value[r].copy(o.get(e.links.find(e=>e.from===n.id).to)))});for(let t=0;t<10;t++){let n=e.links[t];this.starts[t].copy(n?o.get(n.from):this.ends[t].set(0,0,0)),n&&this.ends[t].copy(o.get(n.to)),this.flow[t].set(0,+!!n?.async,this.flow[t].z)}}},i_=()=>({at:new F,tint:new F(1,.58,.24),power:0}),a_={service:[.47,.46,.47],store:[.48,.46,.48],queue:[.76,.28,.28],client:[.42,.54,.11],device:[.5,.5,.2],external:[0,0,0]},o_=.95,s_={wide:1,side:.85,tall:.62},c_=.045,l_=.07,u_=.05,[d_,f_]=[Math.cos(tp),Math.sin(tp)],p_=class{uniforms;still;power=0;at=new F;constructor(e,t){this.uniforms=e,this.still=t}step(e,t,n,r){let{uBlaze:i,uBlazeTint:a,uT:o}=this.uniforms,s=t.reduce((e,t)=>t.power>e.power?t:e),c=t=>1-Math.exp(-e*t);if(s.power>0){let e=this.power<.03?1:c(5);this.at.lerp(s.at,e),a.value.lerp(s.tint,e)}this.power+=(s.power*s_[r]-this.power)*c(4),this.power<.004&&s.power===0&&(this.power=0);let{x:l,y:u,z:d}=this.at,f=this.still?0:o.value,p=(e,t)=>c_*Math.sin(f*e)*Math.sin(f*t+e),m=1+l_*Math.sin(f*9.1)*Math.sin(f*5.3);i.value.set(l+p(6.7,10.9),u+p(8.3,4.1),d-o_+p(5.9,9.7),0),i.value.w=this.power*m,(this.power>0||this.uniforms.uTorch.value.w>0)&&this.arrange(n,r)}arrange({def:e,nodes:t},n){let{uBulk:r,uMid:i,uStand:a,uC:o,uN:s,uRise:c,uCable:l}=this.uniforms,u=op(n),d=0;e.nodes.forEach((e,n)=>{let{y:a,w:f}=s.value[n],p=t[e.id].down>0?1-a:c.value[n],m=u*p*(1-l.value[n]),h=eh(f),[g,_,v]=a_[e.kind];if(_*m*h<u_)return;r.value[d].set(1/(g*m),1/(_*m*h),1/(v*m));let{x:y,y:b,z:x}=o.value[n],S=b+_*u*(h-1);i.value[d++].set(y*d_-x*f_,S,y*f_+x*d_)}),a.value=d}},m_=12,h_=`
varying vec4 vC;
varying float vAcross;
float h(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
float band(vec3 p, vec3 ahead, float thin, float px, out float away) {
away = max(-(viewMatrix * vec4(p, 1.)).z, .1);
float wide = max(thin, away / px * 1.1);
p += normalize(cross(ahead, cameraPosition - p) + 1e-5) * position.y * wide;
gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
vAcross = position.y;
return thin / wide;
}
`,g_=`
varying vec4 vC;
varying float vAcross;
void main() {
float a = 1. - vAcross * vAcross;
gl_FragColor = vC * a * a;
}
`;function __(e,t,n,r){let i=new v,a=[],o=[];for(let e=0;e<=m_;e++){a.push(e/m_,-1,0,e/m_,1,0);let t=e*2;e<m_&&o.push(t,t+1,t+2,t+1,t+3,t+2)}i.setAttribute(`position`,new oe(a,3)),i.setIndex(o),i.setAttribute(`aOwn`,t),i.instanceCount=e;let s=new l(i,new V({...im,uniforms:r,vertexShader:n,fragmentShader:g_,side:2}));return s.frustumCulled=!1,s.renderOrder=2,s.visible=!1,s}var e1=`
${h_}
attribute vec2 aOwn;
uniform float uT, uPx, uMuch;
uniform vec3 uGate;
vec3 from, bend, to;
vec3 way(float t) {
t = clamp(t, 0., 1.);
float e = mix(t, t * t * t, .66);
vec3 p = mix(mix(from, bend, e), mix(bend, to, e), e);
return vec3(p.x, max(p.y, .06), p.z);
}
void main() {
float i = aOwn.x, rounds = uT * (.19 + .13 * h(i + .31)) + aOwn.y, n = i + 57. * floor(rounds), t = fract(rounds);
float turn = 6.2832 * h(n + 1.7), far = 8. + 3. * h(n + 2.9);
from = vec3(sin(turn) * far, .5 + 7.5 * h(n + 4.3) * h(n + 4.3), cos(turn) * far);
to = uGate + (vec3(h(n + 5.1), h(n + 6.7), .5) - .5) * vec3(.55, .8, 0.);
vec3 across = normalize(vec3(to.z - from.z, .001, from.x - to.x));
bend = mix(from, to, .6) + across * (h(n + 7.9) - .5) * 6. + vec3(0., 2.2 * h(n + 8.3) - .5, 0.);
float tail = position.x, at = t - tail * .11;
vec3 p = way(at), ahead = way(at + .01) - way(at - .01);
float away, on = band(p, ahead, .021 * (1. - .75 * tail), uPx, away);
on *= step(h(i + 9.7), uMuch) * smoothstep(0., .14, at) * smoothstep(1., .985, t);
on *= smoothstep(1.4, 3.4, away);
float head = pow(1. - tail, 2.5);
vC = vec4(mix(vec3(.42, .68, 1.), vec3(1., .94, .84), head * (.4 + .6 * h(i + 3.3))), 1.) * on * head * (.8 + 2.7 * t * t);
}
`,t1=class{mesh;much={value:0};gate=new F;constructor(e,t){let n=cd(67),i=Float32Array.from({length:t*2},(e,t)=>t%2?n():t/2);this.mesh=__(t,new r(i,2),e1,{uPx:e.uPx,uT:e.uT,uMuch:this.much,uGate:{value:this.gate}})}step(e,t){let{much:n}=this;return t&&this.gate.copy(t),n.value+=(Number(!!t)-n.value)*(1-Math.exp(-e*(t?.7:3))),!t&&n.value<.01&&(n.value=0),this.mesh.visible=n.value>0,n.value}},n1=5.25,r1=n1*2,i1=192,a1=r1/i1,o1=1/60,s1=3,c1=(1.9*o1/a1)**2,l1=.24,u1=5,d1=.016,f1=.07,p1=130,m1=.9,h1=Math.PI*n1**2/m1**2,g1=[5,9],_1=`
varying vec2 vU;
void main() {
vU = uv;
gl_Position = vec4(position.xy, 0., 1.);
}
`,e0=`
varying vec2 vU;
uniform sampler2D tWater;
uniform vec4 uHand;
uniform vec3 uDrop;
uniform float uPush;
uniform vec3 uShower;
const float SIZE = ${r1.toFixed(3)}, E = 1. / ${i1}.;
float at(vec2 p, vec2 way, float here) {
return length(p + way * SIZE) > ${n1.toFixed(3)} ? here : texture2D(tWater, vU + way).r;
}
float dent(float d, float r) { d = d * d / (r * r); return (1. - d) * exp(-d); }
float luck(vec2 p) { return fract(sin(dot(p + uShower.yz, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
vec2 p = (vU - .5) * SIZE, s = texture2D(tWater, vU).rg;
float around = at(p, vec2(E, 0.), s.r) + at(p, vec2(-E, 0.), s.r) + at(p, vec2(0., E), s.r) + at(p, vec2(0., -E), s.r);
float v = (s.g + (around - 4. * s.r) * ${c1.toFixed(5)}) * .991;
float h = (s.r + v) * .9985;
vec2 a = p - uHand.xy, b = uHand.zw - uHand.xy;
float along = clamp(dot(a, b) / max(dot(b, b), 1e-6), 0., 1.);
h -= uPush * dent(length(a - b * along), ${.17.toFixed(3)});
h -= uDrop.z * dent(length(p - uDrop.xy), ${l1.toFixed(3)});
vec2 field = floor(p / ${m1.toFixed(2)});
if (luck(field) < uShower.x) {
vec2 hit = (field + .25 + .5 * vec2(luck(field + 31.), luck(field + 57.))) * ${m1.toFixed(2)};
h -= ${.011.toFixed(4)} * dent(length(p - hit), .09);
}
gl_FragColor = vec4(h, v, 0., 1.);
}
`,t0=`
uniform sampler2D tWater;
vec2 slopeAt(vec2 p) {
const vec2 e = vec2(1. / ${i1}., 0.);
vec2 u = p / ${r1.toFixed(3)} + .5;
vec2 rise = vec2(
texture2D(tWater, u + e.xy).r - texture2D(tWater, u - e.xy).r,
texture2D(tWater, u + e.yx).r - texture2D(tWater, u - e.yx).r
) / ${(2*a1).toFixed(5)};
return rise * smoothstep(${n1.toFixed(3)}, ${5.13.toFixed(3)}, length(p));
}
`;function n0(e,t){let n=Math.min(1,(n1-l1*2)/Math.max(Math.hypot(e,t),1e-6));return[e*n,t*n]}var r0=class{random;surface;unrest=0;rain=0;targets=[0,1].map(()=>new le(i1,i1,{type:i,format:_,depthBuffer:!1}));quad;camera=new at(-1,1,1,-1,0,1);uniforms={tWater:{value:null},uHand:{value:new z},uDrop:{value:new F},uPush:{value:0},uShower:{value:new F}};drops=[];hand;last;owed=0;nextDrip=0;constructor(e){this.random=e,this.surface={value:this.targets[0].texture},this.quad=new l(new te(2,2),new V({uniforms:this.uniforms,vertexShader:_1,fragmentShader:e0,depthTest:!1,depthWrite:!1})),this.quad.frustumCulled=!1}compile(e){return e.setRenderTarget(this.targets[1]),e.compileAsync(this.quad,this.camera)}drop(e,t,n,r){let[i,a]=n0(e,t);this.drops.push({x:i,z:a,at:n,strength:r})}touch(e,t){this.hand=e===void 0||t===void 0||Math.hypot(e,t)>5.25?void 0:{x:e,z:t}}step(e,t,n){if(this.owed=Math.min(this.owed+n/o1,s1),this.unrest=Math.max(this.unrest*Math.exp(-n*.9),this.rain*.6),t>this.nextDrip){let[e,n]=g1;if(this.nextDrip){let e=this.random()*Math.PI*2,n=Math.sqrt(this.random())*4.25;this.drop(Math.cos(e)*n,Math.sin(e)*n,t,.35)}this.nextDrip=t+e+this.random()*(n-e)}for(;this.owed>=1;this.owed--)this.advance(e,t,n)}advance(e,t,n){let{uniforms:r,hand:i,targets:a}=this,o=this.last??i;if(r.uPush.value=0,i&&o){let e=Math.min(1,Math.hypot(i.x-o.x,i.z-o.z)/n/u1);r.uHand.value.set(o.x,o.z,i.x,i.z),r.uPush.value=d1*e,this.unrest+=(1-this.unrest)*e*.05}this.last=i;let s=this.drops.findIndex(e=>e.at<=t),[c]=s<0?[]:this.drops.splice(s,1);r.uDrop.value.set(c?.x??0,c?.z??0,f1*(c?.strength??0)),c&&(this.unrest+=(1-this.unrest)*Math.min(1,c.strength*.4));let l=this.rain*p1*o1/h1;r.uShower.value.set(l,this.random()*50,this.random()*50),r.tWater.value=a[0].texture,e.setRenderTarget(a[1]),e.render(this.quad,this.camera),a.reverse(),this.surface.value=a[0].texture}},i0=`
${fp}
${gp}
${t0}
uniform sampler2D tReflection;
uniform vec2 uRes;
void main() {
float d = length(vP - CENTRE);
if (d > uWave) discard;
float inside = drawing(vP);
if (inside > 0.) { gl_FragColor = paper(vP, vec3(0., 1., 0.), inside); return; }
vec3 up = vec3(0., 1., 0.), v = normalize(cameraPosition - vP);
vec2 p = vP.xz;
float r = length(p), water = step(r, ${(n1+.05).toFixed(2)});
vec3 concrete = texture2D(tConcrete, p * .21).rgb - .5;
float tone = concrete.g;
vec2 relief = concrete.rb;
float wet = 1.;
if (water < .5) wet = smoothstep(.40, .56, fbm(p * .38 + 3.) + .16 * fbm(p * 2.6) + tone * .25);
float rough = mix(.60, .06, wet);
vec2 n = relief * .030 * (1. - wet);
n += (vec2(ns(p * 2. + uT * .25), ns(p * 2. - uT * .2)) - .5) * mix(.0025, .006, water);
vec2 slope = water > 0. ? slopeAt(p) : vec2(0.);
n += slope * mix(.14, .42, clamp(v.y, 0., 1.));
vec3 seen = textureLod(tReflection, gl_FragCoord.xy / uRes + n, rough * 7.).rgb;
vec3 leaning = normalize(vec3(-slope.x, 1., -slope.y));
float facing = dot(leaning, v);
float fresnel = .04 + .96 * pow(1. - clamp(facing, 0., 1.), 5.);
float k = mix(.16, 1., wet) * (.10 + .90 * fresnel);
vec3 bumped = normalize(vec3(relief.x * 1.4 * (1. - wet), 1., relief.y * 1.4 * (1. - wet)));
vec3 albedo = vec3(.155, .15, .145) * clamp(1. + tone * 2.4, .2, 1.8) * (1. - wet * .62) * (1. - water * .75);
vec3 lit = water > .5 ? lightFrom(bakedAt(vL), vP) + struck(vP, up) : relit(bakedAt(vL), up, bumped);
vec3 c = albedo * (lit + blaze(vP, bumped) + torch(vP, bumped)) + seen * k;
float upward = max(reflect(-v, leaning).y - v.y, 0.);
c += (uCool * .17 + uGlow * uHolo * .38) * min(upward, .5) * water;
if (uBlaze.w > .004 && wet > .1) {
vec3 to = normalize(uBlaze.xyz - vP);
vec3 crest = normalize(vec3(-slope.x * 1.6 - n.x * 5., 1., -slope.y * 1.6 - n.y * 5.));
c += uBlazeTint * uBlaze.w * wet * pow(max(dot(reflect(-v, crest), to), 0.), 90.) * 1.6;
}
if (uTorch.w > .004 && wet > .1) {
vec3 to = uTorchAt - vP;
float far = length(to);
vec3 crest = normalize(vec3(-slope.x * 1.8 - n.x * 9., 1., -slope.y * 1.8 - n.y * 9.));
c += TORCH * cone(-to / far) * wet * pow(max(dot(reflect(-v, crest), to / far), 0.), 24.) * 1.2;
}
c += band(d) * vec3(.18, .30, .60);
gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}
`,a0=new O().makeScale(1,-1,1),o0=class{uniforms;mesh;water=new r0(cd(5));target=new le(4,4,{type:i,generateMipmaps:!0,minFilter:a});mirror=new d;resolution=new U(1,1);scale=1;constructor(e,t){this.uniforms=e,this.mirror.matrixAutoUpdate=!1,this.mirror.matrixWorldAutoUpdate=!1,this.mesh=new l(t.parts.floor,new V({uniforms:{...e,...t.textures,tReflection:{value:this.target.texture},uRes:{value:this.resolution},tWater:this.water.surface},side:2,vertexShader:hp,fragmentShader:i0}))}resize(e,t,n){this.scale=n,this.resolution.set(e,t),this.target.setSize(Math.max(2,Math.floor(e*n)),Math.max(2,Math.floor(t*n)))}prime(e,t,n){t!==this.mesh&&(e.setRenderTarget(this.target),e.render(t,n))}reflect(e,t,n,r){let{mirror:i,uniforms:a}=this;i.matrixWorld.multiplyMatrices(a0,n.matrixWorld),i.matrixWorldInverse.multiplyMatrices(n.matrixWorldInverse,a0),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrixInverse.copy(n.projectionMatrixInverse);let o=a.uPx.value;a.uPx.value=o*this.scale;for(let e of[this.mesh,...r])e.visible=!1;e.setRenderTarget(this.target),e.render(t,i);for(let e of[this.mesh,...r])e.visible=!0;a.uPx.value=o}},s0={wide:[.52,.37],tall:[.7,.27],side:[.64,.3]},c0=1.6,l0=5.2,u0=.17,d0=.45,f0=e=>1-Math.exp(-e/c0),p0=`
uniform vec3 uFrom[3], uTo[3];
uniform vec3 uGate[3];
uniform vec2 uPlace;
uniform float uT, uPx;
vec3 arc(vec3 a, vec3 b, float t) { return mix(a, b, t) + vec3(0., .22, .5) * sin(t * 3.1416); }
`,m0=`
attribute float aDoor;
${p0}
varying vec2 vP;
varying vec4 vGate;
void main() {
int k = int(aDoor + .5);
vec3 c = arc(uFrom[k], uTo[k], uPlace.x), way = normalize(uTo[k] - uFrom[k]);
vec3 n = normalize(way + normalize(cameraPosition - c) * 1.25);
vec3 u = normalize(cross(vec3(0., 1., 0.), n)), v = cross(n, u);
float size = uPlace.y * mix(1.5, 1., uGate[k].x);
vP = position.xy * 1.25;
vec4 mv = viewMatrix * vec4(c + (u * vP.x + v * vP.y) * size, 1.);
gl_Position = projectionMatrix * mv;
vGate = vec4(uGate[k], -mv.z / uPx / size);
}
`,h0=`
uniform float uT;
varying vec2 vP;
varying vec4 vGate;
float line(float d, float w) { return smoothstep(w + vGate.w * 1.3, w, abs(d)) * min(1., (w + vGate.w) / (vGate.w * 1.3)); }
void main() {
float r = length(vP), hole = mix(.1, .9, vGate.y), blade = 0., edge = 0.;
float turned = uT * .06 + vGate.y * 1.1;
for (int i = 0; i < 8; i++) {
float a = turned + float(i) * .7854;
vec2 d = vec2(cos(a), sin(a));
float off = dot(vP, d) - hole * .924, along = dot(vP, vec2(-d.y, d.x));
blade = max(blade, smoothstep(-.02, .02, off) * (.35 + .65 * smoothstep(.9, 0., off)));
edge = max(edge, line(off, .008) * smoothstep(-hole * .383 - .02, -hole * .383, along));
}
float within = smoothstep(1. + vGate.w, 1. - vGate.w, r);
float ring = line(r - 1., .022) + .35 * line(r - 1.12, .006);
float ticks = line(r - 1.12, .035) * step(.86, fract(atan(vP.y, vP.x) * 5.7296));
vec3 cool = vec3(.55, .78, 1.), hot = mix(vec3(1., .5, .16), vec3(1., .86, .66), exp(-r * 2.6));
float busy = vGate.z * (.8 + .2 * sin(uT * 31.) * sin(uT * 13.7));
vec3 tint = mix(cool, hot, clamp(busy * 1.5, 0., 1.));
float light = ring * (.8 + .7 * busy) + ticks * .7 + within * (edge * (.5 + .9 * busy) + blade * (.07 + .34 * busy));
gl_FragColor = vec4(tint * light, min(light, 1.)) * vGate.x;
}
`,g0=`
${h_}
${p0}
attribute vec2 aOwn;
const float COMES = .32, LIFE = 2.9;
vec3 start, speed, a, b;
vec3 way(float t) {
if (t < COMES) return arc(a, b, uPlace.x * max(t, 0.) / COMES);
t -= COMES;
vec3 p = start + speed * t - vec3(0., ${(l0/2).toFixed(2)} * t * t, 0.);
return vec3(p.x, max(p.y, .03), p.z);
}
void main() {
float i = aOwn.x, rounds = uT / LIFE + aOwn.y, n = i + 61. * floor(rounds), t = fract(rounds) * LIFE;
int k = int(mod(i, 3.));
a = uFrom[k];
b = uTo[k];
vec3 c = arc(a, b, uPlace.x), back = normalize(a - b);
start = c + (vec3(h(n + 1.3), h(n + 2.9), h(n + 4.1)) - .5) * .34;
speed = back * mix(.2, 2.1, h(n + 5.3)) + vec3((h(n + 6.1) - .5) * 1.5, mix(.3, 2.9, h(n + 7.7) * h(n + 7.7)), mix(-.7, 1.7, h(n + 8.9)));
float tail = position.x, at = t - tail * mix(.09, .16, h(n + 3.7));
vec3 p = way(at), ahead = way(at + .012) - way(at - .012);
float falls = max(t - COMES, 0.), away;
float lands = (speed.y + sqrt(speed.y * speed.y + ${(l0*2).toFixed(1)} * (start.y - .03))) / ${l0.toFixed(1)};
float on = band(p, ahead, .016 * (1. - .7 * tail), uPx, away);
on *= step(h(i + 9.7), uGate[k].z) * uGate[k].x * smoothstep(0., .1, at) * smoothstep(lands + .12, lands - .02, falls);
float young = exp(-falls * 1.5), head = pow(1. - tail, 1.8);
vec3 tint = t < COMES ? vec3(.6, .82, 1.) : mix(vec3(1., .2, .05), vec3(1., .8, .5), young);
vC = vec4(tint, 1.) * on * head * (t < COMES ? .9 : 1.7 + 2.8 * young);
}
`,_0=class{uniforms;still;iris;sparks;from=$(3,()=>new F);to=$(3,()=>new F);state=$(3,()=>new F(0,1,0));place=new U;random=cd(29);sincePatter=0;fire=i_();constructor(e,t,n){this.uniforms=e,this.still=n;let i={uFrom:{value:this.from},uTo:{value:this.to},uGate:{value:this.state},uPlace:{value:this.place},uT:e.uT,uPx:e.uPx},a=cd(53),o=Float32Array.from({length:t*2},(e,t)=>t%2?a():t/2);this.sparks=__(t,new r(o,2),g0,i);let s=new v;s.setAttribute(`position`,new oe([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,1,3,2]);let c=Float32Array.from({length:3},(e,t)=>t);s.setAttribute(`aDoor`,new r(c,1)),s.instanceCount=3,this.iris=new l(s,new V({...im,uniforms:i,vertexShader:m0,fragmentShader:h0,side:2})),this.iris.frustumCulled=!1,this.iris.renderOrder=2,this.iris.visible=!1}clear(){for(let e of this.state)e.set(0,1,0)}step(e,t,n,r){let{state:i,from:a,to:o,uniforms:s,still:c}=this,{uMix:l,uForm:u,uAway:d,uLit:f,uC:p}=s,{def:m,doors:h,refused:g,share:_}=t,v=l.value>.85&&u.value>.85?Math.max(0,1-d.value*4):0,y=t=>c?1:1-Math.exp(-e*t);this.place.fromArray(s0[n]);let b=0,x=0,S=0,C=0,{fire:w}=this,T=s0[n][0];for(w.at.setScalar(0),m.links.forEach((t,n)=>{if(!h[n]||b===3)return;let[r,s]=[t.from,t.to].map(e=>m.nodes.findIndex(t=>t.id===e));a[b].copy(p.value[r]),o[b].copy(p.value[s]);let l=i[b],u=Math.min(1,f.value[r],f.value[s]),d=_===void 0?0:v*u;l.x+=c?d-l.x:gt.clamp(d-l.x,-e/d0,e/d0),l.y+=((_??1)-l.y)*y(5),l.z+=(f0(g[n])-l.z)*y(6);let E=l.z*l.x;E>S&&([S,x]=[E,b]),C+=E,w.at.addScaledVector(a[b],E*(1-T)).addScaledVector(o[b],E*T),b++});b<3;b++)i[b].set(0,1,0);if(C>0&&w.at.divideScalar(C),w.power=S,this.iris.visible=i.some(e=>e.x>.01),this.sparks.visible=!c&&S>.01,this.sincePatter+=e,!this.sparks.visible||this.sincePatter<u0||(this.sincePatter=0,this.random()>S*1.5))return;let[E,D]=[a[x],o[x]],O=(Math.sign(E.x-D.x)||1)*this.random()*2.6;r((E.x+D.x)/2+O+this.random()-.5,(E.z+D.z)/2+this.random()*3.2-.6)}},ev=1.5,tv=class{order;place;swap=0;shown;front=0;wanted;next;constructor(e,t){this.order=e,this.place=t}want(e){e!==this.wanted&&(this.wanted=e,this.next=void 0,e!==this.shown?.name&&this.order(e))}deliver(e){e.name===this.wanted&&e.name!==this.shown?.name&&(this.next=e)}step(e,t){let n=this.front;if(this.swap!==n){let r=this.wanted===this.shown?.name?1:2,i=t?1:e/ev*r;this.swap=n?Math.min(1,this.swap+i):Math.max(0,this.swap-i);return}if(!this.next)return;let r=this.shown?1-this.front:this.front;this.place(r,this.next),this.front=r,this.shown=this.next,this.next=void 0,t&&(this.swap=r)}},nv=80,rv=7,iv=.8,av=6.2,ov=16,sv=3.4,cv=2.4,lv=1,uv=.7;function dv(e,t){let n=Math.max(0,t)*uv,r=Math.abs(e)-n;if(r<=0)return e;let i=Math.max(0,t)-n;return Math.sign(e)*(n+(i&&i*(1-Math.exp(-r/i))))}var fv=e=>Math.max(0,e)*1.3,pv=(e,t,n)=>Math.min(n,Math.max(t,e)),mv=class{reducedMotion;turn=0;height=0;held=!1;asked={turn:0,height:0};before=0;speed=0;from;constructor(e){this.reducedMotion=e}grab(){this.held=!0,this.speed=0,this.before=this.asked.turn,this.from=void 0}drag(e,t){this.asked.turn-=e*nv,this.asked.height+=t*rv}release(){this.held=!1}nudge(e){this.from=void 0,this.asked.turn+=e}step(e,t){let{asked:n}=this;if(this.from??=t.turn,this.held){let r=(n.turn-this.before)/e;this.speed+=(r-this.speed)*(1-Math.exp(-e*20)),this.before=n.turn,this.from=t.turn}else if(Math.abs(t.turn-this.from)>lv){let t=this.reducedMotion?0:Math.exp(-e*cv);n.turn*=t,n.height*=t,this.speed=0}else this.reducedMotion||(n.turn+=this.speed*e,this.speed*=Math.exp(-e*sv));let[r,i]=[33+t.turn,33-t.turn],[a,o]=[t.height-iv,av-t.height];n.turn=pv(n.turn,-fv(r),fv(i)),n.height=pv(n.height,-fv(a),fv(o));let s=n.turn<0?r:i,c=n.height<0?a:o,l=this.reducedMotion?1:1-Math.exp(-e*ov);this.turn+=(dv(n.turn,s)-this.turn)*l,this.height+=(dv(n.height,c)-this.height)*l}},hv=1e3/60,gv=1e3/30,_v=3e3,ey=9e4,ty=1,ny=600,ry=class{tick=-1/0;drawn=-1/0;until=-1/0;due(e,t,n=!0){let r=e-this.tick;this.tick=e,t&&(this.until=e+ny);let i=e-this.drawn+r<=(n?hv:gv)+ty;return e>this.until&&i?!1:(this.drawn=e,!0)}},iy=class{last=0;notice(e){this.last=e}on(e,t){return e-this.last<(t?ey:_v)}},ay=5,oy=`
varying vec2 vU;
void main() {
vU = uv;
gl_Position = vec4(position.xy, 0., 1.);
}
`,sy=`
${mp}
varying vec2 vU;
uniform sampler2D tDepth;
uniform mat4 uUnproject, uCamera;
void main() {
vec4 q = uUnproject * vec4(vec3(vU, texture2D(tDepth, vU).r) * 2. - 1., 1.);
vec3 p = q.xyz / q.w;
float l = length(p);
vec3 eye = uCamera[3].xyz, ray = mat3(uCamera) * (p / l);
gl_FragColor = vec4(airLight(eye, ray, min(l, 45.)) * smoothstep(6., 34., uWave), 1.);
}
`,cy=`
uniform sampler2D tDepth;
uniform float uFocus, uSoft;
uniform vec2 uClip;
float blurAt(vec2 uv) {
float z = uClip.x * uClip.y / (uClip.y - texture2D(tDepth, uv).r * (uClip.y - uClip.x));
float off = z - uFocus;
return uSoft * (off > 0. ? smoothstep(3., 13., off) : smoothstep(3., 8., -off));
}
float free(float alpha) { return 1. - clamp((alpha - 1.06) * 12., 0., 1.); }
`,ly=`
${cy}
varying vec2 vU;
uniform sampler2D tScene;
uniform vec2 uTexel;
void main() {
float a = min(blurAt(vU + uTexel), blurAt(vU - uTexel));
a = min(a, min(blurAt(vU + uTexel * vec2(1, -1)), blurAt(vU + uTexel * vec2(-1, 1))));
vec4 c = texture2D(tScene, vU);
a *= free(c.a);
gl_FragColor = vec4(min(c.rgb, vec3(8.)) * a, a);
}
`,uy=`
#define TAPS 16
varying vec2 vU;
uniform sampler2D tHalf;
uniform vec2 uReach;
void main() {
vec4 sum = texture2D(tHalf, vU);
float radius = sum.a > .02 ? sum.a : 1.;
for (int i = 0; i < TAPS; i++) {
float a = float(i) * 2.39996, r = sqrt((float(i) + .5) / float(TAPS));
sum += texture2D(tHalf, vU + vec2(cos(a), sin(a)) * r * radius * uReach);
}
gl_FragColor = vec4(sum.rgb / max(sum.a, 1e-4), min(sum.a, 1.));
}
`,dy=`
varying vec2 vU;
uniform sampler2D tAirLight;
uniform vec2 uAirSize;
void main() {
vec2 corner = (vU * (uAirSize + 1.) - .5) / uAirSize, one = 1. / uAirSize;
vec3 c = texture2D(tAirLight, corner + one).rgb + texture2D(tAirLight, corner - one).rgb;
c += texture2D(tAirLight, corner + one * vec2(1, -1)).rgb + texture2D(tAirLight, corner + one * vec2(-1, 1)).rgb;
gl_FragColor = vec4(c * .25, 1.);
}
`,fy=`
${cy}
varying vec2 vU;
uniform sampler2D tScene, tBloom, tGathered, tSoft;
uniform vec2 uAirSize, uHalfSize;
uniform float uT, uAspect;
vec3 film(vec3 x) {
x *= .92;
return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.);
}
void main() {
vec2 q = vU - .5;
float e = length(q * vec2(min(uAspect, 1.6), 1.));
vec2 split = q * e * e * .0018;
vec4 here = texture2D(tScene, vU);
vec3 c = vec3(texture2D(tScene, vU + split).r, here.g, texture2D(tScene, vU - split).b);
if (uSoft > 0.) {
vec4 soft = texture2D(tSoft, vU);
c = mix(c, soft.rgb, smoothstep(0., .3, blurAt(vU)) * free(here.a) * soft.a);
}
c += texture2D(tBloom, vU).rgb * .15;
c += texture2D(tGathered, (vU * uAirSize + .5) / uHalfSize).rgb;
c *= 1. - smoothstep(.35, 1.05, e) * .72;
c = film(c * 1.12);
c = mix(c, c * c * (3. - 2. * c), .35);
c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c));
float grain = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233)) + floor(uT * 24.) * 3.7) * 43758.5453) - .5;
gl_FragColor = vec4(c + grain * .045 * (1. - c * .6), 1.);
}
`,py=(e={})=>new le(4,4,{type:i,depthBuffer:!1,...e}),my=e=>py(e?{format:E,type:ue}:{}),hy=(e,t)=>new V({uniforms:e,vertexShader:oy,fragmentShader:t,depthTest:!1,depthWrite:!1}),gy=.005,_y=class{uniforms;main;downs;ups;airLight;halved=py();blurred=py();quad=new l(new te(2,2));camera=new at(-1,1,1,-1,0,1);down=hy({tSource:{value:null},uTexel:{value:new U},uFirst:{value:0}},`
varying vec2 vU;
uniform sampler2D tSource;
uniform vec2 uTexel;
uniform float uFirst;
void main() {
vec3 c = texture2D(tSource, vU).rgb * 4.;
c += texture2D(tSource, vU + uTexel).rgb + texture2D(tSource, vU + uTexel * vec2(-1, 1)).rgb;
c += texture2D(tSource, vU + uTexel * vec2(1, -1)).rgb + texture2D(tSource, vU - uTexel).rgb;
c /= 8.;
if (uFirst > .5) c = min(c * smoothstep(.16, 1.1, max(c.r, max(c.g, c.b))), vec3(6.));
gl_FragColor = vec4(c, 1.);
}
`);up=hy({tSource:{value:null},tBase:{value:null},uTexel:{value:new U}},`
varying vec2 vU;
uniform sampler2D tSource, tBase;
uniform vec2 uTexel;
void main() {
vec3 c = vec3(0.);
for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++)
c += texture2D(tSource, vU + vec2(x, y) * uTexel).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.);
gl_FragColor = vec4(c / 16. * .85 + texture2D(tBase, vU).rgb, 1.);
}
`);air;halve;soft;gather;lens;focus;constructor(e,t,n){this.uniforms=e,this.downs=$(ay,()=>my(n)),this.ups=$(4,()=>my(n)),this.airLight=my(n),this.main=py({depthBuffer:!0,samples:t.msaa,depthTexture:new ft(4,4,nt)}),this.air=hy({...e,tDepth:{value:this.main.depthTexture},uUnproject:{value:new O},uCamera:{value:new O}},sy),this.quad.frustumCulled=!1,this.focus={tDepth:{value:this.main.depthTexture},uFocus:{value:12},uSoft:{value:0},uClip:{value:new U(.1,90)}},this.halve=hy({...this.focus,tScene:{value:this.main.texture},uTexel:{value:new U}},ly),this.soft=hy({tHalf:{value:this.halved.texture},uReach:{value:new U}},uy);let r={uAirSize:{value:new U(1,1)}};this.gather=hy({...r,tAirLight:{value:this.airLight.texture}},dy),this.lens=hy({...this.focus,tScene:{value:this.main.texture},tSoft:{value:this.blurred.texture},tBloom:{value:this.ups[0].texture},...r,tGathered:{value:this.halved.texture},uHalfSize:{value:new U(1,1)},uT:e.uT,uAspect:{value:1}},fy)}compile(e){let{halve:t,soft:n,air:r,gather:i,down:a,up:o,lens:s}=this;return Promise.all([t,n,r,i,a,o,s].map(t=>(this.quad.material=t,e.setRenderTarget(t===s?null:this.halved),e.compileAsync(this.quad,this.camera))))}passes(e){let{halve:t,soft:n,air:r,gather:i,down:a,up:o,lens:s}=this;return[()=>this.pass(e,t,this.halved),()=>this.pass(e,n,this.blurred),()=>this.pass(e,r,this.airLight),()=>this.pass(e,i,this.halved),()=>this.pass(e,a,this.downs[0]),()=>this.pass(e,o,this.ups[0]),()=>{this.pass(e,s,null),e.clear()}].map(t=>()=>{e.setRenderTarget(this.main),t()})}resize(e,t,n){this.main.samples!==n&&(this.main.samples=n,this.main.dispose());let r=(e,t)=>Math.max(2,e>>t);this.main.setSize(e,t),this.downs.forEach((n,i)=>n.setSize(r(e,i+1),r(t,i+1))),this.ups.forEach((n,i)=>n.setSize(r(e,i+1),r(t,i+1)));let i=Math.max(2,Math.floor(e/3)),a=Math.max(2,Math.floor(t/3));this.airLight.setSize(i,a);for(let n of[this.halved,this.blurred])n.setSize(r(e,1),r(t,1));this.halve.uniforms.uTexel.value.set(1/e,1/t),this.soft.uniforms.uReach.value.set(gy*t/e,gy),this.gather.uniforms.uAirSize.value.set(i,a),this.lens.uniforms.uHalfSize.value.set(this.halved.width,this.halved.height),this.lens.uniforms.uAspect.value=e/t}render(e,t,n,r){let{down:i,up:a,air:o,gather:s,lens:c,halved:l,airLight:u}=this;this.focus.uClip.value.set(t.near,t.far),this.focus.uFocus.value=n,this.focus.uSoft.value=r?gt.smoothstep(this.uniforms.uWave.value,20,50):0,this.focus.uSoft.value>0&&(this.pass(e,this.halve,this.halved),this.pass(e,this.soft,this.blurred)),o.uniforms.uUnproject.value.copy(t.projectionMatrixInverse),o.uniforms.uCamera.value.copy(t.matrixWorld),this.pass(e,o,u),l.viewport.set(0,0,u.width+1,u.height+1),this.pass(e,s,l),l.viewport.set(0,0,l.width,l.height);let d=this.main;this.downs.forEach((t,n)=>{i.uniforms.tSource.value=d.texture,i.uniforms.uTexel.value.set(1/d.width,1/d.height),i.uniforms.uFirst.value=+!n,this.pass(e,i,t),d=t});for(let t=3;t>=0;t--)a.uniforms.tSource.value=d.texture,a.uniforms.tBase.value=this.downs[t].texture,a.uniforms.uTexel.value.set(1/d.width,1/d.height),d=this.ups[t],this.pass(e,a,d);this.pass(e,c,null)}pass(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.quad,this.camera)}},e2={high:{dpr:1.5,particles:11e4,packets:5200,dust:2600,rain:1400,reflectionScale:.34,reflectionEvery:1,msaa:4,beamSteps:12,softFocus:!0},phone:{dpr:1.4,particles:36e3,packets:2600,dust:900,rain:420,reflectionScale:.3,reflectionEvery:3,msaa:0,beamSteps:5,softFocus:!1},low:{dpr:.6,particles:18e3,packets:1600,dust:300,rain:0,reflectionScale:.25,reflectionEvery:6,msaa:0,beamSteps:0,softFocus:!1}};function t2(e,t){return/swiftshader|llvmpipe|softpipe|basic render|software/i.test(e)?`low`:t?`phone`:`high`}var n2=[e=>e.softFocus=!1,e=>e.beamSteps=0,e=>e.reflectionEvery=Math.max(e.reflectionEvery,4),e=>e.dpr=Math.min(e.dpr,1),e=>e.dpr=Math.min(e.dpr,.75)],r2=n2.length;function i2(e,t=0){let n={...e2[e]};for(let e of n2.slice(0,t))e(n);return n}var a2=1.4,o2=({msaa:e},t)=>t>=a2?Math.min(e,2):e,s2=45,c2=2e3,l2=250,u2=class{rung;onLower;frames=[];elapsed=0;slow=0;before=0;useless=0;done=!1;constructor(e,t){this.rung=e,this.onLower=t}frame(e){if(this.done)return;if(e>l2){this.frames=[],this.elapsed=0;return}if(this.frames.push(e),this.elapsed+=e,this.elapsed<c2)return;let t=this.frames.sort((e,t)=>e-t).slice(0,Math.max(1,Math.floor(this.frames.length*.95))),n=1e3*t.length/t.reduce((e,t)=>e+t,0);this.frames=[],this.elapsed=0,this.before&&(this.useless=n<this.before*1.05?this.useless+1:0,this.before=0,this.useless>=2)?this.done=!0:n>=s2?this.slow=0:++this.slow<2||(this.slow=0,this.rung>=r2?this.done=!0:(this.before=n,this.onLower(++this.rung)))}},d2=`hall.quality`,f2=12096e5;function p2(e){try{let t=JSON.parse(localStorage.getItem(d2)??`null`);return!t||t.gpu!==e||!(Date.now()-t.at<f2)?0:Number.isInteger(t.rung)?Math.min(r2,Math.max(0,t.rung-1)):0}catch{return 0}}function m2(e,t){try{localStorage.setItem(d2,JSON.stringify({gpu:e,rung:t,at:Date.now()}))}catch{}}var h2=9,g2=.72,_2=.84,e4=1.3,t4=new F(.62,.8,1),n4=new F(1,.5,.17),r4=e=>1-Math.exp(-e/h2),i4=`
attribute vec4 aSeed;
uniform float uT, uPx;
uniform vec4 uKnot;
uniform vec3 uState;
varying vec4 vC;
float h(float n) { return fract(sin(n * 91.345) * 47453.5453); }
void main() {
float i = floor(aSeed.x * 16.), grown = smoothstep(0., .12, uState.x * 1.15 - i / 16.);
vec3 n = normalize(vec3(h(i + 1.), h(i + 2.3), h(i + 5.7)) - .5);
float swing = uT * (h(i + 9.1) - .5) * .9;
n.xz = mat2(cos(swing), -sin(swing), sin(swing), cos(swing)) * n.xz;
vec3 u = normalize(cross(n, vec3(.31, 1., .17))), v = cross(n, u);
float a = 6.2832 * (aSeed.y + uT * (.16 + .22 * h(i + 3.9)));
float far = .66 + .34 * sin(a * 2. + 6.28 * h(i + 7.7));
vec3 p = (u * cos(a) + v * sin(a)) * far + n * .42 * sin(a * 3. + 6.28 * h(i + 4.2));
p = uKnot.xyz + p * uKnot.w + (fract(aSeed.w * vec3(13., 31., 57.)) - .5) * .012;
float t = uState.y;
p += (p - uKnot.xyz) * t * 2.2;
p.y = mix(p.y, .03, t * t * (.55 + .45 * aSeed.z));
vec4 mv = viewMatrix * vec4(p, 1.);
gl_Position = projectionMatrix * mv;
float call = step(.97, aSeed.z);
gl_PointSize = max(1.2, mix(.021, .062, call) * uPx / -mv.z);
vec3 tint = mix(vec3(.66, .82, 1.), vec3(1., .46, .13), clamp(uState.x * 1.25 - .3 + .5 * (h(i + 6.4) - .5), 0., 1.));
vC = vec4(mix(tint, vec3(1., .95, .88), call * .55), uState.z * grown * mix(.95, 2.4, call) * (1. - t));
}
`,a4=class{uniforms;still;mesh;size=0;place=new z;state=new F;end=new F;fire=i_();queue=-1;inside=0;constructor(e,t,n){this.uniforms=e,this.still=n;let r=cd(41),i=Float32Array.from({length:t*4},()=>r());this.mesh=n_({position:new H(new Float32Array(t*3),3),aSeed:new H(i,4)},i4,{uPx:e.uPx,uT:e.uT,uKnot:{value:this.place},uState:{value:this.state}}),this.mesh.renderOrder=2,this.mesh.visible=!1}clear(){this.size=this.inside=this.state.y=this.fire.power=0,this.queue=-1,this.mesh.visible=!1}step(e,{def:t,nodes:n}){let{state:r,uniforms:i,place:a,end:o}=this,s=e=>n[t.nodes[e].id].again;this.size<.02&&(this.queue=t.nodes.reduce((e,t,r)=>n[t.id].again>(e<0?.1:s(e))?r:e,-1));let c=this.queue;if(this.fire.power=0,c<0)return void(this.mesh.visible=!1);let l=n[t.nodes[c].id],u=n[t.links.find(e=>e.from===t.nodes[c].id).to],d=t=>1-Math.exp(-e*t);if((l.breaker||!l.bypassed)&&!this.still){if(r.y+=e/e4,r.y>=1)return this.clear()}else r.y=0,this.size+=(r4(l.again)-this.size)*d(this.still?60:5);this.inside+=(Number(u.down<=0)-this.inside)*d(this.still?60:4.5);let f=_2+.16000000000000003*this.inside,p=Math.sin(f*Math.PI);o.copy(i.uC.value[c]).lerp(i.uAfter.value[c],f);let m=g2*Math.sqrt(this.size)*(1-.45*this.inside);a.set(o.x,o.y+p*.22,o.z+p*.5,m),r.x=this.size,r.z=Math.min(1,this.size*8)*i.uCable.value[c]*Math.min(1,i.uLit.value[c])*(1-Math.min(1,i.uAway.value*4)),this.mesh.visible=this.size>.02&&r.z>.01,this.fire.at.set(a.x,a.y,a.z),this.fire.tint.copy(t4).lerp(n4,Math.min(1,this.size*1.4)),this.fire.power=this.size*r.z*(1-r.y)}},o4=[0,10,20,32,46,62],s4=[0,-9,7,14].flatMap(e=>o4.flatMap(t=>t?[[t,e],[-t,e]]:[[0,e]])),c4=2,l4=.6,u4=5,d4=90,f4=3,p4=(e,t,n,r)=>Math.max(0,Math.min(t,r)-Math.max(e,n));function m4(e,t,n,r,i,a){let{x:o,y:s,wide:c,tall:l}=e[n],[u,d]=[o+r-c/2-f4,o+r+c/2+f4],[f,p]=[s+i,s+i+l],m=u4*Math.hypot(r,i*2);return m+=40*(Math.max(0,-u)+Math.max(0,d-a)),e.forEach((e,t)=>{if(t===n||!e.wide)return;let r=e.x+e.dx,i=e.y+e.dy,a=p4(u,d,r-e.wide/2,r+e.wide/2);a&&(m+=c4*a*p4(f,p,i,i+e.tall))}),t.forEach((e,t)=>{if(t===n)return;let r=p4(u,d,e.x-e.halfWidth,e.x+e.halfWidth);r&&(m+=l4*r*p4(f,p,e.y-e.halfHeight,e.y+e.halfHeight))}),m}function h4(e,t,n){for(let r=0;r<2;r++)e.forEach((r,i)=>{if(!r.wide)return;let a=(r,a)=>m4(e,t,i,r,a,n),o=a(r.dx,r.dy)-(r.dx||r.dy?d4:0);for(let[e,t]of s4){let n=a(e,t);n<o-1&&([o,r.dx,r.dy]=[n,e,t])}})}var g4=1.35,_4=.6,e3=3,t3=12,n3=.9,r3=3;function i3(e,t){let n=t=>{let r={ids:[t],share:1};for(let i of e.links){if(i.from!==t)continue;let e=n(i.to),[a,o]=[[t,...e.ids],i.share*e.share],s=a.length-r.ids.length;(s>0||s===0&&o>r.share)&&(r={ids:a,share:o})}return r};return n(t).ids}var a3=e=>e*e*(3-2*e);function o3(e,t,n,r){let i=Math.sin(r*Math.PI);return e.x=t.x+(n.x-t.x)*r,e.y=t.y+(n.y-t.y)*r+i*.22,e.z=t.z+(n.z-t.z)*r+i*.5,e}var s3=class{route;spent=new Map;answers;answered;done;failed;closing=!1;over=!1;back=0;closed=0;leg=0;way=0;stay=0;held=0;constructor(e,t){let{links:n}=e.def;this.route=i3(e.def,t);let{route:r}=this,i=r.findIndex((t,i)=>n.some((n,a)=>e.later[a]&&n.from===t&&n.to===r[i+1]));this.answers=i<0?r.length-1:i}get here(){return this.route[this.way>.6?this.leg+1:this.leg]}get link(){if(this.replying){let e=this.answers-Math.floor(this.back);return[this.route[e-1],this.route[e]]}return this.way>0?[this.route[this.leg],this.route[this.leg+1]]:void 0}takes(e,t){let n=this.route.indexOf(e);return n>=0&&this.route[n+1]===t&&(this.failed===void 0||n<this.leg)}shines(e){return this.failed===void 0?this.route.includes(e):this.passed(e)}get replying(){return this.back>0&&this.back<this.answers}passed(e){let t=this.route.indexOf(e);return t>=0&&t<=this.leg}step(e,t){if(this.replying){if(this.back=Math.min(this.back+e/n3,this.answers),this.replying)return;this.answered=Math.max(t.latency,this.total(this.answers))}if(this.closing){this.closed+=e,this.over=this.closed>r3;return}if(this.way>0){if(this.way+=e/g4,this.way<1)return;this.leg++,this.way=this.stay=this.held=0}this.stay+=e;let n=this.route[this.leg],r=this.route[this.leg+1],{wait:i,down:a,bypassed:o}=t.nodes[n];if(o){this.way=1e-6;return}let s=r!==void 0&&t.nodes[r].bypassed,c=s&&t.nodes[r].open>0;s&&(r=this.route[this.leg+2]);let l=a>0||r!==void 0&&t.nodes[r].down>0;l&&!c&&(this.held+=e),(c?this.stay>=_4:s&&this.held>3)?(this.spent.set(n,tn+i+Math.min(this.held,3)),this.failed=this.total(this.leg),this.closing=!0):(this.stay>t3&&(this.over=!0),l||this.stay<_4+Math.min(i,e3)||(this.leg>0&&!this.spent.has(n)&&this.spent.set(n,tn+i+this.held),r||(this.closing=!0,this.done=this.total(this.leg)),this.leg===this.answers&&this.answered===void 0&&this.leg>0?this.back=1e-6:r&&(this.way=1e-6)))}total(e){return this.route.slice(0,e+1).reduce((e,t)=>e+(this.spent.get(t)??0),0)}at(e,t){let n=this.route[this.leg],r=this.route[this.leg+1]??n;return o3(e,t(n),t(r),a3(Math.min(1,this.way)))}answerAt(e,t){if(!this.replying)return;let[n,r]=this.link;return o3(e,t(n),t(r),1-this.back%1)}},c3={wide:{behind:1.5,above:.45,front:4.7,ahead:.35},side:{behind:1.2,above:.3,front:5,ahead:.3},tall:{behind:0,above:.9,front:5.6,ahead:0}};function l3({x:e,y:t,z:n},r){let{behind:i,above:a,front:o,ahead:s}=c3[r],[c,l]=[e-i,n+o];return{turn:Math.atan2(c,l)*180/Math.PI,height:Math.max(.9,t+a),back:Math.hypot(c,l),look:t,fov:r===`side`?40:46,shift:0,lift:.05,pan:e+s}}var u3=3,d3=1.2;function f3(e){let t=Math.min(1,Math.max(0,(e-u3)/7));return t*t*(3-2*t)}var p3=`
${up}
${pp}
uniform float uPx;
attribute vec3 aDrop;
varying vec2 vU;
varying vec3 vC;
varying float vHit;
const float FALL = 12.6, SPEED = 9.5, HIT = 2.4;
void main() {
float way = uT * SPEED * (.9 + .2 * aDrop.y) + aDrop.z * 200., round = floor(way / (FALL + HIT));
way -= round * (FALL + HIT);
float turn = aDrop.x * 6.2832 + round * 2.39996, far = sqrt(fract(aDrop.y + round * .618034)) * (OCULUS_R - .3);
vec3 p = vec3(OCULUS.x + cos(turn) * far, FALL - way, OCULUS.z + sin(turn) * far);
vHit = clamp((way - FALL) / HIT, 0., 1.);
p.y = max(p.y, 0.);
vU = position.xy;
float away = max(-(viewMatrix * vec4(p, 1.)).z, .1);
float pixel = away / uPx, wide = max(.005, pixel * .8);
vec3 side = normalize(vec3(cameraPosition.z - p.z, 0., p.x - cameraPosition.x));
vec3 q = vHit > 0. ? p + vec3(vU.x, .06, vU.y * 2. - 1.) * .24 : p + side * vU.x * wide + vec3(0., vU.y * .42, 0.);
gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.);
float near = length(p - vec3(clamp(p.x, -3., 3.), 3.2, 0.));
vec3 light = uCool * .14 + uBeam * moonAt(p) * .55 + uGlow * uHolo * .5 * exp(-near * .8);
vC = light * smoothstep(1.5, 5., away) * mix(min(1., .011 / wide), 1.3 * (1. - vHit) * (1. - vHit), step(1e-4, vHit));
}
`,m3=`
varying vec2 vU;
varying vec3 vC;
varying float vHit;
void main() {
float a;
if (vHit > 0.) a = smoothstep(.22, .0, abs(length(vec2(vU.x, vU.y * 2. - 1.)) - .12 - .66 * vHit));
else a = (1. - vU.x * vU.x) * smoothstep(0., .15, vU.y) * smoothstep(1., .3, vU.y);
gl_FragColor = vec4(vC, .7) * a;
}
`,h3=class{most;mesh;constructor(e,t){this.most=t;let n=new v;n.setAttribute(`position`,new oe([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let i=cd(23),a=Float32Array.from({length:t*3},()=>i());n.setAttribute(`aDrop`,new r(a,3)),n.instanceCount=1,this.mesh=new l(n,new V({...im,uniforms:{...e},vertexShader:p3,fragmentShader:m3,side:2})),this.mesh.frustumCulled=!1}fall(e){this.mesh.geometry.instanceCount=Math.round(this.most*e)}},g3=Math.cos(24*Math.PI/180),_3=1/512;function e6(e){let t=e.getAttribute(`position`).array,n=e.getIndex().array,r=new Map,i=t.length/3,a=new Uint32Array(i),o=e=>Math.round(e/_3)+32768;for(let e=0;e<i;e++){let[n,i,s]=[t[e*3],t[e*3+1],t[e*3+2]],c=(o(n)*65536+o(i))*65536+o(s),l=r.get(c);l===void 0&&r.set(c,l=r.size),a[e]=l}let s=n.length/3,c=new Float32Array(s*3),l=new Map,u=[],d=(e,n)=>{for(let r of[e,n])u.push(t[r*3],t[r*3+1],t[r*3+2])};for(let e=0;e<s;e++){let[r,o,s]=[n[e*3],n[e*3+1],n[e*3+2]];if(a[r]===a[o]||a[o]===a[s]||a[s]===a[r])continue;let[u,f,p]=[t[r*3],t[r*3+1],t[r*3+2]],[m,h,g]=[t[o*3]-u,t[o*3+1]-f,t[o*3+2]-p],[_,v,y]=[t[s*3]-u,t[s*3+1]-f,t[s*3+2]-p],[b,x,S]=[h*y-g*v,g*_-m*y,m*v-h*_],C=Math.sqrt(b*b+x*x+S*S)||1;c[e*3]=b/C,c[e*3+1]=x/C,c[e*3+2]=S/C;for(let t=0;t<3;t++){let[r,o]=[n[e*3+t],n[e*3+(t+1)%3]],s=a[o]*i+a[r],u=l.get(s);if(u!==void 0&&u>=0){let t=Math.floor(u/3)*3;c[e*3]*c[t]+c[e*3+1]*c[t+1]+c[e*3+2]*c[t+2]<=g3&&d(r,o),l.set(s,-1)}else{let n=a[r]*i+a[o];l.has(n)||l.set(n,e*3+t)}}}for(let e of l.values()){if(e<0)continue;let t=Math.floor(e/3)*3;d(n[e],n[t+(e-t+1)%3])}return u}var t6=`
${fp}
${gp}
void main() {
float d = length(vP - CENTRE);
if (d > uWave) discard;
float inside = drawing(vP);
if (inside > 0.) { gl_FragColor = paper(vP, normalize(vN), inside); return; }
vec3 n = normalize(vN), u, v;
vec2 q = across(vP, n, u, v);
vec3 concrete = texture2D(tConcrete, q * .25).rgb - .5;
float tone = concrete.g, wide = texture2D(tConcrete, q.yx * .061 + .37).g - .5;
vec2 bump = concrete.rb;
vec3 bumped = normalize(n + (u * bump.x + v * bump.y) * 1.9);
float damp = smoothstep(1.6, 0., vP.y + wide * 3.) * .35 + smoothstep(8.5, 12., vP.y + wide * 5.) * .3;
vec3 albedo = vec3(.36, .35, .335) * clamp(1. + tone * 2.1 + wide * 1.3, .15, 1.8) * (1. - damp);
vec3 c = albedo * (relit(bakedAt(vL), n, bumped) + caustics(vP, bumped) * CAUSTICS + blaze(vP, bumped) + torch(vP, bumped));
c += band(d) * vec3(.30, .50, 1.);
gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}
`,n6=`
${fp}
${gp}
void main() {
float d = length(vP - CENTRE);
if (d > uWave) discard;
float inside = drawing(vP);
if (inside > 0.) { gl_FragColor = paper(vP, normalize(vN), inside); return; }
vec3 n = normalize(vN), u, v;
vec2 q = across(vP, n, u, v);
vec3 c = vec3(.11, .115, .12) * (.7 + texture2D(tConcrete, q * .4).g * .6) * lightFrom(bakedAt(vL), vP);
c += vec3(.11, .115, .12) * (caustics(vP, n) * CAUSTICS + blaze(vP, n) + torch(vP, n));
if (n.y < -.7) {
float r = length(vP.xz), a = atan(vP.x, vP.z);
vec2 cell = vec2(r / .115, a * floor(r / .115 + .5) * 1.2);
float dot_ = smoothstep(.30, .12, length(fract(cell + .5) - .5));
float run = .55 + .45 * sin(uT * 1.6 - a * 3. + r * 2.);
c += uGlow * uHolo * dot_ * run * 2.4 * mains(vP);
}
c += band(d) * vec3(.30, .50, 1.);
gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}
`,r6=hp.replace(`attribute vec2 aLight;`,`attribute vec2 aLight, aPanel;
varying vec2 vF;`).replace(`vL = aLight;`,`vL = aLight;
  vF = aPanel / 512.;`),i6=`
${fp}
${gp}
uniform float uCount;
varying vec2 vF;
void main() {
float d = length(vP - CENTRE);
if (d > uWave) discard;
float inside = drawing(vP);
if (inside > 0.) { gl_FragColor = paper(vP, normalize(vN), inside); return; }
vec3 n = normalize(vN);
vec3 stored = bakedAt(vL);
vec3 c = vec3(.10, .105, .11) * (lightFrom(stored, vP) + blaze(vP, n) + torch(vP, n) * 1.6);
if (vF.x > -.5) {
float unit = .135, slot = min(floor(vF.x), 3.), across_ = (fract(vF.x) - .5) * .9;
float bay = floor(atan(vP.x, -vP.z) / .314159 + .5);
float id = bay * 4. + slot + 40.;
float row = floor(vF.y / unit), fy = fract(vF.y / unit);
float frame = max(step(.375, abs(across_)), step(3.5, vF.y));
float groove = smoothstep(0., .2, fy) * smoothstep(1., .8, fy);
c *= mix(.35 + .9 * groove * (.6 + .8 * h1(vec2(row, id))), 1.5, frame);
vec3 r = reflect(normalize(vP - cameraPosition), n);
c += lightFrom(stored * vec3(.2, .8, 1.), vP) * pow(max(1. - abs(r.y), 0.), 6.) * .05 * groove;
vec4 s = uN[int(mod(id, uCount))];
if (frame < .5) {
vec2 grid = vec2((across_ + .375) / .075, vF.y / unit);
vec2 cell = floor(grid), cu = fract(grid) - .5;
float h = h1(cell + id * 17.);
float blink = step(.42, h1(vec2(floor(uT * (1. + s.x * 7.) + h * 31.), h * 97.)));
float lamp = smoothstep(.24, .10, length(cu * vec2(1., unit / .075)));
float near = smoothstep(40., 12., length(cameraPosition - vP));
vec3 lc = mix(mix(vec3(.45, .75, 1.), vec3(1., .72, .38), step(.7, fract(h * 13.))), vec3(1., .55, .16), s.z);
float place = step(cell.x, 2. + floor(h1(vec2(cell.y, id)) * 3.)) * step(.35, h1(vec2(cell.y * 3.1, id)));
c += mains(vP) * lc * step(.45, h) * place * (lamp * near * 3. + (1. - near) * .10) * (.12 + .88 * blink) * (.35 + s.x * .8) * (1. - s.y);
float alarm = step(.975, h1(cell * 1.7 + id)) * s.y * (.55 + .45 * sin(uT * 5.));
c += vec3(1., .16, .06) * alarm * (lamp * near * 5. + (1. - near) * .4);
}
}
c += band(d) * vec3(.30, .50, 1.);
gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}
`,a6=`
attribute vec3 aLit;
varying vec3 vP, vA;
void main() {
vP = position;
vA = aLit;
gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
}
`,o6=`
${fp}
varying vec3 vP, vA;
void main() {
float d = length(vP - CENTRE);
if (d > uWave) discard;
float inside = drawing(vP);
if (inside > 0.) { gl_FragColor = vec4(.11, .22, .48, 1.2); return; }
vec3 n = normalize(cross(dFdx(vP), dFdy(vP)));
vec3 c = lightFrom(amounts(vA), vP) * (.10 + .22 * pow(abs(n.y), 2.)) + (blaze(vP, n) + torch(vP, n)) * .12;
gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}
`,s6=`
attribute vec3 aLit;
attribute vec2 aSprite, aLeaf;
uniform float uT;
varying vec3 vP, vA;
varying vec2 vS;
varying float vTone;
void main() {
vP = position;
vP += vec3(sin(uT * .9 + position.z * 1.7 + position.y), 0., cos(uT * .7 + position.x * 1.9)) * .035 * aLeaf.y;
vA = aLit;
vS = aSprite;
vTone = aLeaf.x;
gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
}
`,c6=`
${fp}
uniform sampler2D tLeaves;
varying vec3 vP, vA;
varying vec2 vS;
varying float vTone;
void main() {
if (length(vP - CENTRE) > uWave || drawing(vP) > 0.) discard;
vec2 uv = vec2(vS.x * .5, vS.y);
float cut = texture2D(tLeaves, uv + vec2(.5, 0.), -.7).r;
float a = (cut - .42) / max(fwidth(cut), .06) + .5;
if (a < .35) discard;
float tone = texture2D(tLeaves, uv).r * vTone;
vec3 albedo = mix(vec3(.018, .040, .012), vec3(.30, .40, .075), tone * tone);
vec3 a3 = amounts(vA) * vec3(1.3, 3.2, 1.2);
vec3 c = albedo * (lightFrom(a3, vP) + blaze(vP, normalize(uBlaze.xyz - vP)) * .8 + torch(vP, normalize(uTorchAt - vP)) * .9);
gl_FragColor = vec4(fog(c, vP, cameraPosition), clamp(a, 0., 1.));
}
`,l6=`
varying vec3 vP;
void main() {
vP = position;
gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
gl_Position.z -= .0006 * gl_Position.w;
}
`,u6=`
${fp}
varying vec3 vP;
void main() {
float d = length(vP - CENTRE);
float a = step(d, uLines) * smoothstep(uWave - 2., uWave + .5, d) * step(uWave, 49.);
a += smoothstep(uPulse - 3., uPulse, d) * step(d, uPulse) * smoothstep(34., 4., uPulse) * .5;
float tip = smoothstep(uLines - 1.5, uLines, d);
vec3 c = vec3(.22, .36, .72) * (.5 + tip * 2.) * a * exp(-d * .03);
float inked = step(0., drawing(vP));
gl_FragColor = vec4(c + vec3(.34, .56, .95) * inked * .75, a + inked);
}
`,d6=`
${fp}
varying vec3 vP;
void main() {
if (uWave < 14. || drawing(vP) > 0.) discard;
float cloud = fbm(vP.xz * .16 + uT * .01);
gl_FragColor = vec4(uCool * (.05 + .13 * cloud) * (1. + 5. * uFlash) * smoothstep(14., 30., uWave), 1.);
}
`;function f6(e,t){let{parts:n,textures:r}=t,i={...e,...r},a=(e,t,n={})=>new V({side:2,uniforms:i,vertexShader:e,fragmentShader:t,...n}),o=new tt(7,24).rotateX(Math.PI/2).translate(0,14.4,-1.5),s=new T;s.add(new l(n.racks,a(r6,i6)),new l(n.room,a(hp,t6)),new l(n.rig,a(hp,n6)),new l(n.metal,a(a6,o6)),new l(n.plants,a(s6,c6,{alphaToCoverage:!0})),new l(o,a(l6,d6)),new g(function(e){let t=new oe(e.flatMap(e6),3);return new L().setAttribute(`position`,t)}([n.room,n.rig,n.racks]),new V({...im,uniforms:e,vertexShader:l6,fragmentShader:u6})));for(let e of s.children)e.frustumCulled=!1;return s.children.at(-1).layers.enable(1),s}var p6=56,m6=60,h6=`
attribute float aAge;
uniform float uPx, uT, uOn;
uniform vec3 uTint;
varying vec4 vC;
void main() {
float young = 1. - aAge;
vec3 stray = sin(vec3(17., 29., 41.) * aAge * 9. + uT * vec3(1.3, 1.1, 1.7));
vec4 mv = viewMatrix * vec4(position + stray * .11 * aAge, 1.);
gl_Position = projectionMatrix * mv;
bool head = aAge == 0.;
gl_PointSize = max(1.5, (head ? .19 : .085 * young + .02) * uPx / -mv.z);
vC = vec4(mix(uTint, vec3(1.), .55 * young * young), uOn * (head ? 3.2 : 1.5 * young * young));
}
`,g6=class{mesh;place=new H(new Float32Array(168),3);on={value:0};owed=0;constructor(e,t){let n=Float32Array.from({length:p6},(e,t)=>t/p6);this.mesh=n_({position:this.place,aAge:new H(n,1)},h6,{uPx:e.uPx,uT:e.uT,uOn:this.on,uTint:{value:t}}),this.mesh.renderOrder=3,this.mesh.visible=!1}step(e,t){let{mesh:n,place:r,on:i}=this;if(t&&i.value<.01)for(let e=0;e<p6;e++)t.toArray(r.array,e*3);if(i.value+=(+!!t-i.value)*(1-Math.exp(-e*6)),n.visible=i.value>.01,!n.visible)return void(i.value=0);if(t){this.owed+=e*m6;let n=Math.min(55,Math.floor(this.owed));this.owed-=Math.floor(this.owed),r.array.copyWithin(n*3,0,(p6-n)*3);for(let e=0;e<=n;e++)t.toArray(r.array,e*3);r.needsUpdate=!0}}},_6=.17,eb=3,tb=1.2,nb=.12;function rb(e){if(e<0||e>tb)return 0;let t=e>_6?.7*Math.exp((_6-e)/.09):0;return Math.exp(-e/.06)+t+.16*Math.exp(-e/.35)}var ib=new F(1.5,1.85,2.5),ab=5,ob=`
${up}
uniform float uPx;
varying float vAcross, vThin;
vec2 jag(float t, float n) {
float i = floor(t), f = t - i;
return mix(vec2(h1(vec2(i, n)), h1(vec2(i, n + 5.3))), vec2(h1(vec2(i + 1., n)), h1(vec2(i + 1., n + 5.3))), f) - .5;
}
vec3 trunk(float t) {
float n = uStrike.w;
vec2 top = OCULUS.xz + (vec2(h1(vec2(n, 1.)), h1(vec2(n, 2.))) - .5) * 5.;
vec3 p = mix(vec3(top.x, 14.2, top.y), uStrike.xyz, t);
p.xz += (jag(t * 7., n) * 1.5 + jag(t * 17., n + 1.) * .6 + jag(t * 41., n + 2.) * .22) * min(1., (1. - t) * 5.);
return p;
}
vec3 way(float t, float branch) {
if (branch < .5) return trunk(t);
float n = uStrike.w + branch * 3.1;
vec3 out_ = vec3(h1(vec2(n, 3.)) - .5, -.35 - .4 * h1(vec2(n, 4.)), h1(vec2(n, 6.)) - .5);
vec3 p = trunk(.08 + .14 * branch) + normalize(out_) * t * (1.2 + 2.2 * h1(vec2(n, 7.)));
p.xz += (jag(t * 6., n) - jag(0., n)) * .7 + (jag(t * 19., n + 1.) - jag(0., n + 1.)) * .2;
return p;
}
void main() {
float t = position.x, branch = position.z;
vec3 p = way(t, branch), ahead = way(t + .01, branch) - p, eye = cameraPosition - p;
float pixel = length(eye) / uPx, thin = branch < .5 ? 1. : .55 * (1. - t);
vec3 side = normalize(cross(ahead, eye) + 1e-5);
p += side * position.y * max(.16 * thin, pixel * 2.5);
vAcross = position.y;
vThin = thin;
gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}
`,sb=`
uniform float uBolt;
varying float vAcross, vThin;
void main() {
float r = abs(vAcross), core = smoothstep(.22, .04, r) * 9. + pow(1. - r, 3.) * .9;
gl_FragColor = vec4(vec3(.74, .86, 1.) * core * vThin, core) * uBolt;
}
`,cb=class{uniforms;mesh;since=1/0;bolt={value:0};faint=!1;constructor(e){this.uniforms=e;let t=[],n=[];for(let e=0;e<=ab;e++){let r=e?18:72;for(let i=0;i<=r;i++){let a=t.length/3;t.push(i/r,-1,e,i/r,1,e),i<r&&n.push(a,a+1,a+2,a+1,a+3,a+2)}}let r=new L;r.setAttribute(`position`,new oe(t,3)),r.setIndex(n),this.mesh=new l(r,new V({...im,uniforms:{...e,uBolt:this.bolt},vertexShader:ob,fragmentShader:sb,side:2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.visible=!1}strike({x:e,y:t,z:n}){let{uRain:r,uStrike:i,uT:a}=this.uniforms;return r.value<.35||this.since<eb?!1:(i.value.set(e,t,n,a.value*7.3%97),this.since=0,this.faint=!1,!0)}hold(e,t){let{uRain:n,uStrike:r}=this.uniforms,i=e!==void 0&&n.value>=.35;if(this.since=i?t:1/0,this.faint=!0,!i)return!1;let{x:a,y:o,z:s}=e;return(r.value.x!==a||r.value.z!==s)&&r.value.set(a,o,s,7.3),!0}step(e){let t=rb(this.since);this.bolt.value=t,this.uniforms.uFlash.value=this.faint?t*nb:t,this.mesh.visible=t>.03,this.since+=e}},lb={right:.95,below:.8,ahead:.3},ub=.55,db=.45,fb=.8,pb=9,mb=.006,hb=[.07,.16],gb=12.2,_b=12;function e8(e,t){let n=t.x*t.x+t.z*t.z,r=e.x*t.x+e.z*t.z,i=e.x*e.x+e.z*e.z-gb*gb,a=r*r-n*i,o=n>1e-6&&a>=0?(Math.sqrt(a)-r)/n:1/0,s=t.y<0?-e.y/t.y:t.y>0?(_b-e.y)/t.y:1/0;return Math.min(Math.min(o>0?o:1/0,s>0?s:1/0),40)}var t8=e=>({x:.62*Math.sin(e*.43)+.14*Math.sin(e*1.1),y:.22+.36*Math.sin(e*.29+.8)}),n8=class{uniforms;calm;power=0;on=0;at=new U;ray=new F;hand=new F;constructor(e,t){this.uniforms=e,this.calm=t}step(e,t,n,r){let{uTorch:i,uTorchAt:a,uT:o}=this.uniforms,s=gt.smoothstep(t,db,fb);if(s===0&&this.power<.004){this.power=this.on=i.value.w=0;return}let c=this.calm?0:o.value,l=n??t8(c),u=this.on===0||this.calm?1:1-Math.exp(-e*(n?pb:2));this.at.x+=(l.x-this.at.x)*u,this.at.y+=(l.y-this.at.y)*u,this.on+=e,this.power+=(s-this.power)*(this.calm?1:1-Math.exp(-e*10));let d=!this.calm&&this.on>hb[0]&&this.on<hb[1],{ray:f,hand:p}=this,m=r.position,[h,g]=[this.at.x+(this.calm?0:mb*Math.sin(c*5.1)*Math.sin(c*2.3)),this.at.y+(this.calm?0:mb*Math.sin(c*4.3+1)*Math.sin(c*1.9))];f.set(h,g,.5).unproject(r).sub(m).normalize();let _=e8(m,f),v=r.aspect<1?ub:1;p.set(lb.right*v,-lb.below*v,-lb.ahead).applyQuaternion(r.quaternion).add(m),a.value.copy(p),f.multiplyScalar(_).add(m).sub(p).normalize(),i.value.set(f.x,f.y,f.z,d?0:this.power)}},r8=.25,i8=.17,a8=5.5,o8=7.5,s8=11,c8=.3,l8=2.3,u8=22;function d8(e){return e<0||e>=l8?0:u8*(1-Math.max(0,e-c8)/1.9999999999999998)**2.6}var f8=class{uniforms;calm;held=!1;open=0;missed=1/0;at=new U;ray=new F;constructor(e,t){this.uniforms=e,this.calm=t}get shut(){return this.open===0&&this.uniforms.uPlan.value.w===0}step(e,t,n,r=1/0){let{uPlan:i,uStrike:a}=this.uniforms,o=Number(this.held);if(o===0&&this.open===0){let{x:e,y:t,z:n}=a.value;this.missed=r<this.missed||this.missed===1/0?1/0:r;let o=!this.calm&&this.missed===1/0;i.value.set(e,t,n,o?d8(r):0);return}this.missed=r;let s=this.open===0||this.calm?1:1-Math.exp(-e*s8);this.held&&this.at.lerp(t,s);let c=this.calm?1/0:this.held?a8:o8;this.open+=(o-this.open)*(1-Math.exp(-e*c)),o===0&&this.open<.01&&(this.open=0);let{ray:l,at:u}=this,d=n.position;l.set(u.x,u.y,.5).unproject(n).sub(d).normalize();let f=e8(d,l);l.multiplyScalar(f).add(d),i.value.set(l.x,l.y,l.z,this.open*f*(n.aspect<1?i8:r8))}},p8=new F(.45,.75,1),m8=new F(1,.62,.22),h8=new F(1.6,.98,.5).multiplyScalar(2.2),g8=.01,_8=600,ex=1.1,tx=.22,nx={wide:1.14,tall:.86,side:.9},rx=6,ix=7.2,ax=3.6,ox=1.7,sx=5,cx=7e-4,lx=(e,t,n)=>{let r=gt.clamp((e-t)/(n-t),0,1);return r*r*(3-2*r)},ux=[[.3,.25,.68],[-.35,.1,.8],[.1,-.3,.95],[-.15,.35,1.2]],dx=2,fx=.3,px=.08,mx=new Set([`service`,`store`,`queue`]),hx=4.5,gx=(e,t)=>1-Math.exp(-e*t),_x=()=>new Promise(e=>setTimeout(e));function e5(e){let t=e.getExtension(`WEBGL_debug_renderer_info`);return String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)??``)}var t5=.8,n5=class{options;renderer;scene=new p;camera=new d(46,1,.4,90);uniforms=rm();air=new iu;floor;architecture;post;governor;lamps;rain;storm;knot;crowd;gates;blaze;torch;blueprint;spark;answer;quality;world;view;focus=new Set;traced;near=new Set;riding;inside;pouring;recalled;story;arrival;tempo=1;returning={seconds:0,side:1};press=0;sinceDrop=0;sinceLeft=0;width=1;height=1;layout=`wide`;hidden=0;rig;orbit;target=new F;mouse={x:0,y:0,sx:0,sy:0};pointer=new U;pointing=!1;raycaster=new o;plane=new j(new F(0,0,1),0);ground=new j(new F(0,1,0),0);scratch=new F;labels=[];names=[];packet=new F;reply=new F;gaze=new F;worker=new Worker(new URL(`/_astro/worker-CYRwUNVJ.js`,``+import.meta.url),{type:`module`});lit=[];held;relay=new tv(e=>this.worker.postMessage({name:e,count:this.quality.particles}),(e,t)=>{this.architecture.place(e,t),this.statue=t.info.size});statue;last=0;frames=0;pace=new ry;attention=new iy;sky=fn(0);travel=0;intro=0;drawn=0;dressed=!1;warm=!1;overruns=new Map;effort=.35;request=0;lost=!1;ready=!1;wanted=!0;constructor(e){this.options=e;let{canvas:t,coarsePointer:n,reducedMotion:r}=e;this.world=e.world,this.view=e.view,this.orbit=new mv(r),this.renderer=new dl({canvas:t,antialias:!1,powerPreference:`high-performance`}),this.renderer.setClearColor(131844,1);let i=e5(this.renderer.getContext()),a=t2(i,n),o=p2(i);this.quality=i2(a,o),this.governor=new u2(o,e=>{this.quality=i2(a,e),m2(i,e),this.resize()}),this.lamps=new lf(this.uniforms.uLamps.value,r),this.uniforms.uLightScale.value.copy(e.assets.lightScale),this.floor=new o0(this.uniforms,e.assets),this.architecture=new r_(this.uniforms,this.air,this.quality,n?.03:.0215),this.rain=new h3(this.uniforms,this.quality.rain),this.storm=new cb(this.uniforms),this.knot=new a4(this.uniforms,Math.round(this.quality.packets*.6),r),this.crowd=new t1(this.uniforms,Math.round(this.quality.dust*.24)),this.gates=new _0(this.uniforms,Math.round(this.quality.dust*.3),r),this.blaze=new p_(this.uniforms,r),this.torch=new n8(this.uniforms,r),this.blueprint=new f8(this.uniforms,r),this.spark=new g6(this.uniforms,p8),this.answer=new g6(this.uniforms,m8),this.post=new _y(this.uniforms,this.quality,this.renderer.extensions.has(`EXT_color_buffer_float`)),this.scene.add(f6(this.uniforms,e.assets),this.floor.mesh,this.architecture.group,this.rain.mesh,this.storm.mesh,this.knot.mesh,this.crowd.mesh,this.gates.iris,this.gates.sparks,this.spark.mesh,this.answer.mesh),this.worker.onmessage=({data:e})=>this.relay.deliver(e),this.resize(),this.rig=new rn(an(this.view,this)),new ResizeObserver(()=>this.resize()).observe(t),addEventListener(`pointermove`,e=>this.point(e),{passive:!0});for(let e of[`pointermove`,`pointerdown`,`keydown`,`scroll`,`focus`])addEventListener(e,()=>this.attention.notice(performance.now()),{passive:!0});addEventListener(`pointerup`,e=>e.pointerType===`touch`&&this.rest()),addEventListener(`pointercancel`,()=>this.rest()),document.documentElement.addEventListener(`pointerleave`,()=>this.rest()),t.addEventListener(`webglcontextlost`,()=>{this.lost=!0,this.halt(),e.onLabels(this.labels,!1)}),t.addEventListener(`webglcontextrestored`,async()=>{await e.assets.revive(),this.lost=!1,this.resize(),this.wanted&&this.resume()}),this.build(),this.dress()}get waiting(){return this.warm&&this.dressed?!1:this.options.reducedMotion||this.intro>=t5}async dress(){await this.options.assets.dress(e=>(this.renderer.initTexture(e),_x())),this.dressed=!0,this.open()}open(){this.options.reducedMotion&&!this.waiting&&(this.intro=this.drawn=9)}async build(){let{renderer:e,scene:t,camera:n,post:r,floor:i}=this;this.warm=!1,n.layers.set(1),await _x();let a=[];t.traverse(e=>`material`in e&&a.push(e));let o=a.filter(e=>e.layers.test(n.layers));e.setRenderTarget(r.main);let s=o.map(r=>e.compileAsync(r,n,t));s.push(r.compile(e)),await _x(),e.setRenderTarget(r.main);let c=[e.compileAsync(t,n)];c.push(i.water.compile(e)),await _x(),this.architecture.empty&&this.architecture.show(this.world.def,this.layout,!1),await Promise.all(s);for(let t of r.passes(e))t(),await _x();this.ready=!0,this.wanted&&this.resume();for(let e of this.options.ahead)await _x(),this.architecture.prepare(e,this.layout);await Promise.all(c);let l=n.clone();l.layers.enableAll();for(let t of a){let{visible:n}=t;t.visible=!0,e.setRenderTarget(r.main),e.render(t,l),t.visible=n,await _x(),t.visible=!0,i.prime(e,t,l),t.visible=n,await _x()}n.layers.enableAll(),this.warm=!0,this.open()}show(e){let t=e.def!==this.world.def&&!this.options.reducedMotion;this.world=e,this.trace(void 0),this.leave(),this.knot.clear(),t&&(this.gates.clear(),this.names.length=this.labels.length=0),this.overruns.clear(),this.architecture.show(e.def,this.layout,t),t&&(this.uniforms.uMix.value=this.uniforms.uPulse.value=0)}focusOn(e){this.focus=new Set(e)}trace(e){e!==this.traced&&(this.traced=e,this.near=e?en(this.world.def,e):new Set)}ride(e){this.riding=new s3(this.world,e)}enter(e){let t=this.world.def.nodes.find(t=>t.id===e);return!t||!mx.has(t.kind)||this.empty(e)?!1:(this.riding=void 0,this.inside=e,!0)}empty(e){let{down:t,bypassed:n}=this.world.nodes[e];return t>0||n}leave(){this.riding=this.inside=this.pouring=this.recalled=this.story=void 0,this.arrival=void 0,this.tempo=1}draft(e){return this.waiting||this.intro<4.6?!1:(this.point(e),this.blueprint.held=!0)}get drafting(){return this.blueprint.held}finish(){this.blueprint.held=!1}arrive(e){!this.options.reducedMotion&&this.world.nodes[e]&&(this.arrival={id:e,seconds:0},this.rig.jump(this.goal()))}get subject(){return this.arrival&&this.arrival.seconds<2.2?this.arrival.id:void 0}recall(e){this.leave(),this.trace(void 0),this.recalled=e.falls[0].id,this.story={incident:e,at:e.seconds,held:!1},this.returning={seconds:0,side:this.rig.pose.turn+this.orbit.turn>2?-1:1},this.uniforms.uPulse.value=0}follows({at:e,tempo:t,held:n}){this.story&&(Object.assign(this.story,{at:e,held:n}),this.options.reducedMotion||(this.tempo=t))}pour(e){this.leave(),this.pouring=e}nodeAt(e,t){let{uForm:n,uMix:r,uAway:i}=this.uniforms;if(n.value<.85||r.value<.85||i.value>.1)return;let a=this.outlines().map(e=>({...e,halfWidth:e.halfWidth*1.3,halfHeight:e.halfHeight*1.3}));return pn(a,e,t)}outlines(){let e=this.height/(2*Math.tan(gt.degToRad(this.camera.fov/2))),t=op(this.layout);return this.world.def.nodes.map((n,r)=>{let i=this.scratch.copy(this.uniforms.uC.value[r]),a=e*t/i.distanceTo(this.camera.position);i.project(this.camera);let o=n.kind===`queue`,s=(o?.32:.52)*a,c=s*eh(this.uniforms.uN.value[r].w);return{id:n.id,x:(i.x*.5+.5)*this.width,y:(.5-i.y*.5)*this.height-(c-s),halfWidth:(o?.65:.52)*a,halfHeight:c}})}stage(e){this.relay.want(e)}light(e){this.lit=e}turn(e){this.held=e}get knob(){return this.uniforms.uKnob.value.getComponent(Math.round(this.relay.swap))}aim(e){this.view=e}drop(e){let t=this.world.def.nodes.find(t=>t.id===e);if(!t)return;let n=mf(t,this.layout);this.world.nodes[e].down>1&&this.storm.strike(n)&&t.kind===`store`&&this.lamps.cut();let{x:r,z:i}=n,a=this.uniforms.uT.value;this.floor.water.drop(r,i,a+.35,1.6),this.floor.water.drop(r+.4,i+.3,a+.7,.8)}holdStorm(){if(!this.story?.held)return;let{incident:e,at:t}=this.story,n=e.lastFall(t),r=n&&this.world.def.nodes.find(e=>e.id===n.id),i=n?t-n.at:1/0,a=this.storm.hold(r&&mf(r,this.layout),i);this.lamps.cut(a&&r?.kind===`store`?i:1/0)}surface(e){this.uniforms.uRise.value[e]=0;let{x:t,z:n}=this.uniforms.uC.value[e],r=this.uniforms.uT.value,{water:i}=this.floor;i.drop(t,n,r+ox*.3,1.1);for(let[e,a,o]of ux)i.drop(t+e,n+a,r+ox*o,.4)}pause(){this.wanted=!1,this.halt()}halt(){cancelAnimationFrame(this.request),this.request=0}resume(){if(this.wanted=!0,this.request||this.lost||!this.ready)return;this.last=performance.now(),this.attention.notice(this.last);let e=t=>{this.request=requestAnimationFrame(e);let n=this.attention.on(t,document.hasFocus());this.pace.due(t,this.moving,n)&&(n&&this.warm&&this.governor.frame(t-this.last),this.frame((t-this.last)/1e3),this.last=t)};this.request=requestAnimationFrame(e)}frame(e){let t=gt.clamp(e,.001,.05),{uniforms:n,renderer:r,camera:i,quality:a}=this;this.frames++;let o=Math.min(e,.6);this.drawn+=o,this.waiting||(this.intro+=o),this.options.onFrame(t);let s=gt.clamp(t*Math.abs(this.tempo),1e-4,.05),c=this.options.reducedMotion?t*.15:t*this.tempo;n.uT.value=Math.max(0,n.uT.value+c),this.holdStorm(),this.storm.step(s),this.powerOn(t),this.follow(s),this.readWorld(s),this.knot.step(s,this.world),this.gather(s),this.gates.step(s,this.world,this.layout,(e,t)=>this.floor.water.drop(e,t,n.uT.value,.4)),this.blaze.step(s,[this.gates.fire,this.knot.fire],this.world,this.layout),this.options.reducedMotion||this.air.step(s);let l=G(this.view),{uAway:u,uShown:d,uTower:f}=n,p=this.options.reducedMotion?1:gx(s,2.6);u.value+=(l-u.value)*p;let m=this.relay.shown?cn(this.view,`lab`):0;d.value+=(m-d.value)*p,this.relay.step(s,this.options.reducedMotion||d.value*u.value<.02),n.uSwap.value=this.relay.swap,this.architecture.turn(this.options.reducedMotion?s*.15:s,this.held);let h=this.relay.shown?.info.parts??[];n.uParts.value.forEach((e,t,n)=>{n[t]=e+((this.lit.length?this.lit.includes(h[t])?1.3:0:1)-e)*(1-Math.exp(-s*5))}),f.value+=(cn(this.view,`about`)-f.value)*p,this.moveCamera(t);let{def:g,nodes:_}=this.world,v=(g.nodes.every(e=>_[e.id].down>0)?1:this.lamps.darkness)*lx(this.intro,3,4.6);if(this.torch.step(t,v,this.pointing?this.pointer:void 0,i),this.blueprint.step(t,this.pointer,i,this.storm.since),!this.options.reducedMotion){let{uRain:e}=n,t=this.intro<4.6,i=this.intro>2.6?f3(this.options.load()):0;e.value+=(i-e.value)*gx(s,t?2.5:1/d3),this.rain.fall(e.value),this.floor.water.rain=e.value,this.warm&&this.floor.water.step(r,n.uT.value,s),n.uStir.value=this.floor.water.unrest}this.warm&&this.frames%a.reflectionEvery===0&&this.floor.reflect(r,this.scene,i,[this.architecture.dust,this.rain.mesh]),r.setRenderTarget(this.post.main),r.render(this.scene,i),this.post.render(r,i,i.position.distanceTo(this.target),a.softFocus),this.placeLabels(t)}get moving(){return this.intro<5||this.uniforms.uMix.value<1||this.uniforms.uFlash.value>.03||this.riding!==void 0||this.inside!==void 0||this.recalled!==void 0||this.arrival!==void 0||this.press>0||!this.blueprint.shut||this.travel>g8}powerOn(e){let{uniforms:t,intro:n}=this;t.uLines.value=lx(Math.max(n,this.drawn),0,2.4)*52,t.uWave.value=n>4.4?60:lx(n,.8,4.4)*50;let r=.35+.65*lx(n,1.4,4);this.frames%_8===1&&(this.sky=fn(this.options.hour())),t.uCool.value.fromArray(this.sky.shade).multiplyScalar(r),t.uBeam.value.fromArray(this.sky.beam).multiplyScalar(r);for(let e of[t.uCool.value,t.uBeam.value])e.addScaledVector(ib,t.uFlash.value);let i=this.sky.lamps*lx(n,3,4.6)*this.flicker(n);t.uWarm.value.copy(h8).multiplyScalar(i),t.uForm.value=gt.clamp((n-2)/2.6,0,1),t.uHolo.value=t.uForm.value*(.8+.8*this.effort),t.uPulse.value<60&&(t.uPulse.value+=e*17),t.uMix.value=Math.min(1,t.uMix.value+e/1.7)}flicker(e){return e>4.2||Math.sin(e*41)>-.35?1:.25}place=e=>this.uniforms.uC.value[this.world.def.nodes.findIndex(t=>t.id===e)];follow(e){this.inside&&this.empty(this.inside)&&this.leave(),this.riding?.step(e,this.world),this.riding?.over&&this.leave();let t=this.options.reducedMotion?void 0:this.riding,n=t?.at(this.packet,this.place),r=t?.closing?void 0:n,i=t?.answerAt(this.reply,this.place);this.spark.step(e,r),this.answer.step(e,i),this.gaze.copy(this.packet),i&&this.gaze.lerp(i,.5)}gather(e){if(this.options.reducedMotion)return;let t=this.pouring?this.place(this.pouring):void 0;if(this.press=this.crowd.step(e,t),this.sinceDrop+=e,!t||this.sinceDrop<.3)return;this.sinceDrop=0;let n=this.uniforms.uT.value,r=n*2.4,{water:i}=this.floor;i.drop(t.x+Math.sin(r)*.7,t.z+Math.cos(r)*.7,n,this.press*.6)}readWorld(e){let{world:t,uniforms:n,focus:r,riding:i,pouring:a}=this,{traced:o,near:s,inside:c}=this,l=e=>a?e===a?dx:1:c?e===c?1:px:i?.closing?i.shines(e)?dx:fx:i?e===i.here?dx:i.passed(e)?1:fx:e===o?dx:o?s.has(e)?1:fx:r.size===0||r.has(e)?1:0,u=gx(e,o?9:4),d=gx(e,7),f=0,p=!1;t.def.nodes.forEach((r,i)=>{let a=t.nodes[r.id],o=n.uN.value[i],s=r.kind===`queue`?1-Math.exp(-a.queued/ix):Math.min(1,a.throughput/(r.capacity*Math.max(1,a.instances))),m=a.bypassed?Number(a.open===0&&this.strained(r.id)):nn(a)?Math.min(1,.4+a.wait):0,h=n.uCable.value,g=this.options.reducedMotion?1:e/ex;h[i]+=gt.clamp(Number(a.bypassed)-h[i],-g,g),r.kind===`queue`&&this.switchBreaker(n.uBreak.value[i],a,e),o.x+=(s-o.x)*d,f+=s/t.def.nodes.length,!this.recalled&&a.overrun>(this.overruns.get(r.id)??0)&&this.drop(r.id),this.overruns.set(r.id,a.overrun);let _=n.uRise.value,v=this.options.reducedMotion?void 0:this.story?.incident.fateOf(r.id,this.story.at);if(v){let e=1-Math.exp(-3*v.lay),t=v.back>=0;t&&this.tempo>0&&o.y>.95&&_[i]===1&&this.surface(i),_[i]=t&&e>.95?Math.min(1,v.back/ox):1,o.y=t?e*Math.exp(-3*v.back):e}else a.down>0?_[i]=1:o.y>.95&&_[i]===1&&!this.options.reducedMotion?this.surface(i):_[i]=Math.min(1,_[i]+e/ox),o.y+=(+(a.down>0)-o.y)*gx(e,3);this.options.reducedMotion||this.standBeside(i,a,e),o.z+=(m-o.z)*d*.5,o.w=a.down>0||_[i]===0||this.options.reducedMotion?a.instances:th(o.w,a.instances,e);let y=n.uKept.value[i];y.x=sh(a,o.y,_[i],n.uAside.value[i].w),y.y=ch(a),y.z=a.down>0?lh(a,r.min):o.w,p||=y.x>0;let b=n.uLit.value;b[i]+=(l(r.id)-b[i])*u;let x=n.uOpen.value;x[i]+=(Number(r.id===c)-x[i])*gx(e,1/lm)}),this.architecture.keeping=p,this.effort+=(f-this.effort)*gx(e,2);let m=t.def.nodes.map(e=>t.nodes[e.id].down>0);this.lamps.step(e,this.camera.position,n.uC.value,n.uN.value,m),n.uMains.value=this.lamps.powered,t.flow.forEach((e,n)=>{let r=this.architecture.flow[n],{from:s,to:f}=t.def.links[n],p=i?.closing&&i.takes(s,f);r.x+=((p?Math.max(e,hx):e)-r.x)*d;let m=i?i.closing?i.takes(s,f):i.link?.[0]===s&&i.link[1]===f:s===(c??o)||f===(c??o),[h,g]=[t.nodes[s],t.nodes[f]],_=h.down>0&&g.down>0||h.open>0||g.open>0?0:(c||o||i)&&!a?m?dx:fx:l(s)*l(f);r.z+=(_-r.z)*u});let h=Math.min(1,(1-t.success)*4);n.uGlow.value.set(.75+h*.25,.88-h*.6,1-h*.85)}standBeside(e,t,n){let r=this.uniforms.uAside.value[e],{beside:i,lying:a}=fg(t),o=this.story?1:n/ig;r.w+=gt.clamp(i-r.w,-o,o),r.z=a,this.architecture.stand(e);let s=this.uniforms.uCopy.value[e],{id:c,kind:l}=this.world.def.nodes[e];if(l!==`store`)return;let u=c===this.traced&&!this.inside&&!this.riding&&t.down<=0&&t.standby===0,d=t.standby>0&&r.w<1,f=u||d||un(this.world,c);s.z+=(Number(f)-s.z)*gx(n,f?5:3),s.z<.003&&!f&&(s.z=0);let{gone:p,way:m,missing:h}=hg(t);this.uniforms.uLost.value[e].set(p,m);let g=p>0?h:pg(t.lag);if(s.w+=(g-s.w)*(this.story?1:gx(n,6)),m<=0||m>.6||this.story||(this.sinceLeft+=n,this.sinceLeft<.3))return;this.sinceLeft=0;let{x:_,z:v}=this.uniforms.uC.value[e],y=this.uniforms.uT.value*5,{water:b}=this.floor,[x,S]=[Math.sin(y)*.7,Math.cos(y*1.3)*.6];b.drop(_-r.x+x,v-ag*r.w+S,this.uniforms.uT.value,.35)}switchBreaker(e,t,n){let r=t.open>0,i=this.options.reducedMotion;e.x+=(Number(t.breaker)-e.x)*(i?1:gx(n,6)),e.y+=(Number(r)-e.y)*(i?1:gx(n,r?16:7));let a=t.open<tx||t.open>3-tx;e.z+=(Number(r&&a&&!i)-e.z)*gx(n,14)}strained(e){let{def:t,nodes:n}=this.world;return t.links.some(({from:t,to:r})=>{let i=n[r];return t===e&&(i.down>0||nn(i))})}goal(){if(this.riding&&!this.riding.closing&&!this.options.reducedMotion)return l3(this.gaze,this.layout);if(this.inside&&!this.options.reducedMotion)return this.closeTo(this.inside);let e=an(this.view,this);if(this.recalled&&!this.options.reducedMotion){let{seconds:t,side:n}=this.returning;return K(e,this.place(this.recalled),n,t,this.layout)}if(this.arrival)return pu(this.closeTo(this.arrival.id,au),e,this.arrival.seconds);if(this.focus.size===0||this.layout!==`wide`)return e;let t=this.scratch.set(0,0,0);return this.world.def.nodes.forEach((e,n)=>{this.focus.has(e.id)&&t.add(this.uniforms.uC.value[n])}),sn(e,t.divideScalar(this.focus.size))}closeTo(e,t){let n=this.world.def.nodes.findIndex(t=>t.id===e),{x:r,y:i,z:a}=this.uniforms.uC.value[n],o=this.uniforms.uTall.value[n],s=o*eh(this.uniforms.uN.value[n].w),c=op(this.layout)*(this.world.def.nodes[n].kind===`queue`?1.5:1);return fm({x:r,y:i+(s-o)/2,z:a,tall:s,wide:c},this.layout,this.width/this.height,t)}moveCamera(e){let{rig:t,target:n,mouse:r,camera:i,orbit:a}=this;this.returning.seconds+=e;let{arrival:o}=this;o&&(o.seconds>0||this.world.nodes[o.id].down>0)&&(o.seconds+=e,mu(o.seconds)&&(this.arrival=void 0));let s=this.goal();a.step(e,s),this.options.reducedMotion?t.jump(s):(t.follow(s,e,this.riding?.closing===!1?sx:ax),r.sx+=(r.x-r.sx)*gx(e,3),r.sy+=(r.y-r.sy)*gx(e,3));let{pose:c}=t,l=this.scratch.copy(i.position),u=1-lx(this.intro,.2,4.2),d=gt.degToRad(c.turn+a.turn)-r.sx*.075,f=c.back*(1+u*.3);n.set(c.pan,c.look,0),i.position.set(Math.sin(d)*f,Math.max(.6,c.height+a.height+r.sy*.55+u*2.6),Math.cos(d)*f),this.travel=l.distanceTo(i.position)/e,i.fov=c.fov+u*8+this.press*3,i.lookAt(n),i.rotateZ(-r.sx*.006-gt.clamp(t.turning*cx,-.02,.02)),i.setViewOffset(this.width,this.height,-c.shift*this.width,c.lift*this.height,this.width,this.height),i.updateMatrixWorld()}placeLabels(e){let{nodes:t}=this.world.def,{labels:n,names:r}=this,i=this.options.nameSizes();n.length=r.length=t.length,t.forEach((e,t)=>{let n=this.scratch.copy(this.uniforms.uC.value[t]);n.y-=(e.kind===`queue`?.42:.66)*nx[this.layout],n.project(this.camera);let a=r[t]??={x:0,y:0,wide:0,tall:0,dx:0,dy:0};a.x=(n.x*.5+.5)*this.width,a.y=(.5-n.y*.5)*this.height+(i[t]?.above??0),a.wide=i[t]?.wide??0,a.tall=i[t]?.tall??0}),this.frames%rx===0&&h4(r,this.outlines(),this.width),r.forEach(({x:t,y:r,dx:a,dy:o},s)=>{let c=n[s]??={x:t,y:r,dx:a,dy:o},l=this.options.reducedMotion?1:gx(e,7);c.dx+=(a-c.dx)*l,c.dy+=(o-c.dy)*l,c.x=t+c.dx,c.y=r-(i[s]?.above??0)+c.dy});let{uForm:a,uMix:o}=this.uniforms;this.options.onLabels(this.labels,a.value>.85&&o.value>.85)}resize(){let{canvas:e}=this.options;this.width=Math.max(1,e.clientWidth),this.height=Math.max(1,e.clientHeight),this.hidden=Math.max(0,this.height-document.documentElement.clientHeight);let t=Math.min(devicePixelRatio||1,this.quality.dpr),n=Math.max(2,Math.floor(this.width*t)),r=Math.max(2,Math.floor(this.height*t));this.renderer.setSize(n,r,!1),this.post.resize(n,r,o2(this.quality,t)),this.floor.resize(n,r,this.quality.reflectionScale),this.uniforms.uPx.value=r,this.uniforms.uBeamSteps.value=this.quality.beamSteps,this.camera.aspect=this.width/this.height;let i=pf(this.width,this.height);i!==this.layout&&(this.layout=i,this.architecture.empty||this.architecture.show(this.world.def,i,!1))}point(e){this.mouse.x=e.clientX/this.width*2-1,this.mouse.y=1-e.clientY/this.height*2,this.pointer.set(this.mouse.x,this.mouse.y),this.pointing=!0,this.raycaster.setFromCamera(this.pointer,this.camera);let t=this.raycaster.ray.intersectPlane(this.plane,this.scratch);t&&this.air.point(t.x,t.y);let n=this.raycaster.ray.intersectPlane(this.ground,this.scratch);this.floor.water.touch(n?.x,n?.z)}rest(){this.pointing=!1,this.air.release(),this.floor.water.touch(),this.mouse.x=this.mouse.y=0}};export{n5 as Hall};