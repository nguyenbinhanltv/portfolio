import{$t as e,B as t,Bt as n,C as r,Cn as i,D as a,E as o,Et as s,F as c,Ft as l,G as u,H as d,I as f,It as p,J as m,Jt as h,K as g,Kt as _,L as v,Lt as y,N as b,O as x,P as S,Pt as C,Q as w,Qt as T,S as E,Sn as D,U as O,V as k,Vt as ee,W as te,X as ne,Y as A,Yt as j,Z as M,Zt as re,_ as ie,_n as N,an as ae,b as oe,bn as se,c as P,cn as ce,d as F,dn as I,en as le,f as L,fn as ue,gn as de,h as fe,hn as pe,i as R,it as me,k as he,l as z,ln as B,m as ge,mn as _e,n as et,nn as tt,o as nt,on as rt,p as it,pn as at,q as ot,qt as st,r as V,rn as ct,rt as lt,s as ut,sn as dt,tn as ft,u as pt,un as H,v as mt,vn as ht,w as gt,wn as _t,x as en,xn as tn,y as nn,yn as rn,z as an,zt as on}from"./three.core.DiCXCixe.js";import{a as U,c as sn,d as cn,f as ln,g as W,h as un,i as G,l as K,m as dn,n as fn,o as pn,p as mn,r as hn,s as gn,t as _n,u as er}from"./Page.astro_astro_type_script_index_0_lang.CRv9Ik2j.js";function tr(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function nr(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var q={alphahash_fragment:``,alphahash_pars_fragment:``,alphamap_fragment:``,alphamap_pars_fragment:``,alphatest_fragment:``,alphatest_pars_fragment:``,aomap_fragment:``,aomap_pars_fragment:``,batching_pars_vertex:``,batching_vertex:``,begin_vertex:``,beginnormal_vertex:``,bsdfs:``,iridescence_fragment:``,bumpmap_pars_fragment:``,clipping_planes_fragment:``,clipping_planes_pars_fragment:``,clipping_planes_pars_vertex:``,clipping_planes_vertex:``,color_fragment:``,color_pars_fragment:``,color_pars_vertex:``,color_vertex:``,common:``,defaultnormal_vertex:``,displacementmap_pars_vertex:``,displacementmap_vertex:``,emissivemap_fragment:``,emissivemap_pars_fragment:``,colorspace_fragment:``,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:``,envmap_common_pars_fragment:``,envmap_pars_fragment:``,envmap_pars_vertex:``,envmap_physical_pars_fragment:``,envmap_vertex:``,fog_vertex:``,fog_pars_vertex:``,fog_fragment:``,fog_pars_fragment:``,gradientmap_pars_fragment:``,lightmap_pars_fragment:``,lights_lambert_fragment:``,lights_lambert_pars_fragment:``,lights_pars_begin:``,lights_toon_fragment:``,lights_toon_pars_fragment:``,lights_phong_fragment:``,lights_phong_pars_fragment:``,lights_physical_fragment:``,lights_physical_pars_fragment:``,lights_fragment_begin:``,lights_fragment_maps:``,lights_fragment_end:``,lightprobes_pars_fragment:``,logdepthbuf_fragment:``,logdepthbuf_pars_fragment:``,logdepthbuf_pars_vertex:``,logdepthbuf_vertex:``,map_fragment:``,map_pars_fragment:``,map_particle_fragment:``,map_particle_pars_fragment:``,metalnessmap_fragment:``,metalnessmap_pars_fragment:``,morphinstance_vertex:``,morphcolor_vertex:``,morphnormal_vertex:``,morphtarget_pars_vertex:``,morphtarget_vertex:``,normal_fragment_begin:``,normal_fragment_maps:``,normal_pars_fragment:``,normal_pars_vertex:``,normal_vertex:``,normalmap_pars_fragment:``,clearcoat_normal_fragment_begin:``,clearcoat_normal_fragment_maps:``,clearcoat_pars_fragment:``,iridescence_pars_fragment:``,opaque_fragment:``,packing:``,premultiplied_alpha_fragment:``,project_vertex:``,dithering_fragment:``,dithering_pars_fragment:``,roughnessmap_fragment:``,roughnessmap_pars_fragment:``,shadowmap_pars_fragment:``,shadowmap_pars_vertex:``,shadowmap_vertex:``,shadowmask_pars_fragment:``,skinbase_vertex:``,skinning_pars_vertex:``,skinning_vertex:``,skinnormal_vertex:``,specularmap_fragment:``,specularmap_pars_fragment:``,tonemapping_fragment:``,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:``,transmission_pars_fragment:``,uv_pars_fragment:``,uv_pars_vertex:``,uv_vertex:``,worldpos_vertex:``,background_vert:`varying vec2 vUv;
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
}`},J={common:{diffuse:{value:new P(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new k},alphaMap:{value:null},alphaMapTransform:{value:new k},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new k}},envmap:{envMap:{value:null},envMapRotation:{value:new k},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new k}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new k}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new k},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new k},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new k},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new k}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new k}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new k}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new P(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new P(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new k},alphaTest:{value:0},uvTransform:{value:new k}},sprite:{diffuse:{value:new P(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new k},alphaMap:{value:null},alphaMapTransform:{value:new k},alphaTest:{value:0}}},Y={basic:{uniforms:tn([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:tn([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new P(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:tn([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new P(0)},specular:{value:new P(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:tn([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new P(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:tn([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new P(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:tn([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:tn([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:tn([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:tn([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:tn([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:tn([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new k},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new k}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:tn([J.common,J.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:tn([J.lights,J.fog,{color:{value:new P(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};Y.physical={uniforms:tn([Y.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new k},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new k},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new k},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new k},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new k},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new k},sheen:{value:0},sheenColor:{value:new P(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new k},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new k},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new k},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new k},attenuationDistance:{value:0},attenuationColor:{value:new P(0)},specularColor:{value:new P(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new k},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new k},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new k}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var rr={r:0,b:0,g:0},ir=new d,ar=new k;ar.set(-1,0,0,0,1,0,0,0,1);function or(e,t,n,r,i,a){let o=new P(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(rr,rn(e)),n.buffers.color.setClear(rr.r,rr.g,rr.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new O(new et(1,1,1),new j({name:`BackgroundCubeMaterial`,uniforms:_e(Y.backgroundCube.uniforms),vertexShader:Y.backgroundCube.vertexShader,fragmentShader:Y.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ir.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ar),l.material.toneMapped=z.getTransfer(i.colorSpace)!==st,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new O(new M(2,2),new j({name:`BackgroundMaterial`,uniforms:_e(Y.background.uniforms),vertexShader:Y.background.vertexShader,fragmentShader:Y.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=z.getTransfer(i.colorSpace)!==st,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function sr(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function cr(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lr(e,t,n,r){let a;function o(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let s=n.precision===void 0?`highp`:n.precision,c=o(s);c!==s&&(i(`WebGLRenderer:`,s,`not supported, using`,c,`instead.`),s=c);let l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=n.logarithmicDepthBuffer===!0&&l===!1;n.reversedDepthBuffer===!0&&l===!1&&i(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&l===!0&&i(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(a!==void 0)return a;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);a=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a},getMaxPrecision:o,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:u,reversedDepthBuffer:l,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,maxSamples:y,samples:b}}function ur(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ne,s=new k,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function dr(){return{get:()=>null,dispose(){}}}function fr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_t(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pr(t,n,r,i){let a={},o=new WeakMap,s=new FinalizationRegistry(e=>delete a[e]);function c(e){l(e.target)}function l(e){e.index!==null&&n.remove(e.index);for(let t in e.attributes)n.remove(e.attributes[t]);e.removeEventListener(`dispose`,c),delete a[e.id],s.unregister(e);let t=o.get(e);t&&(n.remove(t),o.delete(e)),i.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,r.memory.geometries--}function u(t){let r=t.index,i=t.attributes.position,a=0;if(i===void 0)return;let s=r===null?i.array.length/3-1:r.array.length,c=new(i.count>=65535?e:T)(Math.ceil(s/3)*6,1),l=c.array;if(r!==null){let e=r.array;a=r.version;for(let t=0,n=0;t<s;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];l[n++]=r,l[n++]=i,l[n++]=i,l[n++]=a,l[n++]=a,l[n++]=r}}else{a=i.version;for(let e=0,t=0;e<s;e+=3){let n=e+0,r=e+1,i=e+2;l[t++]=n,l[t++]=r,l[t++]=r,l[t++]=i,l[t++]=i,l[t++]=n}}c.version=a;let u=o.get(t);u&&n.remove(u),o.set(t,c)}return{get:function(e,t){return a[t.id]===void 0&&(t.addEventListener(`dispose`,c),a[t.id]=new WeakRef(t),s.register(t,t.id,t),r.memory.geometries++),t},update:function(e){let r=e.attributes;for(let e in r)n.update(r[e],t.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=o.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&u(e)}else u(e);return o.get(e)},dispose:function(){for(let e in a){let t=a[e].deref();t!==void 0&&l(t)}}}}function mr(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function hr(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:N(`WebGLInfo: Unknown draw mode:`,r)}}}}function gr(e,t,n){let r=new WeakMap,i=new I;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ge(h,p,m,u);g.type=E,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new B(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function _r(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ei={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ti(e,t,n,r,i,o){let s=new at(t,n,{type:e,depthBuffer:i,stencilBuffer:o,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new R;d.setAttribute(`position`,new en([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new en([0,2,0,0,2,0],2));let f=new p({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new O(d,f),g=new m(-1,1,1,-1,0,1),_=null,v=null,y=!1,b,x=null,S=[],C=!1;this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=s.width,n=s.height;S.length>0&&c===null&&(c=new at(t,n,{type:a,depthBuffer:!1,stencilBuffer:!1}),l=new at(t,n,{type:a,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&u===null&&(u=new mt(t,n),o===!0&&(u.format=ie,u.type=ct)),s.dispose(),s.depthTexture=r?u:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(s),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e,t){e.toneMapping=b,y=!0;let n=s,r=c;for(let i=0;i<S.length;i++){let a=S[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===c?l:c))}if(_!==e.outputColorSpace||v!==e.toneMapping){_=e.outputColorSpace,v=e.toneMapping,f.defines={},z.getTransfer(_)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=ei[v];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(x),e.render(h,g),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var ni=new re,ri=new mt(1,1),ii=new pt(1),X=new ge,ai=new it,oi=new F,si=[],ci=[],li=new Float32Array(16),ui=new Float32Array(9),di=new Float32Array(4);function fi(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=si[i];if(a===void 0&&(a=new Float32Array(i),si[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Z(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Q(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function pi(e,t){let n=ci[t];n===void 0&&(n=new Int32Array(t),ci[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function mi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Z(n,t))return;e.uniform2fv(this.addr,t),Q(n,t)}}function gi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Z(n,t))return;e.uniform3fv(this.addr,t),Q(n,t)}}function _i(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Z(n,t))return;e.uniform4fv(this.addr,t),Q(n,t)}}function ea(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Z(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Q(n,t)}else{if(Z(n,r))return;di.set(r),e.uniformMatrix2fv(this.addr,!1,di),Q(n,r)}}function ta(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Z(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Q(n,t)}else{if(Z(n,r))return;ui.set(r),e.uniformMatrix3fv(this.addr,!1,ui),Q(n,r)}}function na(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Z(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Q(n,t)}else{if(Z(n,r))return;li.set(r),e.uniformMatrix4fv(this.addr,!1,li),Q(n,r)}}function ra(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ia(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Z(n,t))return;e.uniform2iv(this.addr,t),Q(n,t)}}function aa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Z(n,t))return;e.uniform3iv(this.addr,t),Q(n,t)}}function oa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Z(n,t))return;e.uniform4iv(this.addr,t),Q(n,t)}}function sa(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ca(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Z(n,t))return;e.uniform2uiv(this.addr,t),Q(n,t)}}function la(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Z(n,t))return;e.uniform3uiv(this.addr,t),Q(n,t)}}function ua(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Z(n,t))return;e.uniform4uiv(this.addr,t),Q(n,t)}}function da(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function fa(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?da(ri):ni,n.setTexture2D(t||a,i)}function pa(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ai,i)}function ma(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?da(ii):oi,n.setTextureCube(t||a,i)}function ha(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||X,i)}function ga(e){switch(e){case 5126:return mi;case 35664:return hi;case 35665:return gi;case 35666:return _i;case 35674:return ea;case 35675:return ta;case 35676:return na;case 5124:case 35670:return ra;case 35667:case 35671:return ia;case 35668:case 35672:return aa;case 35669:case 35673:return oa;case 5125:return sa;case 36294:return ca;case 36295:return la;case 36296:return ua;case 35678:case 36198:case 36298:case 36306:case 35682:return fa;case 35679:case 36299:case 36307:return pa;case 35680:case 36300:case 36308:case 36293:return ma;case 36289:case 36303:case 36311:case 36292:return ha}}function _a(e,t){e.uniform1fv(this.addr,t)}function eo(e,t){let n=fi(t,this.size,2);e.uniform2fv(this.addr,n)}function to(e,t){let n=fi(t,this.size,3);e.uniform3fv(this.addr,n)}function no(e,t){let n=fi(t,this.size,4);e.uniform4fv(this.addr,n)}function ro(e,t){let n=fi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function io(e,t){let n=fi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ao(e,t){let n=fi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function oo(e,t){e.uniform1iv(this.addr,t)}function so(e,t){e.uniform2iv(this.addr,t)}function co(e,t){e.uniform3iv(this.addr,t)}function lo(e,t){e.uniform4iv(this.addr,t)}function uo(e,t){e.uniform1uiv(this.addr,t)}function fo(e,t){e.uniform2uiv(this.addr,t)}function po(e,t){e.uniform3uiv(this.addr,t)}function mo(e,t){e.uniform4uiv(this.addr,t)}function ho(e,t,n){let r=this.cache,i=t.length,a=pi(n,i),o;Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?da(ri):ni;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function go(e,t,n){let r=this.cache,i=t.length,a=pi(n,i);Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ai,a[e])}function _o(e,t,n){let r=this.cache,i=t.length,a=pi(n,i),o;Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?da(ii):oi;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function es(e,t,n){let r=this.cache,i=t.length,a=pi(n,i);Z(r,a)||(e.uniform1iv(this.addr,a),Q(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||X,a[e])}function ts(e){switch(e){case 5126:return _a;case 35664:return eo;case 35665:return to;case 35666:return no;case 35674:return ro;case 35675:return io;case 35676:return ao;case 5124:case 35670:return oo;case 35667:case 35671:return so;case 35668:case 35672:return co;case 35669:case 35673:return lo;case 5125:return uo;case 36294:return fo;case 36295:return po;case 36296:return mo;case 35678:case 36198:case 36298:case 36306:case 35682:return ho;case 35679:case 36299:case 36307:return go;case 35680:case 36300:case 36308:case 36293:return _o;case 36289:case 36303:case 36311:case 36292:return es}}var ns=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ga(t.type)}},rs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ts(t.type)}},is=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},as=/(\w+)(\])?(\[|\.)?/g;function os(e,t){e.seq.push(t),e.map[t.id]=t}function ss(e,t,n){let r=e.name,i=r.length;for(as.lastIndex=0;;){let a=as.exec(r),o=as.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){os(n,l===void 0?new ns(s,e,t):new rs(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new is(s),os(n,e)),n=e}}}var cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ss(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ls(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var us=37297,ds=0;function fs(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ps=new k;function ms(e){z._getMatrix(ps,z.workingColorSpace,e);let t=`mat3( ${ps.elements.map(e=>e.toFixed(4))} )`;switch(z.getTransfer(e)){case an:return[t,`LinearTransferOETF`];case st:return[t,`sRGBTransferOETF`];default:return i(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function hs(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+fs(e.getShaderSource(t),r)}return i}var gs={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},_s=new H;function ec(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function tc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function nc(e){return e!==``}function rc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ic(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ac=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(e){return e.replace(ac,sc)}function sc(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return oc(n)}var cc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lc(e){return e.replace(cc,uc)}function uc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function dc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var fc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},pc={302:`ENVMAP_MODE_REFRACTION`},mc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hc(e,t,n,r){let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=function(e){return fc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),u=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,d=function(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:pc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}(n),f=function(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:mc[e.combine]||`ENVMAP_BLENDING_NONE`}(n),p=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(nc).join(`
`)}(n),m=ec(o),h=a.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(nc).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(nc).join(`
`)).length>0&&(_+=`
`)):(g=[dc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(nc).join(`
`),_=[dc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=gs[t];return n===void 0?(i(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=ms(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(z.getLuminanceCoefficients(_s),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_s.x.toFixed(4)}, ${_s.y.toFixed(4)}, ${_s.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(nc).join(`
`)),s=oc(s),s=rc(s,n),s=ic(s,n),c=oc(c),c=rc(c,n),c=ic(c,n),s=lc(s),c=lc(c),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+s,b=v+_+c,x=ls(a,a.VERTEX_SHADER,y),S=ls(a,a.FRAGMENT_SHADER,b);a.attachShader(h,x),a.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&a.bindAttribLocation(h,0,`position`):a.bindAttribLocation(h,0,n.index0AttributeName),a.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(h)||``,r=a.getShaderInfoLog(x)||``,o=a.getShaderInfoLog(S)||``,s=n.trim(),c=r.trim(),l=o.trim(),u=!0,d=!0;if(a.getProgramParameter(h,a.LINK_STATUS)===!1){if(u=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,h,x,S);else{let e=hs(a,x,`vertex`),n=hs(a,S,`fragment`);N(`WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(h,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+s+`
`+e+`
`+n)}}else s===``?(c===``||l===``)&&(d=!1):i(`WebGLProgram: Program Info Log:`,s);d&&(t.diagnostics={runnable:u,programLog:s,vertexShader:{log:c,prefix:g},fragmentShader:{log:l,prefix:_}})}a.deleteShader(x),a.deleteShader(S),w=new cs(a,h),T=tc(a,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=a.getProgramParameter(h,us)),E},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ds++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var gc=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new el(e),t.set(e,n)),n}},el=class{constructor(e){this.id=gc++,this.code=e,this.usedTimes=0}};function tl(e,t,n,r,a,o){let s=new b,c=new _c,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function g(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.diffuseRoughness&&s.enable(25),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}return{getParameters:function(a,s,u,d,h,g){let _=d.fog,v=h.geometry,y=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?d.environment:null,b=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,x=t.get(a.envMap||y,b),S=p[a.type],C=r.precision;a.precision!==null&&(C=r.getMaxPrecision(a.precision))!==a.precision&&i(`WebGLProgram.getParameters:`,a.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,ee;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Y[S];D=e.vertexShader,O=e.fragmentShader}else{D=a.vertexShader,O=a.fragmentShader;let e=c.getVertexShaderStage(a),t=c.getFragmentShaderStage(a);c.update(a,e,t),k=e.id,ee=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=h.isInstancedMesh===!0,j=h.isBatchedMesh===!0,M=!!a.map,re=!!a.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!a.aoMap,oe=!!a.lightMap,se=!!a.bumpMap&&a.wireframe===!1,P=!!a.normalMap,ce=!!a.displacementMap,F=!!a.emissiveMap,I=!!a.metalnessMap,le=!!a.roughnessMap,L=a.anisotropy>0,ue=a.clearcoat>0,de=a.diffuseRoughness>0,fe=a.dispersion>0,pe=a.retroreflectivity>0,R=a.iridescence>0,me=a.sheen>0,he=a.transmission>0,B=L&&!!a.anisotropyMap,ge=ue&&!!a.clearcoatMap,_e=ue&&!!a.clearcoatNormalMap,et=ue&&!!a.clearcoatRoughnessMap,tt=de&&!!a.diffuseRoughnessMap,nt=R&&!!a.iridescenceMap,rt=R&&!!a.iridescenceThicknessMap,it=me&&!!a.sheenColorMap,at=me&&!!a.sheenRoughnessMap,ot=!!a.specularMap,st=!!a.specularColorMap,V=!!a.specularIntensityMap,ct=he&&!!a.transmissionMap,lt=he&&!!a.thicknessMap,ut=!!a.gradientMap,dt=!!a.alphaMap,ft=a.alphaTest>0,pt=!!a.alphaHash,H=!!a.extensions,mt=0;a.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(mt=e.toneMapping);let ht=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,gt={shaderID:S,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:ee,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:C,batching:j,batchingColor:j&&h._colorsTexture!==null,instancing:A,instancingColor:A&&h.instanceColor!==null,instancingMorph:A&&h.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:z.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:M,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?ht.length-1:null,envMapSize:N?ht[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:P,displacementMap:ce,emissiveMap:F,normalMapObjectSpace:P&&a.normalMapType===1,normalMapTangentSpace:P&&a.normalMapType===0,packedNormalMap:P&&a.normalMapType===0&&function(e){return e===1030||e===37490||e===36285}(a.normalMap.format),metalnessMap:I,roughnessMap:le,anisotropy:L,anisotropyMap:B,clearcoat:ue,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:et,diffuseRoughness:de,diffuseRoughnessMap:tt,dispersion:fe,retroreflection:pe,iridescence:R,iridescenceMap:nt,iridescenceThicknessMap:rt,sheen:me,sheenColorMap:it,sheenRoughnessMap:at,specularMap:ot,specularColorMap:st,specularIntensityMap:V,transmission:he,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:pt,combine:a.combine,mapUv:M&&m(a.map.channel),aoMapUv:ae&&m(a.aoMap.channel),lightMapUv:oe&&m(a.lightMap.channel),bumpMapUv:se&&m(a.bumpMap.channel),normalMapUv:P&&m(a.normalMap.channel),displacementMapUv:ce&&m(a.displacementMap.channel),emissiveMapUv:F&&m(a.emissiveMap.channel),metalnessMapUv:I&&m(a.metalnessMap.channel),roughnessMapUv:le&&m(a.roughnessMap.channel),anisotropyMapUv:B&&m(a.anisotropyMap.channel),clearcoatMapUv:ge&&m(a.clearcoatMap.channel),clearcoatNormalMapUv:_e&&m(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&m(a.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&m(a.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&m(a.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&m(a.iridescenceThicknessMap.channel),sheenColorMapUv:it&&m(a.sheenColorMap.channel),sheenRoughnessMapUv:at&&m(a.sheenRoughnessMap.channel),specularMapUv:ot&&m(a.specularMap.channel),specularColorMapUv:st&&m(a.specularColorMap.channel),specularIntensityMapUv:V&&m(a.specularIntensityMap.channel),transmissionMapUv:ct&&m(a.transmissionMap.channel),thicknessMapUv:lt&&m(a.thicknessMap.channel),alphaMapUv:dt&&m(a.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(P||L),vertexNormals:!!v.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(M||dt),fog:!!_,useFog:a.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||v.attributes.normal===void 0&&P===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ne,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:s.sun.length,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numSunLightShadows:s.sunShadowMap.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:M&&a.map.isVideoTexture===!0&&z.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:F&&a.emissiveMap.isVideoTexture===!0&&z.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:H&&a.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(H&&a.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(h(n,t),g(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=Y[t];n=le.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=d.get(n);return r===void 0?(r=new hc(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function nl(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function rl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function il(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function al(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||rl),r.length>1&&r.sort(t||il),i.length>1&&i.sort(t||il)}}}function ol(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new al,e.set(t,[i])):n>=r.length?(i=new al,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function sl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new P};break;case`SpotLight`:n={position:new H,direction:new H,color:new P,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new P,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new P,groundColor:new P};break;case`RectAreaLight`:n={color:new P,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function cl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ll=0;function ul(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function dl(e){let t=new sl,n=cl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new d,o=new d;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ul);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ll++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function fl(e){let t=new dl(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function pl(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new fl(e),t.set(n,[a])):r>=i.length?(a=new fl(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}function ml(){this.enabled=this.needsUpdate=!1,this.autoUpdate=!0,this.type=1,this.render=()=>{}}function hl(e,t){let n=new function(){let t=!1,n=new I,r=null,i=new I(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ee[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new P(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ne=0,A=e.getParameter(e.VERSION);A.indexOf(`WebGL`)===-1?A.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),te=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(A)[1]),te=ne>=1);let j=null,M={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new I().fromArray(re),oe=new I().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),F(e.CULL_FACE),de(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:N(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:N(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:N(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:N(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function R(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:le,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),R(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(te&&e.lineWidth(t),E=t)},setPolygonOffset:R,setScissorTest:function(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+k-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){N(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){N(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){N(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){N(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){N(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){N(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){N(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){N(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){N(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){N(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new P(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function gl(e,t,r,a,o,s,l){let d=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new B,h=new WeakMap,_=new Set,y,b=new WeakMap,x=new Set,S=new FinalizationRegistry(e=>x.delete(e)),C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):de(`canvas`)}function T(e,t,n){let r=1,a=lt(e);if((a.width>n||a.height>n)&&(r=n/Math.max(a.width,a.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*a.width),o=Math.floor(r*a.height);y===void 0&&(y=w(n,o));let s=t?w(n,o):y;return s.width=n,s.height=o,s.getContext(`2d`).drawImage(e,0,0,n,o),i(`WebGLRenderer: Texture has been resized from (`+a.width+`x`+a.height+`) to (`+n+`x`+o+`).`),s}return`data`in e&&i(`WebGLRenderer: Image in DataTexture is too big (`+a.width+`x`+a.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,a,o,s,c=!1){if(n!==null){if(e[n]!==void 0)return e[n];i(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let l;o&&((l=t.get(`EXT_texture_norm16`))||i(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=r;if(r===e.RED&&(a===e.FLOAT&&(u=e.R32F),a===e.HALF_FLOAT&&(u=e.R16F),a===e.UNSIGNED_BYTE&&(u=e.R8),a===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),a===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),r===e.RED_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.R8UI),a===e.UNSIGNED_SHORT&&(u=e.R16UI),a===e.UNSIGNED_INT&&(u=e.R32UI),a===e.BYTE&&(u=e.R8I),a===e.SHORT&&(u=e.R16I),a===e.INT&&(u=e.R32I)),r===e.RG&&(a===e.FLOAT&&(u=e.RG32F),a===e.HALF_FLOAT&&(u=e.RG16F),a===e.UNSIGNED_BYTE&&(u=e.RG8),a===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),a===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RG8UI),a===e.UNSIGNED_SHORT&&(u=e.RG16UI),a===e.UNSIGNED_INT&&(u=e.RG32UI),a===e.BYTE&&(u=e.RG8I),a===e.SHORT&&(u=e.RG16I),a===e.INT&&(u=e.RG32I)),r===e.RGB_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGB8UI),a===e.UNSIGNED_SHORT&&(u=e.RGB16UI),a===e.UNSIGNED_INT&&(u=e.RGB32UI),a===e.BYTE&&(u=e.RGB8I),a===e.SHORT&&(u=e.RGB16I),a===e.INT&&(u=e.RGB32I)),r===e.RGBA_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),a===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),a===e.UNSIGNED_INT&&(u=e.RGBA32UI),a===e.BYTE&&(u=e.RGBA8I),a===e.SHORT&&(u=e.RGBA16I),a===e.INT&&(u=e.RGBA32I)),r===e.RGB&&(a===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),a===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),a===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),a===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),r===e.RGBA){let t=c?an:z.getTransfer(s);a===e.FLOAT&&(u=e.RGBA32F),a===e.HALF_FLOAT&&(u=e.RGBA16F),a===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),a===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),a===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),a===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),a===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,i(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ne(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=new WeakRef(e);a.get(e).__ref=t,x.add(t),S.register(e,t,t)}function j(e){let t=a.get(e).__ref;t!==void 0&&(x.delete(t),S.unregister(t))}function M(e){ae(e.target)}function re(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,M),j(e),se(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&_.delete(e)}function oe(e){e.removeEventListener(`dispose`,re),j(e),ce(e)}function se(e){let t=a.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=b.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&P(e),Object.keys(r).length===0&&b.delete(n)}a.remove(e)}function P(t){let n=a.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=b.get(r);delete i[n.__cacheKey],l.memory.textures--}function ce(t){let n=a.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ae(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=a.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),l.memory.textures--),a.remove(i[t])}a.remove(t)}let F=0;function I(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(t,n){let o=a.get(t);if(t.isVideoTexture&&function(e){let t=l.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&o.__version!==t.version){let e=t.image;if(e===null)i(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)i(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(o,t,n);return}}else t.isExternalTexture&&(o.__webglTexture=t.sourceTexture?t.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,o.__webglTexture,e.TEXTURE0+n)}function L(t,n){let i=a.get(t);t.version>0&&i.__version!==t.version?et(i,t,n):r.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+n)}let ue={[n]:e.REPEAT,[ut]:e.CLAMP_TO_EDGE,[te]:e.MIRRORED_REPEAT},fe={[u]:e.NEAREST,[ot]:e.NEAREST_MIPMAP_NEAREST,[g]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[v]:e.LINEAR_MIPMAP_NEAREST,[f]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function R(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&i(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||a.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,o.getMaxAnisotropy())),a.get(r).__currentAnisotropy=r.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),A(n));let i=n.source,a=b.get(i);a===void 0&&(a={},b.set(i,a));let o=I(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},l.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,n,i,a){let o=t.updateRanges;if(o.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=he(r.start,n.width,4),c=he(t.start,n.width,4);r.start<=i+1&&a===c&&he(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=r.getParameter(e.UNPACK_ROW_LENGTH),l=r.getParameter(e.UNPACK_SKIP_PIXELS),u=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;r.pixelStorei(e.UNPACK_SKIP_PIXELS,u),r.pixelStorei(e.UNPACK_SKIP_ROWS,d),r.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}t.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,c),r.pixelStorei(e.UNPACK_SKIP_PIXELS,l),r.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,n,c){let l=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(l=e.TEXTURE_3D);let u=me(t,n),d=n.source;r.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=a.get(d);if(d.version!==f.__version||u===!0){if(r.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=z.getPrimaries(z.workingColorSpace),i=n.colorSpace===``?null:z.getPrimaries(n.colorSpace),a=n.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=T(n.image,!1,o.maxTextureSize);t=ct(n,t);let a=s.convert(n.format,n.colorSpace),p=s.convert(n.type),m=k(n.internalFormat,a,p,n.normalized,n.colorSpace,n.isVideoTexture);R(l,n);let h,g=n.mipmaps,v=n.isVideoTexture!==!0,y=f.__version===void 0||u===!0,b=d.dataReady,x=ne(n,t);if(n.isDepthTexture)m=ee(n.format===ie,n.type),y&&(v?r.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):r.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,a,p,null));else if(n.isDataTexture){if(g.length>0){v&&y&&r.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],v?b&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,a,p,h.data):r.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,a,p,h.data);n.generateMipmaps=!1}else v?(y&&r.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height),b&&ge(n,t,a,p)):r.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,a,p,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){v&&y&&r.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,t.depth);for(let o=0,s=g.length;o<s;o++)if(h=g[o],n.format!==1023){if(a!==null){if(v){if(b){if(n.layerUpdates.size>0){let t=ht(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*t/h.data.BYTES_PER_ELEMENT,(i+1)*t/h.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,o,0,0,i,h.width,h.height,1,a,n)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,o,0,0,0,h.width,h.height,t.depth,a,h.data)}}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,o,m,h.width,h.height,t.depth,0,h.data,0,0)}else i(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,o,0,0,0,h.width,h.height,t.depth,a,p,h.data):r.texImage3D(e.TEXTURE_2D_ARRAY,o,m,h.width,h.height,t.depth,0,a,p,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{v&&y&&r.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,o=g.length;t<o;t++)h=g[t],n.format===1023?v?b&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,a,p,h.data):r.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,a,p,h.data):a===null?i(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&r.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,a,h.data):r.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(v){if(y&&r.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,t.width,t.height,t.depth),b){if(n.layerUpdates.size>0){let i=ht(t.width,t.height,n.format,n.type);for(let o of n.layerUpdates){let n=t.data.subarray(o*i/t.data.BYTES_PER_ELEMENT,(o+1)*i/t.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,a,p,n)}n.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,a,p,t.data)}}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,a,p,t.data)}else if(n.isData3DTexture)v?(y&&r.texStorage3D(e.TEXTURE_3D,x,m,t.width,t.height,t.depth),b&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,a,p,t.data)):r.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,a,p,t.data);else if(n.isFramebufferTexture){if(y){if(v)r.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height);else{let n=t.width,i=t.height;for(let t=0;t<x;t++)r.texImage2D(e.TEXTURE_2D,t,m,n,i,0,a,p,null),n>>=1,i>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),_.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=lt(g[0]);r.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],v?b&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,a,p,h):r.texImage2D(e.TEXTURE_2D,t,m,a,p,h);n.generateMipmaps=!1}else if(v){if(y){let n=lt(t);r.texStorage2D(e.TEXTURE_2D,x,m,n.width,n.height)}b&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,a,p,t)}else r.texImage2D(e.TEXTURE_2D,0,m,a,p,t);E(n)&&n.mipmapsAutoUpdate===!0&&D(l),f.__version=d.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function et(t,n,c){if(n.image.length!==6)return;let l=me(t,n),u=n.source;r.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=a.get(u);if(u.version!==d.__version||l===!0){r.activeTexture(e.TEXTURE0+c);let t=z.getPrimaries(z.workingColorSpace),a=n.colorSpace===``?null:z.getPrimaries(n.colorSpace),f=n.colorSpace===``||t===a?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=n.isCompressedTexture||n.image[0].isCompressedTexture,m=n.image[0]&&n.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=T(n.image[e],!0,o.maxCubemapSize):h[e]=m?n.image[e].image:n.image[e],h[e]=ct(n,h[e]);let g=h[0],_=s.convert(n.format,n.colorSpace),v=s.convert(n.type),y=k(n.internalFormat,_,v,n.normalized,n.colorSpace),b=n.isVideoTexture!==!0,x=d.__version===void 0||l===!0,S=u.dataReady,C=ne(n,g),w;if(R(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(y=ee(n.format===ie,n.type),x){if(b)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&x&&r.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,g.width,g.height);for(let t=0;t<6;t++){w=h[t].mipmaps;for(let a=0;a<w.length;a++){let o=w[a];n.format===1023?b?S&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,a,0,0,o.width,o.height,_,v,o.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,a,y,o.width,o.height,0,_,v,o.data):_===null?i(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,a,0,0,o.width,o.height,_,o.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,a,y,o.width,o.height,0,o.data)}}}else{if(w=n.mipmaps,b&&x){w.length>0&&C++;let t=lt(h[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?S&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let n=0;n<w.length;n++){let i=w[n].image[t].image;b?S&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,i.width,i.height,_,v,i.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,i.width,i.height,0,_,v,i.data)}}else{b?S&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let n=0;n<w.length;n++){let i=w[n];b?S&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,_,v,i.image[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,_,v,i.image[t])}}}E(n)&&n.mipmapsAutoUpdate===!0&&D(e.TEXTURE_CUBE_MAP),d.__version=u.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function tt(t,n,i,o,c,l){let u=s.convert(i.format,i.colorSpace),f=s.convert(i.type),p=k(i.internalFormat,u,f,i.normalized,i.colorSpace),m=a.get(n),h=a.get(i);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>l),i=Math.max(1,n.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?r.texImage3D(c,l,p,t,i,n.depth,0,u,f,null):r.texImage2D(c,l,p,t,i,0,u,f,null)}r.bindFramebuffer(e.FRAMEBUFFER,t),V(n)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,c,h.__webglTexture,0,st(n)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,c,h.__webglTexture,l),r.bindFramebuffer(e.FRAMEBUFFER,null)}function nt(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;V(n)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,st(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,st(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),l=k(a.internalFormat,o,c,a.normalized,a.colorSpace);V(n)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,st(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,st(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function rt(t,n,i){let o=n.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=a.get(n.depthTexture);s.__renderTarget=n;let c=o?n.depthTexture.image[0]:n.depthTexture.image;s.__webglTexture&&c.width===n.width&&c.height===n.height||(c.width=n.width,c.height=n.height,n.depthTexture.needsUpdate=!0),o?L(n.depthTexture,0):le(n.depthTexture,0);let l=s.__webglTexture,u=st(n),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)V(n)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else if(n.depthTexture.format===1027)V(n)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function it(t){let n=a.get(t),i=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(i)for(let e=0;e<6;e++)rt(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?rt(n.__webglFramebuffer[0],t,0):rt(n.__webglFramebuffer,t,0)}else if(i){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=e.createRenderbuffer(),nt(n.__webglDepthbuffer[i],t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),nt(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}r.bindFramebuffer(e.FRAMEBUFFER,null)}let at=[];function st(e){return Math.min(o.maxSamples,e.samples)}function V(e){let n=a.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ct(e,t){let n=e.colorSpace,r=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(z.getTransfer(n)===`srgb`?(r!==1023||a!==1009)&&i(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):N(`WebGLTextures: Unsupported texture color space:`,n)),t}function lt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=F;return e>=o.maxTextures&&i(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+o.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=le,this.setTexture2DArray=function(t,n){let i=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?_e(i,t,n):(t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null),r.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let i=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?_e(i,t,n):r.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=L,this.rebindTextures=function(t,n,r){let i=a.get(t);n!==void 0&&tt(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&it(t)},this.setupRenderTarget=function(t){let n=t.texture,i=a.get(t),o=a.get(n);t.addEventListener(`dispose`,re),A(t);let c=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=c.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=n.version,l.memory.textures++),u){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let r=0;r<n.mipmaps.length;r++)i.__webglFramebuffer[t][r]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=c.length;t<n;t++){let n=a.get(c[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),l.memory.textures++)}if(t.samples>0&&V(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<c.length;n++){let r=c[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=s.convert(r.format,r.colorSpace),o=s.convert(r.type),l=k(r.internalFormat,a,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=st(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),nt(i.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){r.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),R(e.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)tt(i.__webglFramebuffer[r][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,a);else tt(i.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);E(n)?D(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}else if(d){for(let n=0,o=c.length;n<o;n++){let o=c[n],s=a.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(l,s.__webglTexture),R(l,o),tt(i.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,l,0),E(o)&&D(l)}r.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(a,o.__webglTexture),R(a,n),n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)tt(i.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,a,r);else tt(i.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);E(n)?D(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}t.depthBuffer&&it(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,i=t.length;n<i;n++){let i=t[n];if(E(i)&&i.mipmapsAutoUpdate===!0){let t=O(e),n=a.get(i).__webglTexture;r.bindTexture(t,n),D(t),r.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(V(t)===!1){let n=t.textures,i=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=a.get(t),u=n.length>1;if(u)for(let t=0;t<n.length;t++)r.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let r=0;r<n.length;r++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[r]);let t=a.get(n[r]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,o,0,0,i,o,s,e.NEAREST),p===!0&&(at.length=0,at.push(e.COLOR_ATTACHMENT0+r),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&at.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,at))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<n.length;t++){r.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let i=a.get(n[t]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=V,this.dispose=function(){for(let e of x){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}x.clear(),_.clear()}}function _l(e,t){return{convert:function(n,r=``){let i,a=z.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var eu=class extends oe{constructor(){super(),this.enabled=this.isPresenting=!1,this.cameraAutoUpdate=!0}getCamera(){}updateCamera(){}getDepthSensingMesh(){return null}hasDepthSensing(){return!1}getEnvironmentBlendMode(){}setAnimationLoop(){}dispose(){}},tu=new d,nu=new k;nu.set(-1,0,0,0,1,0,0,0,1);function ru(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(tu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(nu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,rn(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function iu(e,t,n,r){let a={},o={};function s(t){let n=a[t.id],r=t.uniforms,i=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,i);else c(t,e,0,i)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(t,n,r,i){if(u(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=p(i,!0);l(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function u(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)d(i[n],e,n)===!0&&(t=!0);return t}return d(i,r,a)}function d(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=p(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?i(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):i(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function m(t){let n=t.target;n.removeEventListener(`dispose`,m),e.deleteBuffer(a[n.id]),delete a[n.id],delete o[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,a[e.id])},update:function(n,i){let c=a[n.id];c===void 0&&(f(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),a[n.id]=c,n.addEventListener(`dispose`,m));let l=i.program;r.updateUBOMapping(n,l);let u=t.render.frame;o[n.id]!==u&&(s(n),o[n.id]=u)},dispose:function(){for(let t in a)e.deleteBuffer(a[t]);a={},o={}}}}var au=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ou=null;function su(){return ou===null&&(ou=new fe(au,16,16,C,a),ou.name=`DFG_LUT`,ou.minFilter=c,ou.magFilter=c,ou.wrapS=ut,ou.wrapT=ut,ou.generateMipmaps=!1,ou.needsUpdate=!0),ou}var cu=class{constructor(e={}){let{canvas:t=pe(),context:n=null,depth:o=!0,stencil:s=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:h=`default`,failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1,outputBufferType:y=ft}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);b=n.getContextAttributes().alpha}else b=c;let x=y,S=new Set([me,l,on]),C=new Set([ft,ae,ce,ct,rt,dt]),w=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},O=null,k=null,ee=[],te=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,j=!1,M=null,re=null,ie=null,oe=null;this._outputColorSpace=_;let F=0,le=0,L=null,de=-1,fe=null,R=new I,he=new I,B=null,ge=new P(0),_e=0,et=t.width,tt=t.height,nt=1,it=null,ot=null,st=new I(0,0,et,tt),V=new I(0,0,et,tt),lt=!1,ut=new r,pt=new gt,mt=!1,ht=!1,_t=new d,en=new H,tn=new I,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function an(){return L===null?nt:1}let U=n;function sn(e,n){return t.getContext(e,n)}let cn,ln,W,un,G,K,dn,fn,pn,mn,hn,gn,_n,er,q,J,Y,rr,ir,ar,ei,ni,ri;try{let e={alpha:!0,depth:o,stencil:s,antialias:u,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:h,failIfMajorPerformanceCaveat:g};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ai,!1),t.addEventListener(`webglcontextrestored`,oi,!1),t.addEventListener(`webglcontextcreationerror`,si,!1),U===null){let t=`webgl2`;if((U=sn(t,e))===null)throw sn(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ii()}catch(e){throw t.removeEventListener(`webglcontextlost`,ai,!1),t.removeEventListener(`webglcontextrestored`,oi,!1),t.removeEventListener(`webglcontextcreationerror`,si,!1),N(`WebGLRenderer: `+e.message),e}function ii(){cn=new fr(U),cn.init(),ei=new _l(U,cn),ln=new lr(U,cn,e,ei),W=new hl(U,cn),ln.reversedDepthBuffer&&v&&W.buffers.depth.setReversed(!0),re=U.createFramebuffer(),ie=U.createFramebuffer(),oe=U.createFramebuffer(),un=new hr(U),G=new nl,K=new gl(U,cn,W,G,ln,ei,un),dn=new dr(A),fn=new nr(U),ni=new sr(U,fn),pn=new pr(U,fn,un,ni),mn=new _r(U,pn,fn,ni,un),rr=new gr(U,ln,K),q=new ur(G),hn=new tl(A,dn,cn,ln,ni,q),gn=new ru(A,G),_n=new ol,er=new pl(cn),Y=new or(A,dn,W,mn,b,p),J=new ml(A,mn,ln),ri=new iu(U,un,ln,W),ir=new cr(U,cn,un),ar=new mr(U,cn,un),un.programs=hn.programs,A.capabilities=ln,A.extensions=cn,A.properties=G,A.renderLists=_n,A.shadowMap=J,A.state=W,A.info=un}x!==1009&&(ne=new ti(x,t.width,t.height,u,o,s));let X=new eu(A,U);this.xr=X,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=cn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=cn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(e){e!==void 0&&(nt=e,this.setSize(et,tt,!1))},this.getSize=function(e){return e.set(et,tt)},this.setSize=function(e,n,r=!0){X.isPresenting?i(`WebGLRenderer: Can't change size while VR device is presenting.`):(et=e,tt=n,t.width=Math.floor(e*nt),t.height=Math.floor(n*nt),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(et*nt,tt*nt).floor()},this.setDrawingBufferSize=function(e,n,r){et=e,tt=n,nt=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(x===1009)N(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){i(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(R)},this.getViewport=function(e){return e.copy(st)},this.setViewport=function(e,t,n,r){e.isVector4?st.set(e.x,e.y,e.z,e.w):st.set(e,t,n,r),W.viewport(R.copy(st).multiplyScalar(an()).round())},this.getScissor=function(e){return e.copy(V)},this.setScissor=function(e,t,n,r){e.isVector4?V.set(e.x,e.y,e.z,e.w):V.set(e,t,n,r),W.scissor(he.copy(V).multiplyScalar(an()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(e){W.setScissorTest(lt=e)},this.setOpaqueSort=function(e){it=e},this.setTransparentSort=function(e){ot=e},this.getClearColor=function(e){return e.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=S.has(t)}if(e){let e=L.texture.type,t=C.has(e),n=Y.getClearColor(),r=Y.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(w[0]=i,w[1]=a,w[2]=o,w[3]=r,U.clearBufferuiv(U.COLOR,0,w)):(T[0]=i,T[1]=a,T[2]=o,T[3]=r,U.clearBufferiv(U.COLOR,0,T))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ai,!1),t.removeEventListener(`webglcontextrestored`,oi,!1),t.removeEventListener(`webglcontextcreationerror`,si,!1),Y.dispose(),_n.dispose(),er.dispose(),K.dispose(),G.dispose(),dn.dispose(),mn.dispose(),pn.dispose(),ni.dispose(),ri.dispose(),hn.dispose(),X.dispose(),X.removeEventListener(`sessionstart`,di),X.removeEventListener(`sessionend`,fi),Z.stop()};function ai(e){e.preventDefault(),se(`WebGLRenderer: Context Lost.`),j=!0}function oi(){se(`WebGLRenderer: Context Restored.`),j=!1;let e=un.autoReset,t=J.enabled,n=J.autoUpdate,r=J.needsUpdate,i=J.type;ii(),un.autoReset=e,J.enabled=t,J.autoUpdate=n,J.needsUpdate=r,J.type=i}function si(e){N(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ci(e){let t=e.target;t.removeEventListener(`dispose`,ci),function(e){(function(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){hn.releaseProgram(e)}),e.isShaderMaterial&&hn.releaseShaderCache(e))})(e),G.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nn);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ia(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=pn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ni.setup(i,r,s,n,c);let h,g=ir;if(c!==null&&(h=fn.get(c),(g=ar).setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*an()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*an()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(cn.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?fn.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function li(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),mt===!0&&q.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ea(e,t,r),e.side=0,e.needsUpdate=!0,ea(e,t,r),e.side=2):ea(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),k=er.get(n),k.init(t),te.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),M!==null&&M.updateLights(k.state.lightsArray),ht=this.localClippingEnabled,(mt=q.init(this.clippingPlanes,ht))===!0&&q.setGlobalState(this.clippingPlanes,t),M!==null&&J.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];li(o,n,t,e),r.add(o)}else li(i,n,t,e),r.add(i)}}),k=te.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}cn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ui=null;function di(){Z.stop()}function fi(){Z.start()}let Z=new tr;Z.setAnimationLoop(function(e){ui&&ui(e)}),typeof self<`u`&&Z.setContext(self),this.setAnimationLoop=function(e){ui=e,X.setAnimationLoop(e),e===null?Z.stop():Z.start()},X.addEventListener(`sessionstart`,di),X.addEventListener(`sessionend`,fi),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){N(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(j===!0)return;M!==null&&M.renderStart(e,t);let n=X.enabled===!0&&X.isPresenting===!0,r=ne!==null&&(L===null||n)&&ne.begin(A,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(t),t=X.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,L),k=er.get(e,te.length),k.init(t),k.state.textureUnits=K.getTextureUnits(),te.push(k),_t.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pt.setFromArrayCamera(t):ut.setFromProjectionMatrix(_t,ue,t.reversedDepth),ht=this.localClippingEnabled,mt=q.init(this.clippingPlanes,ht),O=_n.get(e,ee.length),O.init(),ee.push(O),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&Q(e,t,-1/0,A.sortObjects)}Q(e,t,0,A.sortObjects),O.finish(),M!==null&&M.updateLights(k.state.lightsArray),A.sortObjects===!0&&O.sort(it,ot),(rn=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1)&&Y.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),mt===!0&&q.beginShadows();let i=k.state.shadowsArray;if(J.render(i,e,t),mt===!0&&q.endShadows(),(r&&ne.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mi(n,r,e,i[t]);rn&&Y.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pi(O,e,n,n.viewport)}}else r.length>0&&mi(n,r,e,t),rn&&Y.render(e),pi(O,e,t)}L!==null&&le===0&&(K.updateMultisampleRenderTarget(L),K.updateRenderTargetMipmap(L)),r&&ne.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),ni.resetDefaultState(),de=-1,fe=null,te.pop(),te.length>0?(k=te[te.length-1],K.setTextureUnits(k.state.textureUnits),mt===!0&&q.setGlobalState(A.clippingPlanes,k.state.camera)):k=null,ee.pop(),O=ee.length>0?ee[ee.length-1]:null,M!==null&&M.renderEnd()};function Q(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pt:ut;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tn.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_t);let i=mn.update(e),a=e.material;a.visible&&O.push(e,i,a,n,tn.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pt:ut;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=mn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tn.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tn.copy(e.boundingSphere.center)),tn.applyMatrix4(e.matrixWorld).applyMatrix4(_t)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,tn.z,s,t)}}else a.visible&&O.push(e,i,a,n,tn.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Q(i[e],t,n,r)}function pi(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),mt===!0&&q.setGlobalState(A.clippingPlanes,n),r&&W.viewport(R.copy(r)),i.length>0&&hi(i,t,n),a.length>0&&hi(a,t,n),o.length>0&&hi(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function mi(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=cn.has(`EXT_color_buffer_half_float`)||cn.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new at(1,1,{generateMipmaps:!0,type:e?a:ft,minFilter:f,samples:Math.max(4,ln.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:z.workingColorSpace})}let i=k.state.transmissionRenderTarget[r.id],o=r.viewport||R;i.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let c=A.getRenderTarget(),l=A.getActiveCubeFace(),u=A.getActiveMipmapLevel();A.setRenderTarget(i),A.getClearColor(ge),(_e=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),rn&&Y.render(n);let d=A.toneMapping;A.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),mt===!0&&q.setGlobalState(A.clippingPlanes,r),hi(e,n,r),K.updateMultisampleRenderTarget(i),K.updateRenderTargetMipmap(i),cn.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,gi(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(K.updateMultisampleRenderTarget(i),K.updateRenderTargetMipmap(i))}A.setRenderTarget(c,l,u),A.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),A.toneMapping=d}function hi(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&gi(o,t,n,s,l,c)}}function gi(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function _i(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ea(e,t,n){t.isScene!==!0&&(t=nn);let r=G.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=hn.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=hn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ci),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ra(e,s),d}else s.uniforms=hn.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,A),d=hn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=q.uniform),ra(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=_i(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ta(e,t,n,r,i){let a=G.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ea(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function na(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=cs.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ra(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ia(e,t,n,r,i){t.isScene!==!0&&(t=nn),K.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?A.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:z.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=G.get(r),y=k.state.lights;if(mt===!0&&(ht===!0||e!==fe)){let t=e===fe&&r.id===de;q.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==q.numPlanes||v.numIntersection!==q.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===_i(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?ta(r,t,i,s,h):ea(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,D=S.getUniforms(),O=v.uniforms;if(W.useProgram(S.program)&&(T=w=C=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(U,`projectionMatrix`,e.projectionMatrix),D.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(U,en.setFromMatrixPosition(e.matrixWorld)),ln.logarithmicDepthBuffer&&D.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(U,`sunShadowMap`,y.state.sunShadowMap,K),y.state.directionalShadowMap.length>0&&D.setValue(U,`directionalShadowMap`,y.state.directionalShadowMap,K),y.state.spotShadowMap.length>0&&D.setValue(U,`spotShadowMap`,y.state.spotShadowMap,K),y.state.pointShadowMap.length>0&&D.setValue(U,`pointShadowMap`,y.state.pointShadowMap,K)),i.isSkinnedMesh){D.setOptional(U,i,`bindMatrix`),D.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(U,`boneTexture`,e.boneTexture,K))}i.isBatchedMesh&&(D.setOptional(U,i,`batchingTexture`),D.setValue(U,`batchingTexture`,i._matricesTexture,K),D.setOptional(U,i,`batchingIdTexture`),D.setValue(U,`batchingIdTexture`,i._indirectTexture,K),D.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(U,`batchingColorTexture`,i._colorsTexture,K));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&rr.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=su()),w){if(D.setValue(U,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&aa(O,T),a&&r.fog===!0&&gn.refreshFogUniforms(O,a),gn.refreshMaterialUniforms(O,r,nt,tt,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=E,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}cs.upload(U,na(v),O,K)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(cs.upload(U,na(v),O,K),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(U,`center`,i.center),D.setValue(U,`modelViewMatrix`,i.modelViewMatrix),D.setValue(U,`normalMatrix`,i.normalMatrix),D.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ri.update(n,S),ri.bind(n,S)}}return S}function aa(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=G.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),G.get(e.texture).__webglTexture=t,G.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=G.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,F=t,le=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),R.copy(e.viewport),he.copy(e.scissor),B=e.scissorTest,W.viewport(R),W.scissor(he),W.setScissorTest(B),de=-1;return}if(o.__webglFramebuffer===void 0)K.setupRenderTarget(e);else if(o.__hasExternalTextures)K.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);K.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&K.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,R.copy(e.viewport),he.copy(e.scissor),B=e.scissorTest}else R.copy(st).multiplyScalar(nt).floor(),he.copy(V).multiplyScalar(nt).floor(),B=lt;if(n!==0&&(r=re),W.bindFramebuffer(U.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(R),W.scissor(he),W.setScissorTest(B),i){let r=G.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=G.get(e.textures[t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=G.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}de=-1};function oa(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ln.textureFormatReadable(e.format),t.__typeReadable=ln.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){N(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){W.bindFramebuffer(U.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=oa(o);if(u.__formatReadable===!1){N(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){N(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,ei.convert(c),ei.convert(l),a)}finally{let e=L===null?null:G.get(L).__webglFramebuffer;W.bindFramebuffer(U.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){W.bindFramebuffer(U.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let d=oa(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),U.readPixels(t,n,r,i,ei.convert(l),ei.convert(u),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let p=L===null?null:G.get(L).__webglFramebuffer;W.bindFramebuffer(U.FRAMEBUFFER,p);let m=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await D(U,m,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(f),U.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;K.setTexture2D(e,0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ei.convert(t.format),_=ei.convert(t.type),v;t.isData3DTexture?(K.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(K.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(K.setTexture2D(t,0),v=U.TEXTURE_2D),W.activeTexture(U.TEXTURE0),W.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(U.UNPACK_ROW_LENGTH),b=W.getParameter(U.UNPACK_IMAGE_HEIGHT),x=W.getParameter(U.UNPACK_SKIP_PIXELS),S=W.getParameter(U.UNPACK_SKIP_ROWS),C=W.getParameter(U.UNPACK_SKIP_IMAGES);W.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(U.UNPACK_SKIP_PIXELS,l),W.pixelStorei(U.UNPACK_SKIP_ROWS,u),W.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=G.get(e),r=G.get(t),h=G.get(n.__renderTarget),g=G.get(r.__renderTarget);W.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.DEPTH_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||G.has(e)){let n=G.get(e),r=G.get(t);W.bindFramebuffer(U.READ_FRAMEBUFFER,ie),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.COLOR_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(U.UNPACK_ROW_LENGTH,y),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(U.UNPACK_SKIP_PIXELS,x),W.pixelStorei(U.UNPACK_SKIP_ROWS,S),W.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&U.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){G.get(e).__webglFramebuffer===void 0&&K.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?K.setTextureCube(e,0):e.isData3DTexture?K.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?K.setTexture2DArray(e,0):K.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){F=0,le=0,L=null,W.reset(),ni.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ue}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=z._getDrawingBufferColorSpace(e),t.unpackColorSpace=z._getUnpackColorSpace()}},lu=64,uu=36,du=12,fu=6.75,pu=3,mu=du/lu,hu=25,gu=4e-4,_u=`
uniform sampler2D tAir;
vec2 airCell(vec2 c) { return texelFetch(tAir, ivec2(clamp(c, vec2(0.), vec2(63., 35.))), 0).xy; }
vec2 airAt(vec3 p) {
vec2 u = vec2(p.x / ${du.toFixed(2)} + .5, (p.y - ${pu.toFixed(2)}) / ${fu.toFixed(2)} + .5);
if (u.x < 0. || u.x > 1. || u.y < 0. || u.y > 1.) return vec2(0.);
vec2 g = u * vec2(${lu}., ${uu}.) - .5, i = floor(g), f = g - i;
return mix(mix(airCell(i), airCell(i + vec2(1, 0)), f.x), mix(airCell(i + vec2(0, 1)), airCell(i + vec2(1, 1)), f.x), f.y);
}
`,ed=()=>new Float32Array(2304),td=class{texture;vx=ed();vy=ed();nextX=ed();nextY=ed();pressure=ed();divergence=ed();offset=new Float32Array(9216);pointer=null;last={x:0,y:0};atRest=!0;constructor(){this.texture=new fe(this.offset,lu,uu,lt,E),this.texture.minFilter=this.texture.magFilter=u,this.texture.needsUpdate=!0}point(e,t){this.pointer||(this.last={x:e,y:t}),(this.pointer?.x!==e||this.pointer.y!==t)&&(this.pointer={x:e,y:t},this.atRest=!1)}release(){this.pointer=null}step(e){if(this.atRest)return;this.stir(e),this.carry(e),this.project();let t=Math.exp(-e*2.6),n=0;this.each(r=>{let i=this.offset[r*4]=(this.offset[r*4]+this.vx[r]*e)*t,a=this.offset[r*4+1]=(this.offset[r*4+1]+this.vy[r]*e)*t;n=Math.max(n,Math.abs(i),Math.abs(a),Math.abs(this.vx[r]),Math.abs(this.vy[r]))}),n<gu&&this.settle(),this.texture.needsUpdate=!0}settle(){for(let e of[this.vx,this.vy,this.pressure,this.offset])e.fill(0);this.atRest=!0}each(e){for(let t=1;t<35;t++)for(let n=1;n<63;n++)e(t*lu+n,n,t)}stir(e){if(!this.pointer)return;let t=(this.pointer.x-this.last.x)/e,n=(this.pointer.y-this.last.y)/e;this.last={...this.pointer};let r=Math.hypot(t,n);if(r<.05)return;let i=Math.min(1,hu/r);t*=i,n*=i;let a=(this.pointer.x/du+.5)*lu,o=((this.pointer.y-pu)/fu+.5)*uu;this.each((e,r,i)=>{let s=(r-a)**2+(i-o)**2;if(s>49)return;let c=Math.exp(-s/6)*.5;this.vx[e]+=(t-this.vx[e])*c,this.vy[e]+=(n-this.vy[e])*c})}carry(e){let{vx:t,vy:n}=this,r=Math.exp(-e*1.4);this.each((i,a,o)=>{let s=Math.min(62.99,Math.max(0,a-t[i]*e/mu)),c=Math.min(34.99,Math.max(0,o-n[i]*e/mu)),l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u,p=u*lu+l,m=e=>(e[p]*(1-d)+e[p+1]*d)*(1-f)+(e[p+lu]*(1-d)+e[p+lu+1]*d)*f;this.nextX[i]=m(t)*r,this.nextY[i]=m(n)*r}),[this.vx,this.nextX]=[this.nextX,this.vx],[this.vy,this.nextY]=[this.nextY,this.vy]}project(){let{vx:e,vy:t,pressure:n,divergence:r}=this;this.each(i=>{r[i]=(e[i+1]-e[i-1]+t[i+lu]-t[i-lu])*.5,n[i]*=.6});for(let e=0;e<6;e++)this.each(e=>n[e]=(n[e-1]+n[e+1]+n[e-lu]+n[e+lu]-r[e])*.25);this.each(r=>{e[r]-=(n[r+1]-n[r-1])*.5,t[r]-=(n[r+lu]-n[r-lu])*.5})}},nd=[`turn`,`sway`,`walk`,`assemble`,`climb`],rd=2.7,id=.3,ad=.25,od=e=>(e*rd).toFixed(3),sd=`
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
if (bone > 2.5 && bone < 4.5) swing(p, n, vec3(0., ${od(.5)}, 0.), -.12 - .95 * lift * lift);
if (bone > .5 && bone < 4.5) swing(p, n, vec3(0., ${od(.92)}, 0.), hip + .04);
if (bone > 6.5) swing(p, n, vec3(0., ${od(1.13)}, 0.), .42 - .22 * sin(at));
if (bone > 4.5) swing(p, n, vec3(0., ${od(1.41)}, 0.), -.40 * sin(at));
p.y += .12 + ${od(.018)} * cos(2. * at);
}
`,cd={copies:5,apart:.62,step:.7},ld=`
vec3 pixelled(vec3 p, float part, float bone, float size) {
float edge = ${id} * size;
vec2 q = vec2(p.x, p.y - ${ad});
if (part < .5) {
vec2 line = floor((q + .02) / ${id}) * ${id}, kept = floor((q + .02) / edge) * edge;
if (bone < 1.5) p.x += kept.x - line.x;
else p.y += kept.y - line.y;
return p;
}
vec2 cell = floor(q / edge);
p.xy = (cell + .5) * edge + (q - (floor(q / ${id}) + .5) * ${id}) * size + vec2(0., ${ad});
p.z *= sqrt(size);
float h = h1(cell + 3.5), g = h1(cell.yx + 9.5);
float late = (8. - cell.x * size) / 16. * .75 + h * .35;
float loose = smoothstep(0., .25, late - .84 - .34 * sin(uT * .32));
return p + loose * vec3(-.3 - 1.1 * h, (g - .5 * smoothstep(0., 1.6, cell.y * edge)) * 1.9 + .12 * sin(uT * .9 + h * 20.), (h - .5) * 2.);
}
`,ud=e=>`abs(motion - ${nd.indexOf(e)}.) < .5`,dd=`
void yaw(inout vec3 p, inout vec3 n, float angle) {
float s = sin(angle), c = cos(angle);
p.xz = vec2(p.x * c + p.z * s, p.z * c - p.x * s);
n.xz = vec2(n.x * c + n.z * s, n.z * c - n.x * s);
}
${sd}
${ld}
vec3 posed(vec3 p, vec4 facing, float motion, float knob, float pick, out vec3 n, out float part, out float faint) {
part = floor((facing.w + .5) / 16.);
float bone = facing.w - part * 16.;
n = facing.xyz / 127.;
faint = 1.;
if (${ud(`turn`)}) {
yaw(p, n, bone > 1.5 ? uT * -.05 : .5 + uT * .16);
} else if (${ud(`sway`)}) {
yaw(p, n, .42 + .2 * sin(uT * .35));
} else if (${ud(`walk`)}) {
if (part > 2.5) {
yaw(p, n, uT * -.06);
} else {
float copy = part > 1.5 ? 1. + floor(pick * ${cd.copies}. * .9999) : 0.;
walk(p, n, bone, knob * 6.28319 - copy * ${cd.step});
p.z += 1. - copy * ${cd.apart};
if (copy > .5) faint = .8 * pow(.68, copy - 1.);
yaw(p, n, -1. + .2 * sin(uT * .22));
if (dot(n, n) < .01) p += (cameraPosition - p) * .04;
}
} else if (${ud(`assemble`)}) {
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
`,fd=()=>Array.from({length:8},()=>1);function pd(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var md=e=>e*18-117,hd=12.6,gd=12,_d=.02,ef=.011,tf=.44,nf=.84,rf=.5,af=20,of=.12,sf=3,cf=.17,lf=.9,uf=[.1,.2],df=99,ff=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function pf(e,t){let[n,r]=[e.x-t.x,e.z-t.z],i=n*n+r*r;if(i<1e-6)return 0;let a=t.x*n+t.z*r,o=t.x*t.x+t.z*t.z-hd*hd,s=(Math.sqrt(Math.max(0,a*a-i*o))-a)/i;return Math.atan2(t.x+n*s,-(t.z+r*s))*180/Math.PI}var mf=class{light;calm;supplies=[];dark=1/0;constructor(e,t){this.light=e,this.calm=t}cut(e=0){this.dark=e}get powered(){return this.dark<of?14:Math.min(14,Math.max(0,(this.dark-sf)/cf))}get darkness(){let e=0;for(let{x:t}of this.light)e+=t;return Math.max(0,1-e/14/nf)}step(e,t,n,r,i){this.supplies.length!==i.length&&(this.supplies=i.map((e,r)=>({angle:pf(n[r],t),down:e,since:df}))),this.supplies.forEach((r,a)=>{i[a]!==r.down&&Object.assign(r,{down:i[a],since:0}),r.since+=e,r.since>(r.down?df:2)&&(r.angle=pf(n[a],t))}),this.dark+=e,this.light.forEach((t,n)=>{let i=1,a=0,o=0,s=0;for(let e=0;e<this.supplies.length;e++){let t=this.supplies[e],c=Math.abs(md(n)-t.angle);i*=1-this.outage(t,c)*(1-ff((c-gd)/44));let l=1/(1+(c/af)**4),u=r[e];a+=u.x*l,o+=Math.min(1,Math.max(0,u.z,(u.x-.75)*4))*l,s+=l}let c=this.supplyOf(n),l=_d+(nf+rf*a/s-_d)*i*c;t.x+=(l-t.x)*(1-Math.exp(-e*18));let u=this.dark-sf-n*cf,d=u>0&&u<lf?1-u/lf:0,f=Math.max(o/s,d)*i;t.y+=(f-t.y)*(1-Math.exp(-e*(d?18:2.5)))})}supplyOf(e){if(this.dark<of)return 1.8;let t=this.dark-sf-e*cf;return t<0||t>uf[0]&&t<uf[1]?0:1}outage({down:e,since:t},n){let r=t-n*ef,i=r>0?e:!e;return!this.calm&&r>0&&r<tf&&Math.sin(r*29)<-.2&&(i=!i),+i}};function hf(e,t){return e/t<.85?`tall`:t<480?`side`:`wide`}function gf({at:[e,t,n]},r){return r===`tall`?new H(t*2.35,3.6-e*1.95,n*.8):r===`side`?new H(e*2.5,3.35-t*2.5,n*.5):new H(e*2.7,3.35-t*1.95,n*1.7)}var _f=Math.PI*2,ep=(e,t)=>Math.floor(e()*t)/(t-1)-.5,tp=e=>e()-.5,np={service(e){let t=()=>tp(e)*.92,n=()=>e()<.5?-.46:.46,r=e()<.16?[n(),n(),t()]:[n(),t(),t()],i=Math.floor(e()*3);return[r[i],r[(i+1)%3],r[(i+2)%3]]},store(e){let t=e()*_f;if(e()<.62){let n=e()<.6?.5:Math.sqrt(e())*.5;return[Math.cos(t)*n,ep(e,4)*.92,Math.sin(t)*n]}return[Math.cos(t)*.5,tp(e)*.92,Math.sin(t)*.5]},queue(e){let t=e()*_f;return[(e()<.7?ep(e,7):tp(e))*1.5,Math.cos(t)*.27,Math.sin(t)*.27]},client(e){let t=tp(e)*.04;return e()<.42?e()<.5?[e()<.5?-.4:.4,tp(e)*1.05,t]:[tp(e)*.8,e()<.5?-.525:.525,t]:[tp(e)*.64,e()<.75?ep(e,7)*.8:tp(e)*1.05,t]},device(e){let t=Math.floor(e()*3)-1,n=e()<.5?ep(e,6):tp(e);return[t*.36+tp(e)*.26,n,e()<.5?.14:-.14]},external(e){let t=e()*_f,n=Math.cos(t)*.48,r=Math.sin(t)*.48;return[[n,r,0],[0,n,r],[n,0,r]][Math.floor(e()*3)]}},rp=.5,ip=Math.cos(rp),ap=Math.sin(rp),op={service:.92,store:.92,queue:.54,client:1.05,device:1,external:0},sp={wide:1.22,tall:.9,side:.95},cp=e=>sp[e];function lp(e,t,n,r){let i=e.nodes.map(e=>gf(e,t)),a=cp(t),o=e.nodes.map(e=>np[e.kind]);for(let e=0;e<r.length/3;e++){let t=e%o.length,[s,c,l]=o[t](n),u=i[t];r[e*3]=u.x+(s*ip+l*ap)*a,r[e*3+1]=u.y+c*a,r[e*3+2]=u.z+(l*ip-s*ap)*a}}var[up,dp]=[Math.cos(rp).toFixed(4),Math.sin(rp).toFixed(4)],fp=`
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
`,pp=`
uniform vec3 uMid[8], uBulk[8];
uniform int uStand;
vec3 facing(vec3 v) { return vec3(v.x * ${up} - v.z * ${dp}, v.y, v.x * ${dp} + v.z * ${up}); }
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
`,mp=`
${fp}
vec3 fog(vec3 c, vec3 p, vec3 eye) {
float far = max(length(p - eye) - 9., 0.);
float air = 1. - exp(-far * mix(.075, .035, smoothstep(0., 9., p.y)));
return mix(c, uCool * .022, air);
}
${pp}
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
float band(float d) {
float a = smoothstep(uWave - 1.6, uWave, d) * step(d, uWave) * step(uWave, 50.);
float b = smoothstep(uPulse - 1.1, uPulse, d) * step(d, uPulse) * smoothstep(34., 4., uPulse);
return a * 1.2 + b * .35;
}
`,hp=`
float moonAt(vec3 p) {
vec2 q = p.xz - OCULUS.xz + MOONWARD.xz / MOONWARD.y * (OCULUS.y - p.y);
float edge = smoothstep(OCULUS_R, OCULUS_R - .5, length(q));
vec2 g = abs(vec2(mod(q.x, 2.2), mod(q.y + 1.5, 3.)) - vec2(1.1, 1.5));
return edge * smoothstep(.16, .42, g.x) * smoothstep(.16, .42, g.y);
}
`,gp=`
${fp}
${pp}
${hp}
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
`,_p=`
attribute vec2 aLight;
varying vec3 vP, vN;
varying vec2 vL;
void main() {
vP = position;
vN = normal;
vL = aLight;
gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
}
`,em=`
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
`,tm=`
uniform float uRise[8];
float sunk(int k, float homeY, float tall) {
return (homeY + tall * .5 + .1) * (1. - smoothstep(.22, 1., uRise[k]));
}
`,nm=`
vec3 working(float busy) {
return mix(vec3(.62, .76, 1.), vec3(1., .74, .44), smoothstep(.6, .98, busy));
}
`,rm=`
varying vec4 vC;
void main() {
float a = smoothstep(.5, .12, length(gl_PointCoord - .5));
gl_FragColor = vec4(vC.rgb, 1.) * vC.a * a;
}
`,im=`
varying vec4 vC;
void main() {
vec2 q = gl_PointCoord - .5;
float r = length(q);
if (r > .5) discard;
gl_FragColor = vec4(vC.rgb * (1.1 - r * .9 - q.y * .35), smoothstep(.5, .38, r));
}
`,$=(e,t)=>Array.from({length:e},(e,n)=>t(n));function am(){return{uT:{value:0},uLines:{value:0},uWave:{value:0},uPulse:{value:99},uCool:{value:new H},uBeam:{value:new H},uWarm:{value:new H},uHolo:{value:0},uGlow:{value:new H(.75,.88,1)},uLightScale:{value:new H(1,1,1)},uBeamSteps:{value:10},uStir:{value:0},uRain:{value:0},uFlash:{value:0},uStrike:{value:new I},uBlaze:{value:new I},uBlazeTint:{value:new H(1,.58,.24)},uTorch:{value:new I(0,0,-1,0)},uTorchAt:{value:new H},uMid:{value:$(8,()=>new H)},uStand:{value:0},uBulk:{value:$(8,()=>new H)},uN:{value:$(8,()=>new I)},uC:{value:$(8,()=>new H)},uRise:{value:$(8,()=>1)},uAside:{value:$(8,()=>new I)},uCopy:{value:$(8,()=>new I)},uCable:{value:$(8,()=>0)},uBefore:{value:$(8,()=>new H)},uAfter:{value:$(8,()=>new H)},uBreak:{value:$(8,()=>new H)},uTall:{value:$(8,()=>0)},uLit:{value:$(8,()=>1)},uOpen:{value:$(8,()=>0)},uMains:{value:14},uLamps:{value:$(14,()=>new B(1,0))},uAway:{value:0},uShown:{value:0},uMotion:{value:new B},uEmber:{value:new B(-1,-1)},uKnob:{value:new B},uSwap:{value:0},uParts:{value:fd()},uTower:{value:0},uCount:{value:1},uMix:{value:1},uForm:{value:0},uPx:{value:1}}}var om={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendEquation:100},sm=[.16,.52,.32],cm=`
${fp}
${hp}
${_u}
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
`;function lm(e){let t=pd(11),n=new Float32Array(e*3),r=new Float32Array(e*2);for(let i=0;i<e;i++){let a=(i+.5)/e,o=a<sm[0]?0:a<sm[0]+sm[1]?1:2,s=t()*Math.PI*2,c=o===1?Math.sqrt(t())*5.5:.35+t()*.95,l=o===0?[(t()-.5)*20,t()*10,11-t()*22]:[Math.cos(s)*c,o===1?t()*10.5:(t()-.5)*1.7,Math.sin(s)*c];n.set(l,i*3),r.set([o,t()],i*2)}return{position:n,kind:r}}function um(e,t,n){let{position:r,kind:i}=lm(n),a=new R;a.setAttribute(`position`,new V(r,3)),a.setAttribute(`aKind`,new V(i,2));let o=new j({...om,uniforms:{...e,tAir:{value:t.texture}},vertexShader:cm,fragmentShader:rm}),s=new w(a,o);return s.frustumCulled=!1,s}var dm=.28,fm=13,pm=40;function mm(e,t,n){let r=Math.max(e.tall*1.55,e.wide*1.25/n)/(2*Math.tan(pm*Math.PI/360))+e.wide/2,i=rp+fm*Math.PI/180,[a,o]=[e.x+Math.sin(i)*r,e.z+Math.cos(i)*r],s=e.y+e.tall*.22,c=o/(o-e.z);return{turn:Math.atan2(a,o)*180/Math.PI,height:s,back:Math.hypot(a,o),look:s+(e.y-s)*c,fov:pm,shift:t===`side`?.08:0,lift:.08,pan:a+(e.x-a)*c}}var hm=`
const vec2 OWN = vec2(${Math.cos(rp).toFixed(5)}, ${Math.sin(rp).toFixed(5)});
vec3 own(vec3 p) { return vec3(p.x * OWN.x - p.z * OWN.y, p.y, p.x * OWN.y + p.z * OWN.x); }
`,gm=.1,_m=.05,eh=.3,th=1.1,nh=e=>1+gm*Math.max(e-1,0);function rh(e,t,n){let r=t-e,i=n/th*Math.max(1,Math.abs(r));return Math.abs(r)<=i?t:e+Math.sign(r)*i}function ih(e,t){let n=Math.floor(t),r=t-n,i=r*r*(3-2*r),a=n+i,o=nh(a)/a,s=e<n?1:i,c=e<n?0:eh*Math.sin(Math.PI*r),l=_m*Math.min(a-1,1);return[-.5+o*(e+s/2)+c,Math.max(o*s-l,0)]}function ah(e,t){let n=0;for(let r=2;r<=t;r++)e*(61+37*r)%1<1/r&&(n=r-1);return n}var oh=`
vec2 storey(float i, float w) {
float whole = floor(w), t = w - whole;
float grown = t * t * (3. - 2. * t);
float all = whole + grown;
float tall = 1. + ${gm} * (all - 1.);
float each = tall / all;
float own = i < whole ? 1. : grown;
float lift = i < whole ? 0. : ${eh} * sin(3.14159 * t);
float gap = ${_m} * min(all - 1., 1.);
return vec2(-.5 + each * (i + own * .5) + lift, max(each * own - gap, 0.));
}
float instanceOf(float seed, float n) {
float mine = 0.;
for (float m = 2.; m <= n; m++) if (fract(seed * (61. + 37. * m)) < 1. / m) mine = m - 1.;
return mine;
}
`,sh={service:0,store:1,queue:2},ch=9;function lh(e,t,n,r=0){return{geometry:new et(e,t,n),patch:(r,i)=>Math.abs(i.x)>.5?[r.z,r.y,n/2,t/2]:Math.abs(i.y)>.5?[r.x,r.z,e/2,n/2]:[r.x,r.y,e/2,t/2],level:e=>e.y/t+.5,offset:r,half:[e/2,t/2,n/2]}}function uh(e,t,n=!1){return{geometry:new L(e,e,t,48),patch:(n,r)=>Math.abs(r.y)>.5?[Math.hypot(n.x,n.z),0,e,ch]:[0,n.y,ch,t/2],level:r=>(n?-r.x/(2*e):r.y/t)+.5,half:n?[t/2,e,e]:[e,t/2,e]}}var dh={service:()=>[lh(.9,.9,.9)],store:()=>[uh(.485,.9)],queue:()=>[uh(.255,1.5,!0)],client:()=>[lh(.79,1.04,.03)],device:()=>[-.36,0,.36].map(e=>lh(.25,.98,.26,e)),external:()=>[]},fh=`
${fp}
${tm}
${oh}
attribute float aOwner, aLevel, aInstance;
attribute vec4 aPatch, aBody;
uniform vec3 uC[8];
uniform vec4 uAside[8], uCopy[8];
uniform float uMix, uForm, uAway, uLit[8], uTall[8], uCable[8], uOpen[8];
varying vec3 vP, vN, vAt, vEye;
varying vec4 vPatch, vState, vBody;
varying float vLevel, vShow, vOpen, vId, vKept;
${hm}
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
`,ph=`
${fp}
${nm}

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
`,mh=class{meshes;constructor(e){this.meshes=[1,0].map((t,n)=>{let r=new O(new R,new j({uniforms:e,vertexShader:fh,fragmentShader:ph,transparent:!0,depthWrite:!1,side:t,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:201}));return r.frustumCulled=!1,r.renderOrder=1+n/2,r})}show(e){for(let t of this.meshes)t.geometry=e}};function hh(e,t){let n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=new H,u=new H,d=new H(0,1,0),f=new H(0,0,1),p=e.nodes.map((e,n)=>({node:e,k:n,z:gf(e,t).z})).sort((e,t)=>e.z-t.z);for(let{node:e,k:m}of p)for(let p of dh[e.kind]()){let h=p.geometry.toNonIndexed(),g=h.getAttribute(`position`),_=h.getAttribute(`normal`);for(let h=0;h<g.count*e.max;h++){let v=h%g.count;s.push(Math.floor(h/g.count)),l.fromBufferAttribute(g,v),u.fromBufferAttribute(_,v),i.push(...p.patch(l,u)),a.push(p.level(l)),o.push(m),l.x+=p.offset??0,e.kind===`queue`&&(l.applyAxisAngle(f,-Math.PI/2),u.applyAxisAngle(f,-Math.PI/2)),l.applyAxisAngle(d,rp).multiplyScalar(cp(t)),u.applyAxisAngle(d,rp),c.push(...p.half.map(e=>e*cp(t)),sh[e.kind]??-1),n.push(l.x,l.y,l.z),r.push(u.x,u.y,u.z)}p.geometry.dispose(),h.dispose()}let m=new R,h=(e,t,n)=>m.setAttribute(e,new en(t,n));return h(`position`,n,3),h(`normal`,r,3),h(`aPatch`,i,4),h(`aBody`,c,4),h(`aLevel`,a,1),h(`aOwner`,o,1),h(`aInstance`,s,1),m}var gh=1.6,_h=.8,eg=.55,tg=[1.1,.85,1.35,.6],ng=[0,.25,-.25,.5],rg=.62,ig=.6,ag=1.5,og=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function sg({down:e,standby:t}){if(t===0)return{beside:0,lying:0};if(t<0)return{beside:og(1-(9-e)/_h),lying:1};let n=og(t/gh),r=1-Math.exp(-3*(9-t));return{beside:Math.min(n,og(1-e/hn)),lying:Math.min(n,r)}}var cg=e=>ig*(1-Math.exp(-Math.max(0,e-U)/ag));function lg(e,t,n){let r=cp(n)*op.store,i=gf(e.nodes.find(e=>e.id===t),n),a=e.nodes.filter(e=>e.id!==t).map(e=>gf(e,n)),o=Math.max(Math.abs(i.x),...a.map(e=>Math.abs(e.x))),s=Math.max(i.y,...a.map(e=>e.y)),c=(e,t)=>{let n=0;for(let o of a){let a=2*rg*r-Math.abs(i.x+e-o.x),s=1.6*r-Math.abs(i.y+t-o.y);n+=Math.max(0,a)*Math.max(0,s)}return n+Math.max(0,Math.abs(i.x+e)-o)+Math.max(0,i.y+t-s)*.3},l={x:0,y:0,cost:1/0};for(let e of tg)for(let t of ng)for(let n of[1,-1]){let[i,a]=[n*e*r,t*r],o=c(i,a);o<l.cost-.01&&(l={x:i,y:a,cost:o})}return{x:l.x,y:l.y}}var ug=`
${fp}
${_u}
${nm}
${tm}
${oh}
attribute vec3 aFrom, aRest0, aRest1;
attribute vec4 aFacing0, aFacing1;
attribute vec4 aSeed;
uniform vec3 uC[8], uBefore[8], uAfter[8], uBreak[8];
uniform vec4 uAside[8], uCopy[8];
uniform float uTall[8], uLit[8], uCable[8], uOpen[8];
uniform float uMix, uPx, uForm, uSize, uAway, uCount, uShown, uTower;
uniform float uSwap, uParts[8];
uniform vec2 uMotion, uEmber, uKnob;
varying vec4 vC;
${dd}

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
int k = gl_VertexID % int(uCount);
vec4 s = uN[k], aside = uAside[k];
vec3 c = uC[k], first = c - vec3(aside.xy, ${eg.toFixed(2)} * aside.w);
vec3 rd = aSeed.xyz - .5;
vec3 l = position - first;
bool wreck = aside.z > 0. && fract(aSeed.z * 31.) < .3;
bool lost = !wreck && aside.z > 0. && uCopy[k].w > .02 && l.y / uTall[k] + .5 + (aSeed.x - .5) * .22 > 1. - uCopy[k].w;
wreck = wreck || lost;
if (wreck) {
c = first;
s.y = aside.z;
}
float delay = clamp((aFrom.x + 5.) / 10., 0., 1.) * .45 + aSeed.x * .2;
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
vec3 axis = vec3(${Math.cos(rp).toFixed(4)}, 0., ${(-Math.sin(rp)).toFixed(4)});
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
vec3 p = mix(aFrom, c + l, e) + rd * mid * vec3(1.4, 2.2, 3.);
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
float swap = clamp(uSwap * 1.6 - aSeed.x * .25 - clamp((aRest0.x + 2.5) / 5., 0., 1.) * .35, 0., 1.);
swap = swap * swap * (3. - 2. * swap);
vec3 body = vec3(0.);
if (swap < 1.) {
body = posed(aRest0, aFacing0, uMotion.x, uKnob.x, aSeed.x, skinward, part, faint);
ember = 1. - step(.5, abs(part - uEmber.x));
}
if (swap > 0.) {
vec3 facing;
float other, left;
body = mix(body, posed(aRest1, aFacing1, uMotion.y, uKnob.y, aSeed.x, facing, other, left), swap);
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
float tall = uTall[k], height = tall > 0. ? (position.y - first.y) / tall + .5 : 0.;
float depth = tall > 0. ? clamp(s.x - height, 0., 1.) : 0.;
float idle = tall > 0. ? smoothstep(-.02, .03, height - s.x) * (1. - s.y) * e * f : .4;
idle *= 1. - cable;
depth *= 1. - cable;
float down = clamp(s.y * 1.5 - aSeed.x * .5, 0., 1.);
down *= down;
vec3 ground = vec3(c.x + rd.x * 2.4 * (.4 + aSeed.w), .02 + aSeed.y * .05, c.z + rd.z * 2.4 * (.4 + aSeed.w));
float wet = 0., shed = 1.;
if (wreck || uRise[k] >= 1.) {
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
vec3 beside = vec3(uCopy[k].xy, ${eg.toFixed(2)}), at;
float from = (aSeed.x - .5) * 2.;
if (abs(from) > (1. - uCopy[k].w) * .94) {
late = 1. - s.y;
ghost *= late;
float t = fract(aSeed.y + uT * .32);
at = first + beside * t + vec3(0., tall * (.52 + .42 * sin(t * 3.1416)), 0.) + rd * .05;
} else {
float a = from * 3.1416 + ${(Math.PI+rp).toFixed(4)};
at = first + beside + vec3(sin(a) * tall * .52, (floor(aSeed.y * 3.) - 1.) * tall * .46, cos(a) * tall * .52);
}
p = mix(p, at, ghost);
down *= 1. - ghost;
}
}
float w = uT * .8;
float fine = wire * shown;
p += vec3(sin(w + position.y * 4. + aSeed.x * 6.), sin(w * 1.3 + position.z * 4. + aSeed.y * 6.), sin(w * .7 + position.x * 4. + aSeed.z * 6.)) * .010 * (1. - fine);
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
if (lost) col = mix(col, vec3(.70, .86, 1.) * (.5 + 1.6 * aSeed.w), smoothstep(.2, .8, s.y));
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
`,dg=`
${_u}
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
`,fg=(e,t,n)=>Float32Array.from({length:t*n},e);function pg(e,t,n,r=!1){let i=new R;for(let[t,n]of Object.entries(e))i.setAttribute(t,n);let a=new j({...r?{alphaToCoverage:!0}:om,uniforms:n,vertexShader:t,fragmentShader:r?im:rm}),o=new w(i,a);return o.frustumCulled=!1,o}var mg=class{uniforms;group=new o;dust;flow=$(10,()=>new H(0,0,1));shells;random=pd(7);seeds;bodies=new Map;from;to;places;knobs=[];starts=$(10,()=>new H);ends=$(10,()=>new H);def;homes=[];berths=[];constructor(e,t,n,r){this.uniforms=e;let{random:i}=this,a=n.particles;this.seeds=Uint16Array.from({length:a*4},()=>i()*65535),this.from=new V(new Float32Array(a*3),3),this.to=new V(new Float32Array(a*3),3);let o={...e,tAir:{value:t.texture}};this.places=[0,1].map(()=>({rest:new V(new Float32Array(a*3),3),facing:new V(new Int8Array(a*4),4)}));let[s,c]=this.places,l=pg({aRest0:s.rest,aFacing0:s.facing,aRest1:c.rest,aFacing1:c.facing,position:this.to,aFrom:this.from,aSeed:new V(this.seeds,4,!0)},ug,{...o,uSize:{value:r}},!0),u=pg({position:new V(fg(i,n.packets,3),3),aLink:new V(Float32Array.from({length:n.packets},(e,t)=>t%10),1)},dg,{...o,uA:{value:this.starts},uB:{value:this.ends},uF:{value:this.flow}});this.dust=um(e,t,n.dust),this.shells=new mh(e),u.renderOrder=this.dust.renderOrder=2,this.group.add(l,...this.shells.meshes,u,this.dust)}place(e,{info:t,rest:n,facing:r}){let i=this.places[e];i.rest.array=n,i.facing.array=r,i.rest.needsUpdate=i.facing.needsUpdate=!0,this.knobs[e]=t.knob,this.uniforms.uKnob.value.setComponent(e,_n(t.knob)),this.uniforms.uMotion.value.setComponent(e,nd.indexOf(t.motion)),this.uniforms.uEmber.value.setComponent(e,t.warm?t.parts.indexOf(t.warm):-1)}turn(e,t){let{value:n}=this.uniforms.uKnob;n.set(fn(n.x,this.knobs[0],t,e),fn(n.y,this.knobs[1],t,e))}leave(e,t){e.set(t);let n=this.def.nodes.length,{uN:r,uC:i,uTall:a}=this.uniforms,o=r.value.map(({w:e},t)=>{let n=Math.round(e);return{whole:n,layers:Array.from({length:n},(e,t)=>ih(t,n)),y:i.value[t].y,tall:a.value[t]}});for(let r=0;r<t.length/3;r++){let{whole:i,layers:a,y:s,tall:c}=o[r%n];if(i<2)continue;let[l,u]=a[ah(this.seeds[r*4+1]/65535,i)];e[r*3+1]=s+l*c+(t[r*3+1]-s)*u}}prepare(e,t){let n=this.bodies.get(e.slug);if(n?.layout===t)return n;n?.glass.dispose();let r=this.seeds.length/4,i=new Float32Array(r*3);lp(e,t,this.random,i);let a={layout:t,to:i,glass:hh(e,t)};return this.bodies.set(e.slug,a),a}stand(e){let t=this.uniforms.uAside.value[e],[n,r]=[this.homes[e],this.berths[e]],[i,a]=[r.x*t.w,r.y*t.w];if(i===t.x&&a===t.y)return;t.x=i,t.y=a;let o=this.uniforms.uC.value[e];o.set(n.x+i,n.y+a,n.z+eg*t.w);let{id:s}=this.def.nodes[e];this.def.links.forEach(({from:e,to:t},n)=>{e===s&&this.starts[n].copy(o),t===s&&this.ends[n].copy(o)})}show(e,t,n){if(e.nodes.length>8||e.links.length>10)throw Error(`${e.slug} is too big for the hall`);let{to:r,glass:i}=this.prepare(e,t),a=this.from.array;n?this.leave(a,this.to.array):a.set(r),this.to.array=r,this.from.needsUpdate=this.to.needsUpdate=!0,this.shells.show(i);let o=new Map(e.nodes.map(e=>[e.id,gf(e,t)]));this.def=e,this.homes=[...o.values()],this.berths=e.nodes.map(n=>lg(e,n.id,t)),this.uniforms.uCount.value=e.nodes.length,e.nodes.forEach((n,r)=>{this.uniforms.uC.value[r].copy(o.get(n.id)),this.uniforms.uN.value[r].set(0,0,0,n.min),this.uniforms.uRise.value[r]=1,this.uniforms.uAside.value[r].set(0,0,0,0),this.uniforms.uCopy.value[r].set(this.berths[r].x,this.berths[r].y,0,0),this.uniforms.uTall.value[r]=op[n.kind]*cp(t),this.uniforms.uCable.value[r]=0,this.uniforms.uBreak.value[r].set(0,0,0),n.kind===`queue`&&(this.uniforms.uBefore.value[r].copy(o.get(e.links.find(e=>e.to===n.id).from)),this.uniforms.uAfter.value[r].copy(o.get(e.links.find(e=>e.from===n.id).to)))});for(let t=0;t<10;t++){let n=e.links[t];this.starts[t].copy(n?o.get(n.from):this.ends[t].set(0,0,0)),n&&this.ends[t].copy(o.get(n.to)),this.flow[t].set(0,+!!n?.async,this.flow[t].z)}}},hg=()=>({at:new H,tint:new H(1,.58,.24),power:0}),gg={service:[.47,.46,.47],store:[.48,.46,.48],queue:[.76,.28,.28],client:[.42,.54,.11],device:[.5,.5,.2],external:[0,0,0]},_g=.95,e_={wide:1,side:.85,tall:.62},t_=.045,n_=.07,r_=.05,[i_,a_]=[Math.cos(rp),Math.sin(rp)],o_=class{uniforms;still;power=0;at=new H;constructor(e,t){this.uniforms=e,this.still=t}step(e,t,n,r){let{uBlaze:i,uBlazeTint:a,uT:o}=this.uniforms,s=t.reduce((e,t)=>t.power>e.power?t:e),c=t=>1-Math.exp(-e*t);if(s.power>0){let e=this.power<.03?1:c(5);this.at.lerp(s.at,e),a.value.lerp(s.tint,e)}this.power+=(s.power*e_[r]-this.power)*c(4),this.power<.004&&s.power===0&&(this.power=0);let{x:l,y:u,z:d}=this.at,f=this.still?0:o.value,p=(e,t)=>t_*Math.sin(f*e)*Math.sin(f*t+e),m=1+n_*Math.sin(f*9.1)*Math.sin(f*5.3);i.value.set(l+p(6.7,10.9),u+p(8.3,4.1),d-_g+p(5.9,9.7),0),i.value.w=this.power*m,(this.power>0||this.uniforms.uTorch.value.w>0)&&this.arrange(n,r)}arrange({def:e,nodes:t},n){let{uBulk:r,uMid:i,uStand:a,uC:o,uN:s,uRise:c,uCable:l}=this.uniforms,u=cp(n),d=0;e.nodes.forEach((e,n)=>{let{y:a,w:f}=s.value[n],p=t[e.id].down>0?1-a:c.value[n],m=u*p*(1-l.value[n]),h=nh(f),[g,_,v]=gg[e.kind];if(_*m*h<r_)return;r.value[d].set(1/(g*m),1/(_*m*h),1/(v*m));let{x:y,y:b,z:x}=o.value[n],S=b+_*u*(h-1);i.value[d++].set(y*i_-x*a_,S,y*a_+x*i_)}),a.value=d}},s_=12,c_=`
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
`,l_=`
varying vec4 vC;
varying float vAcross;
void main() {
float a = 1. - vAcross * vAcross;
gl_FragColor = vC * a * a;
}
`;function u_(e,t,n,r){let i=new he,a=[],o=[];for(let e=0;e<=s_;e++){a.push(e/s_,-1,0,e/s_,1,0);let t=e*2;e<s_&&o.push(t,t+1,t+2,t+1,t+3,t+2)}i.setAttribute(`position`,new en(a,3)),i.setIndex(o),i.setAttribute(`aOwn`,t),i.instanceCount=e;let s=new O(i,new j({...om,uniforms:r,vertexShader:n,fragmentShader:l_,side:2}));return s.frustumCulled=!1,s.renderOrder=2,s.visible=!1,s}var d_=`
${c_}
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
`,f_=class{mesh;much={value:0};gate=new H;constructor(e,t){let n=pd(67),r=Float32Array.from({length:t*2},(e,t)=>t%2?n():t/2);this.mesh=u_(t,new x(r,2),d_,{uPx:e.uPx,uT:e.uT,uMuch:this.much,uGate:{value:this.gate}})}step(e,t){let{much:n}=this;return t&&this.gate.copy(t),n.value+=(Number(!!t)-n.value)*(1-Math.exp(-e*(t?.7:3))),!t&&n.value<.01&&(n.value=0),this.mesh.visible=n.value>0,n.value}},p_=5.25,m_=p_*2,h_=192,g_=m_/h_,__=1/60,e1=3,t1=(1.9*__/g_)**2,n1=.24,r1=5,i1=.016,a1=.07,o1=130,s1=.9,c1=Math.PI*p_**2/s1**2,l1=[5,9],u1=`
varying vec2 vU;
void main() {
vU = uv;
gl_Position = vec4(position.xy, 0., 1.);
}
`,d1=`
varying vec2 vU;
uniform sampler2D tWater;
uniform vec4 uHand;
uniform vec3 uDrop;
uniform float uPush;
uniform vec3 uShower;
const float SIZE = ${m_.toFixed(3)}, E = 1. / ${h_}.;
float at(vec2 p, vec2 way, float here) {
return length(p + way * SIZE) > ${p_.toFixed(3)} ? here : texture2D(tWater, vU + way).r;
}
float dent(float d, float r) { d = d * d / (r * r); return (1. - d) * exp(-d); }
float luck(vec2 p) { return fract(sin(dot(p + uShower.yz, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
vec2 p = (vU - .5) * SIZE, s = texture2D(tWater, vU).rg;
float around = at(p, vec2(E, 0.), s.r) + at(p, vec2(-E, 0.), s.r) + at(p, vec2(0., E), s.r) + at(p, vec2(0., -E), s.r);
float v = (s.g + (around - 4. * s.r) * ${t1.toFixed(5)}) * .991;
float h = (s.r + v) * .9985;
vec2 a = p - uHand.xy, b = uHand.zw - uHand.xy;
float along = clamp(dot(a, b) / max(dot(b, b), 1e-6), 0., 1.);
h -= uPush * dent(length(a - b * along), ${.17.toFixed(3)});
h -= uDrop.z * dent(length(p - uDrop.xy), ${n1.toFixed(3)});
vec2 field = floor(p / ${s1.toFixed(2)});
if (luck(field) < uShower.x) {
vec2 hit = (field + .25 + .5 * vec2(luck(field + 31.), luck(field + 57.))) * ${s1.toFixed(2)};
h -= ${.011.toFixed(4)} * dent(length(p - hit), .09);
}
gl_FragColor = vec4(h, v, 0., 1.);
}
`,f1=`
uniform sampler2D tWater;
vec2 slopeAt(vec2 p) {
const vec2 e = vec2(1. / ${h_}., 0.);
vec2 u = p / ${m_.toFixed(3)} + .5;
vec2 rise = vec2(
texture2D(tWater, u + e.xy).r - texture2D(tWater, u - e.xy).r,
texture2D(tWater, u + e.yx).r - texture2D(tWater, u - e.yx).r
) / ${(2*g_).toFixed(5)};
return rise * smoothstep(${p_.toFixed(3)}, ${5.13.toFixed(3)}, length(p));
}
`;function p1(e,t){let n=Math.min(1,(p_-n1*2)/Math.max(Math.hypot(e,t),1e-6));return[e*n,t*n]}var m1=class{random;surface;unrest=0;rain=0;targets=[0,1].map(()=>new at(h_,h_,{type:a,format:C,depthBuffer:!1}));quad;camera=new m(-1,1,1,-1,0,1);uniforms={tWater:{value:null},uHand:{value:new I},uDrop:{value:new H},uPush:{value:0},uShower:{value:new H}};drops=[];hand;last;owed=0;nextDrip=0;constructor(e){this.random=e,this.surface={value:this.targets[0].texture},this.quad=new O(new M(2,2),new j({uniforms:this.uniforms,vertexShader:u1,fragmentShader:d1,depthTest:!1,depthWrite:!1})),this.quad.frustumCulled=!1}compile(e){return e.setRenderTarget(this.targets[1]),e.compileAsync(this.quad,this.camera)}drop(e,t,n,r){let[i,a]=p1(e,t);this.drops.push({x:i,z:a,at:n,strength:r})}touch(e,t){this.hand=e===void 0||t===void 0||Math.hypot(e,t)>5.25?void 0:{x:e,z:t}}step(e,t,n){if(this.owed=Math.min(this.owed+n/__,e1),this.unrest=Math.max(this.unrest*Math.exp(-n*.9),this.rain*.6),t>this.nextDrip){let[e,n]=l1;if(this.nextDrip){let e=this.random()*Math.PI*2,n=Math.sqrt(this.random())*4.25;this.drop(Math.cos(e)*n,Math.sin(e)*n,t,.35)}this.nextDrip=t+e+this.random()*(n-e)}for(;this.owed>=1;this.owed--)this.advance(e,t,n)}advance(e,t,n){let{uniforms:r,hand:i,targets:a}=this,o=this.last??i;if(r.uPush.value=0,i&&o){let e=Math.min(1,Math.hypot(i.x-o.x,i.z-o.z)/n/r1);r.uHand.value.set(o.x,o.z,i.x,i.z),r.uPush.value=i1*e,this.unrest+=(1-this.unrest)*e*.05}this.last=i;let s=this.drops.findIndex(e=>e.at<=t),[c]=s<0?[]:this.drops.splice(s,1);r.uDrop.value.set(c?.x??0,c?.z??0,a1*(c?.strength??0)),c&&(this.unrest+=(1-this.unrest)*Math.min(1,c.strength*.4));let l=this.rain*o1*__/c1;r.uShower.value.set(l,this.random()*50,this.random()*50),r.tWater.value=a[0].texture,e.setRenderTarget(a[1]),e.render(this.quad,this.camera),a.reverse(),this.surface.value=a[0].texture}},h1=`
${mp}
${em}
${f1}
uniform sampler2D tReflection;
uniform vec2 uRes;
void main() {
float d = length(vP - CENTRE);
if (d > uWave) discard;
vec3 up = vec3(0., 1., 0.), v = normalize(cameraPosition - vP);
vec2 p = vP.xz;
float r = length(p), water = step(r, ${(p_+.05).toFixed(2)});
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
`,g1=new d().makeScale(1,-1,1),_1=class{uniforms;mesh;water=new m1(pd(5));target=new at(4,4,{type:a,generateMipmaps:!0,minFilter:f});mirror=new A;resolution=new B(1,1);scale=1;constructor(e,t){this.uniforms=e,this.mirror.matrixAutoUpdate=!1,this.mirror.matrixWorldAutoUpdate=!1,this.mesh=new O(t.parts.floor,new j({uniforms:{...e,...t.textures,tReflection:{value:this.target.texture},uRes:{value:this.resolution},tWater:this.water.surface},side:2,vertexShader:_p,fragmentShader:h1}))}resize(e,t,n){this.scale=n,this.resolution.set(e,t),this.target.setSize(Math.max(2,Math.floor(e*n)),Math.max(2,Math.floor(t*n)))}reflect(e,t,n,r){let{mirror:i,uniforms:a}=this;i.matrixWorld.multiplyMatrices(g1,n.matrixWorld),i.matrixWorldInverse.multiplyMatrices(n.matrixWorldInverse,g1),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrixInverse.copy(n.projectionMatrixInverse);let o=a.uPx.value;a.uPx.value=o*this.scale;for(let e of[this.mesh,...r])e.visible=!1;e.setRenderTarget(this.target),e.render(t,i);for(let e of[this.mesh,...r])e.visible=!0;a.uPx.value=o}},e0={wide:[.52,.37],tall:[.7,.27],side:[.64,.3]},t0=1.6,n0=5.2,r0=.17,i0=.45,a0=e=>1-Math.exp(-e/t0),o0=`
uniform vec3 uFrom[3], uTo[3];
uniform vec3 uGate[3];
uniform vec2 uPlace;
uniform float uT, uPx;
vec3 arc(vec3 a, vec3 b, float t) { return mix(a, b, t) + vec3(0., .22, .5) * sin(t * 3.1416); }
`,s0=`
attribute float aDoor;
${o0}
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
`,c0=`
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
`,l0=`
${c_}
${o0}
attribute vec2 aOwn;
const float COMES = .32, LIFE = 2.9;
vec3 start, speed, a, b;
vec3 way(float t) {
if (t < COMES) return arc(a, b, uPlace.x * max(t, 0.) / COMES);
t -= COMES;
vec3 p = start + speed * t - vec3(0., ${(n0/2).toFixed(2)} * t * t, 0.);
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
float lands = (speed.y + sqrt(speed.y * speed.y + ${(n0*2).toFixed(1)} * (start.y - .03))) / ${n0.toFixed(1)};
float on = band(p, ahead, .016 * (1. - .7 * tail), uPx, away);
on *= step(h(i + 9.7), uGate[k].z) * uGate[k].x * smoothstep(0., .1, at) * smoothstep(lands + .12, lands - .02, falls);
float young = exp(-falls * 1.5), head = pow(1. - tail, 1.8);
vec3 tint = t < COMES ? vec3(.6, .82, 1.) : mix(vec3(1., .2, .05), vec3(1., .8, .5), young);
vC = vec4(tint, 1.) * on * head * (t < COMES ? .9 : 1.7 + 2.8 * young);
}
`,u0=class{uniforms;still;iris;sparks;from=$(3,()=>new H);to=$(3,()=>new H);state=$(3,()=>new H(0,1,0));place=new B;random=pd(29);sincePatter=0;fire=hg();constructor(e,t,n){this.uniforms=e,this.still=n;let r={uFrom:{value:this.from},uTo:{value:this.to},uGate:{value:this.state},uPlace:{value:this.place},uT:e.uT,uPx:e.uPx},i=pd(53),a=Float32Array.from({length:t*2},(e,t)=>t%2?i():t/2);this.sparks=u_(t,new x(a,2),l0,r);let o=new he;o.setAttribute(`position`,new en([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),o.setIndex([0,1,2,1,3,2]);let s=Float32Array.from({length:3},(e,t)=>t);o.setAttribute(`aDoor`,new x(s,1)),o.instanceCount=3,this.iris=new O(o,new j({...om,uniforms:r,vertexShader:s0,fragmentShader:c0,side:2})),this.iris.frustumCulled=!1,this.iris.renderOrder=2,this.iris.visible=!1}clear(){for(let e of this.state)e.set(0,1,0)}step(e,n,r,i){let{state:a,from:o,to:s,uniforms:c,still:l}=this,{uMix:u,uForm:d,uAway:f,uLit:p,uC:m}=c,{def:h,doors:g,refused:_,share:v}=n,y=u.value>.85&&d.value>.85?Math.max(0,1-f.value*4):0,b=t=>l?1:1-Math.exp(-e*t);this.place.fromArray(e0[r]);let x=0,S=0,C=0,w=0,{fire:T}=this,E=e0[r][0];for(T.at.setScalar(0),h.links.forEach((n,r)=>{if(!g[r]||x===3)return;let[i,c]=[n.from,n.to].map(e=>h.nodes.findIndex(t=>t.id===e));o[x].copy(m.value[i]),s[x].copy(m.value[c]);let u=a[x],d=Math.min(1,p.value[i],p.value[c]),f=v===void 0?0:y*d;u.x+=l?f-u.x:t.clamp(f-u.x,-e/i0,e/i0),u.y+=((v??1)-u.y)*b(5),u.z+=(a0(_[r])-u.z)*b(6);let D=u.z*u.x;D>C&&([C,S]=[D,x]),w+=D,T.at.addScaledVector(o[x],D*(1-E)).addScaledVector(s[x],D*E),x++});x<3;x++)a[x].set(0,1,0);if(w>0&&T.at.divideScalar(w),T.power=C,this.iris.visible=a.some(e=>e.x>.01),this.sparks.visible=!l&&C>.01,this.sincePatter+=e,!this.sparks.visible||this.sincePatter<r0||(this.sincePatter=0,this.random()>C*1.5))return;let[D,O]=[o[S],s[S]],k=(Math.sign(D.x-O.x)||1)*this.random()*2.6;i((D.x+O.x)/2+k+this.random()-.5,(D.z+O.z)/2+this.random()*3.2-.6)}},d0=1.5,f0=class{order;place;swap=0;shown;front=0;wanted;next;constructor(e,t){this.order=e,this.place=t}want(e){e!==this.wanted&&(this.wanted=e,this.next=void 0,e!==this.shown?.name&&this.order(e))}deliver(e){e.name===this.wanted&&e.name!==this.shown?.name&&(this.next=e)}step(e,t){let n=this.front;if(this.swap!==n){let r=this.wanted===this.shown?.name?1:2,i=t?1:e/d0*r;this.swap=n?Math.min(1,this.swap+i):Math.max(0,this.swap-i);return}if(!this.next)return;let r=this.shown?1-this.front:this.front;this.place(r,this.next),this.front=r,this.shown=this.next,this.next=void 0,t&&(this.swap=r)}},p0=80,m0=7,h0=.8,g0=6.2,_0=16,ev=3.4,tv=2.4,nv=1,rv=.7;function iv(e,t){let n=Math.max(0,t)*rv,r=Math.abs(e)-n;if(r<=0)return e;let i=Math.max(0,t)-n;return Math.sign(e)*(n+(i&&i*(1-Math.exp(-r/i))))}var av=e=>Math.max(0,e)*1.3,ov=(e,t,n)=>Math.min(n,Math.max(t,e)),sv=class{reducedMotion;turn=0;height=0;held=!1;asked={turn:0,height:0};before=0;speed=0;from;constructor(e){this.reducedMotion=e}grab(){this.held=!0,this.speed=0,this.before=this.asked.turn,this.from=void 0}drag(e,t){this.asked.turn-=e*p0,this.asked.height+=t*m0}release(){this.held=!1}nudge(e){this.from=void 0,this.asked.turn+=e}step(e,t){let{asked:n}=this;if(this.from??=t.turn,this.held){let r=(n.turn-this.before)/e;this.speed+=(r-this.speed)*(1-Math.exp(-e*20)),this.before=n.turn,this.from=t.turn}else if(Math.abs(t.turn-this.from)>nv){let t=this.reducedMotion?0:Math.exp(-e*tv);n.turn*=t,n.height*=t,this.speed=0}else this.reducedMotion||(n.turn+=this.speed*e,this.speed*=Math.exp(-e*ev));let[r,i]=[33+t.turn,33-t.turn],[a,o]=[t.height-h0,g0-t.height];n.turn=ov(n.turn,-av(r),av(i)),n.height=ov(n.height,-av(a),av(o));let s=n.turn<0?r:i,c=n.height<0?a:o,l=this.reducedMotion?1:1-Math.exp(-e*_0);this.turn+=(iv(n.turn,s)-this.turn)*l,this.height+=(iv(n.height,c)-this.height)*l}},cv=1e3/60,lv=1e3/30,uv=3e3,dv=9e4,fv=1,pv=600,mv=class{tick=-1/0;drawn=-1/0;until=-1/0;due(e,t,n=!0){let r=e-this.tick;this.tick=e,t&&(this.until=e+pv);let i=e-this.drawn+r<=(n?cv:lv)+fv;return e>this.until&&i?!1:(this.drawn=e,!0)}},hv=class{last=0;notice(e){this.last=e}on(e,t){return e-this.last<(t?dv:uv)}},gv=5,_v=`
varying vec2 vU;
void main() {
vU = uv;
gl_Position = vec4(position.xy, 0., 1.);
}
`,ey=`
${gp}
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
`,ty=`
uniform sampler2D tDepth;
uniform float uFocus, uSoft;
uniform vec2 uClip;
float blurAt(vec2 uv) {
float z = uClip.x * uClip.y / (uClip.y - texture2D(tDepth, uv).r * (uClip.y - uClip.x));
float off = z - uFocus;
return uSoft * (off > 0. ? smoothstep(3., 13., off) : smoothstep(3., 8., -off));
}
float free(float alpha) { return 1. - clamp((alpha - 1.06) * 12., 0., 1.); }
`,ny=`
${ty}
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
`,ry=`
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
`,iy=`
varying vec2 vU;
uniform sampler2D tAirLight;
uniform vec2 uAirSize;
void main() {
vec2 corner = (vU * (uAirSize + 1.) - .5) / uAirSize, one = 1. / uAirSize;
vec3 c = texture2D(tAirLight, corner + one).rgb + texture2D(tAirLight, corner - one).rgb;
c += texture2D(tAirLight, corner + one * vec2(1, -1)).rgb + texture2D(tAirLight, corner + one * vec2(-1, 1)).rgb;
gl_FragColor = vec4(c * .25, 1.);
}
`,ay=`
${ty}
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
`,oy=(e={})=>new at(4,4,{type:a,depthBuffer:!1,...e}),sy=e=>oy(e?{format:s,type:tt}:{}),cy=(e,t)=>new j({uniforms:e,vertexShader:_v,fragmentShader:t,depthTest:!1,depthWrite:!1}),ly=.005,uy=class{uniforms;main;downs;ups;airLight;halved=oy();blurred=oy();quad=new O(new M(2,2));camera=new m(-1,1,1,-1,0,1);down=cy({tSource:{value:null},uTexel:{value:new B},uFirst:{value:0}},`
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
`);up=cy({tSource:{value:null},tBase:{value:null},uTexel:{value:new B}},`
varying vec2 vU;
uniform sampler2D tSource, tBase;
uniform vec2 uTexel;
void main() {
vec3 c = vec3(0.);
for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++)
c += texture2D(tSource, vU + vec2(x, y) * uTexel).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.);
gl_FragColor = vec4(c / 16. * .85 + texture2D(tBase, vU).rgb, 1.);
}
`);air;halve;soft;gather;lens;focus;constructor(e,t,n){this.uniforms=e,this.downs=$(gv,()=>sy(n)),this.ups=$(4,()=>sy(n)),this.airLight=sy(n),this.main=oy({depthBuffer:!0,samples:t.msaa,depthTexture:new mt(4,4,ce)}),this.air=cy({...e,tDepth:{value:this.main.depthTexture},uUnproject:{value:new d},uCamera:{value:new d}},ey),this.quad.frustumCulled=!1,this.focus={tDepth:{value:this.main.depthTexture},uFocus:{value:12},uSoft:{value:0},uClip:{value:new B(.1,90)}},this.halve=cy({...this.focus,tScene:{value:this.main.texture},uTexel:{value:new B}},ny),this.soft=cy({tHalf:{value:this.halved.texture},uReach:{value:new B}},ry);let r={uAirSize:{value:new B(1,1)}};this.gather=cy({...r,tAirLight:{value:this.airLight.texture}},iy),this.lens=cy({...this.focus,tScene:{value:this.main.texture},tSoft:{value:this.blurred.texture},tBloom:{value:this.ups[0].texture},...r,tGathered:{value:this.halved.texture},uHalfSize:{value:new B(1,1)},uT:e.uT,uAspect:{value:1}},ay)}compile(e){let{halve:t,soft:n,air:r,gather:i,down:a,up:o,lens:s}=this;return Promise.all([t,n,r,i,a,o,s].map(t=>(this.quad.material=t,e.setRenderTarget(t===s?null:this.halved),e.compileAsync(this.quad,this.camera))))}passes(e){let{halve:t,soft:n,air:r,gather:i,down:a,up:o,lens:s}=this;return[()=>this.pass(e,t,this.halved),()=>this.pass(e,n,this.blurred),()=>this.pass(e,r,this.airLight),()=>this.pass(e,i,this.halved),()=>this.pass(e,a,this.downs[0]),()=>this.pass(e,o,this.ups[0]),()=>{this.pass(e,s,null),e.clear()}]}resize(e,t,n){this.main.samples!==n&&(this.main.samples=n,this.main.dispose());let r=(e,t)=>Math.max(2,e>>t);this.main.setSize(e,t),this.downs.forEach((n,i)=>n.setSize(r(e,i+1),r(t,i+1))),this.ups.forEach((n,i)=>n.setSize(r(e,i+1),r(t,i+1)));let i=Math.max(2,Math.floor(e/3)),a=Math.max(2,Math.floor(t/3));this.airLight.setSize(i,a);for(let n of[this.halved,this.blurred])n.setSize(r(e,1),r(t,1));this.halve.uniforms.uTexel.value.set(1/e,1/t),this.soft.uniforms.uReach.value.set(ly*t/e,ly),this.gather.uniforms.uAirSize.value.set(i,a),this.lens.uniforms.uHalfSize.value.set(this.halved.width,this.halved.height),this.lens.uniforms.uAspect.value=e/t}render(e,n,r,i){let{down:a,up:o,air:s,gather:c,lens:l,halved:u,airLight:d}=this;this.focus.uClip.value.set(n.near,n.far),this.focus.uFocus.value=r,this.focus.uSoft.value=i?t.smoothstep(this.uniforms.uWave.value,20,50):0,this.focus.uSoft.value>0&&(this.pass(e,this.halve,this.halved),this.pass(e,this.soft,this.blurred)),s.uniforms.uUnproject.value.copy(n.projectionMatrixInverse),s.uniforms.uCamera.value.copy(n.matrixWorld),this.pass(e,s,d),u.viewport.set(0,0,d.width+1,d.height+1),this.pass(e,c,u),u.viewport.set(0,0,u.width,u.height);let f=this.main;this.downs.forEach((t,n)=>{a.uniforms.tSource.value=f.texture,a.uniforms.uTexel.value.set(1/f.width,1/f.height),a.uniforms.uFirst.value=+!n,this.pass(e,a,t),f=t});for(let t=3;t>=0;t--)o.uniforms.tSource.value=f.texture,o.uniforms.tBase.value=this.downs[t].texture,o.uniforms.uTexel.value.set(1/f.width,1/f.height),f=this.ups[t],this.pass(e,o,f);this.pass(e,l,null)}pass(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.quad,this.camera)}},dy={high:{dpr:1.5,particles:11e4,packets:5200,dust:2600,rain:1400,reflectionScale:.34,reflectionEvery:1,msaa:4,beamSteps:12,softFocus:!0},phone:{dpr:1.4,particles:36e3,packets:2600,dust:900,rain:420,reflectionScale:.3,reflectionEvery:3,msaa:0,beamSteps:5,softFocus:!1},low:{dpr:.6,particles:18e3,packets:1600,dust:300,rain:0,reflectionScale:.25,reflectionEvery:6,msaa:0,beamSteps:0,softFocus:!1}};function fy(e,t){return/swiftshader|llvmpipe|softpipe|basic render|software/i.test(e)?`low`:t?`phone`:`high`}var py=[e=>e.softFocus=!1,e=>e.beamSteps=0,e=>e.reflectionEvery=Math.max(e.reflectionEvery,4),e=>e.dpr=Math.min(e.dpr,1),e=>e.dpr=Math.min(e.dpr,.75)],my=py.length;function hy(e,t=0){let n={...dy[e]};for(let e of py.slice(0,t))e(n);return n}var gy=1.4,_y=({msaa:e},t)=>t>=gy?Math.min(e,2):e,e2=45,t2=2e3,n2=250,r2=class{rung;onLower;frames=[];elapsed=0;slow=0;before=0;useless=0;done=!1;constructor(e,t){this.rung=e,this.onLower=t}frame(e){if(this.done)return;if(e>n2){this.frames=[],this.elapsed=0;return}if(this.frames.push(e),this.elapsed+=e,this.elapsed<t2)return;let t=this.frames.sort((e,t)=>e-t).slice(0,Math.max(1,Math.floor(this.frames.length*.95))),n=1e3*t.length/t.reduce((e,t)=>e+t,0);this.frames=[],this.elapsed=0,this.before&&(this.useless=n<this.before*1.05?this.useless+1:0,this.before=0,this.useless>=2)?this.done=!0:n>=e2?this.slow=0:++this.slow<2||(this.slow=0,this.rung>=my?this.done=!0:(this.before=n,this.onLower(++this.rung)))}},i2=`hall.quality`,a2=12096e5;function o2(e){try{let t=JSON.parse(localStorage.getItem(i2)??`null`);return!t||t.gpu!==e||!(Date.now()-t.at<a2)?0:Number.isInteger(t.rung)?Math.min(my,Math.max(0,t.rung-1)):0}catch{return 0}}function s2(e,t){try{localStorage.setItem(i2,JSON.stringify({gpu:e,rung:t,at:Date.now()}))}catch{}}var c2=9,l2=.72,u2=.84,d2=1.3,f2=new H(.62,.8,1),p2=new H(1,.5,.17),m2=e=>1-Math.exp(-e/c2),h2=`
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
`,g2=class{uniforms;still;mesh;size=0;place=new I;state=new H;end=new H;fire=hg();queue=-1;inside=0;constructor(e,t,n){this.uniforms=e,this.still=n;let r=pd(41),i=Float32Array.from({length:t*4},()=>r());this.mesh=pg({position:new V(new Float32Array(t*3),3),aSeed:new V(i,4)},h2,{uPx:e.uPx,uT:e.uT,uKnot:{value:this.place},uState:{value:this.state}}),this.mesh.renderOrder=2,this.mesh.visible=!1}clear(){this.size=this.inside=this.state.y=this.fire.power=0,this.queue=-1,this.mesh.visible=!1}step(e,{def:t,nodes:n}){let{state:r,uniforms:i,place:a,end:o}=this,s=e=>n[t.nodes[e].id].again;this.size<.02&&(this.queue=t.nodes.reduce((e,t,r)=>n[t.id].again>(e<0?.1:s(e))?r:e,-1));let c=this.queue;if(this.fire.power=0,c<0)return void(this.mesh.visible=!1);let l=n[t.nodes[c].id],u=n[t.links.find(e=>e.from===t.nodes[c].id).to],d=t=>1-Math.exp(-e*t);if((l.breaker||!l.bypassed)&&!this.still){if(r.y+=e/d2,r.y>=1)return this.clear()}else r.y=0,this.size+=(m2(l.again)-this.size)*d(this.still?60:5);this.inside+=(Number(u.down<=0)-this.inside)*d(this.still?60:4.5);let f=u2+.16000000000000003*this.inside,p=Math.sin(f*Math.PI);o.copy(i.uC.value[c]).lerp(i.uAfter.value[c],f);let m=l2*Math.sqrt(this.size)*(1-.45*this.inside);a.set(o.x,o.y+p*.22,o.z+p*.5,m),r.x=this.size,r.z=Math.min(1,this.size*8)*i.uCable.value[c]*Math.min(1,i.uLit.value[c])*(1-Math.min(1,i.uAway.value*4)),this.mesh.visible=this.size>.02&&r.z>.01,this.fire.at.set(a.x,a.y,a.z),this.fire.tint.copy(f2).lerp(p2,Math.min(1,this.size*1.4)),this.fire.power=this.size*r.z*(1-r.y)}},_2=[0,10,20,32,46,62],e4=[0,-9,7,14].flatMap(e=>_2.flatMap(t=>t?[[t,e],[-t,e]]:[[0,e]])),t4=2,n4=.6,r4=5,i4=90,a4=3,o4=(e,t,n,r)=>Math.max(0,Math.min(t,r)-Math.max(e,n));function s4(e,t,n,r,i,a){let{x:o,y:s,wide:c,tall:l}=e[n],[u,d]=[o+r-c/2-a4,o+r+c/2+a4],[f,p]=[s+i,s+i+l],m=r4*Math.hypot(r,i*2);return m+=40*(Math.max(0,-u)+Math.max(0,d-a)),e.forEach((e,t)=>{if(t===n||!e.wide)return;let r=e.x+e.dx,i=e.y+e.dy,a=o4(u,d,r-e.wide/2,r+e.wide/2);a&&(m+=t4*a*o4(f,p,i,i+e.tall))}),t.forEach((e,t)=>{if(t===n)return;let r=o4(u,d,e.x-e.halfWidth,e.x+e.halfWidth);r&&(m+=n4*r*o4(f,p,e.y-e.halfHeight,e.y+e.halfHeight))}),m}function c4(e,t,n){for(let r=0;r<2;r++)e.forEach((r,i)=>{if(!r.wide)return;let a=(r,a)=>s4(e,t,i,r,a,n),o=a(r.dx,r.dy)-(r.dx||r.dy?i4:0);for(let[e,t]of e4){let n=a(e,t);n<o-1&&([o,r.dx,r.dy]=[n,e,t])}})}var l4=1.35,u4=.6,d4=3,f4=12,p4=.9,m4=3;function h4(e,t){let n=t=>{let r={ids:[t],share:1};for(let i of e.links){if(i.from!==t)continue;let e=n(i.to),[a,o]=[[t,...e.ids],i.share*e.share],s=a.length-r.ids.length;(s>0||s===0&&o>r.share)&&(r={ids:a,share:o})}return r};return n(t).ids}var g4=e=>e*e*(3-2*e);function _4(e,t,n,r){let i=Math.sin(r*Math.PI);return e.x=t.x+(n.x-t.x)*r,e.y=t.y+(n.y-t.y)*r+i*.22,e.z=t.z+(n.z-t.z)*r+i*.5,e}var e3=class{route;spent=new Map;answers;answered;done;failed;closing=!1;over=!1;back=0;closed=0;leg=0;way=0;stay=0;held=0;constructor(e,t){let{links:n}=e.def;this.route=h4(e.def,t);let{route:r}=this,i=r.findIndex((t,i)=>n.some((n,a)=>e.later[a]&&n.from===t&&n.to===r[i+1]));this.answers=i<0?r.length-1:i}get here(){return this.route[this.way>.6?this.leg+1:this.leg]}get link(){if(this.replying){let e=this.answers-Math.floor(this.back);return[this.route[e-1],this.route[e]]}return this.way>0?[this.route[this.leg],this.route[this.leg+1]]:void 0}takes(e,t){let n=this.route.indexOf(e);return n>=0&&this.route[n+1]===t&&(this.failed===void 0||n<this.leg)}shines(e){return this.failed===void 0?this.route.includes(e):this.passed(e)}get replying(){return this.back>0&&this.back<this.answers}passed(e){let t=this.route.indexOf(e);return t>=0&&t<=this.leg}step(e,t){if(this.replying){if(this.back=Math.min(this.back+e/p4,this.answers),this.replying)return;this.answered=Math.max(t.latency,this.total(this.answers))}if(this.closing){this.closed+=e,this.over=this.closed>m4;return}if(this.way>0){if(this.way+=e/l4,this.way<1)return;this.leg++,this.way=this.stay=this.held=0}this.stay+=e;let n=this.route[this.leg],r=this.route[this.leg+1],{wait:i,down:a,bypassed:o}=t.nodes[n];if(o){this.way=1e-6;return}let s=r!==void 0&&t.nodes[r].bypassed,c=s&&t.nodes[r].open>0;s&&(r=this.route[this.leg+2]);let l=a>0||r!==void 0&&t.nodes[r].down>0;l&&!c&&(this.held+=e),(c?this.stay>=u4:s&&this.held>3)?(this.spent.set(n,G+i+Math.min(this.held,3)),this.failed=this.total(this.leg),this.closing=!0):(this.stay>f4&&(this.over=!0),l||this.stay<u4+Math.min(i,d4)||(this.leg>0&&!this.spent.has(n)&&this.spent.set(n,G+i+this.held),r||(this.closing=!0,this.done=this.total(this.leg)),this.leg===this.answers&&this.answered===void 0&&this.leg>0?this.back=1e-6:r&&(this.way=1e-6)))}total(e){return this.route.slice(0,e+1).reduce((e,t)=>e+(this.spent.get(t)??0),0)}at(e,t){let n=this.route[this.leg],r=this.route[this.leg+1]??n;return _4(e,t(n),t(r),g4(Math.min(1,this.way)))}answerAt(e,t){if(!this.replying)return;let[n,r]=this.link;return _4(e,t(n),t(r),1-this.back%1)}},t3={wide:{behind:1.5,above:.45,front:4.7,ahead:.35},side:{behind:1.2,above:.3,front:5,ahead:.3},tall:{behind:0,above:.9,front:5.6,ahead:0}};function n3({x:e,y:t,z:n},r){let{behind:i,above:a,front:o,ahead:s}=t3[r],[c,l]=[e-i,n+o];return{turn:Math.atan2(c,l)*180/Math.PI,height:Math.max(.9,t+a),back:Math.hypot(c,l),look:t,fov:r===`side`?40:46,shift:0,lift:.05,pan:e+s}}var r3=3,i3=1.2;function a3(e){let t=Math.min(1,Math.max(0,(e-r3)/7));return t*t*(3-2*t)}var o3=`
${fp}
${hp}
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
`,s3=`
varying vec2 vU;
varying vec3 vC;
varying float vHit;
void main() {
float a;
if (vHit > 0.) a = smoothstep(.22, .0, abs(length(vec2(vU.x, vU.y * 2. - 1.)) - .12 - .66 * vHit));
else a = (1. - vU.x * vU.x) * smoothstep(0., .15, vU.y) * smoothstep(1., .3, vU.y);
gl_FragColor = vec4(vC, .7) * a;
}
`,c3=class{most;mesh;constructor(e,t){this.most=t;let n=new he;n.setAttribute(`position`,new en([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let r=pd(23),i=Float32Array.from({length:t*3},()=>r());n.setAttribute(`aDrop`,new x(i,3)),n.instanceCount=1,this.mesh=new O(n,new j({...om,uniforms:{...e},vertexShader:o3,fragmentShader:s3,side:2})),this.mesh.frustumCulled=!1}fall(e){this.mesh.geometry.instanceCount=Math.round(this.most*e)}},l3=`
${mp}
${em}
void main() {
float d = length(vP - CENTRE);
if (d > uWave) discard;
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
`,u3=`
${mp}
${em}
void main() {
float d = length(vP - CENTRE);
if (d > uWave) discard;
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
`,d3=_p.replace(`attribute vec2 aLight;`,`attribute vec2 aLight, aPanel;
varying vec2 vF;`).replace(`vL = aLight;`,`vL = aLight;
  vF = aPanel / 512.;`),f3=`
${mp}
${em}
uniform float uCount;
varying vec2 vF;
void main() {
float d = length(vP - CENTRE);
if (d > uWave) discard;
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
`,p3=`
attribute vec3 aLit;
varying vec3 vP, vA;
void main() {
vP = position;
vA = aLit;
gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
}
`,m3=`
${mp}
varying vec3 vP, vA;
void main() {
float d = length(vP - CENTRE);
if (d > uWave) discard;
vec3 n = normalize(cross(dFdx(vP), dFdy(vP)));
vec3 c = lightFrom(amounts(vA), vP) * (.10 + .22 * pow(abs(n.y), 2.)) + (blaze(vP, n) + torch(vP, n)) * .12;
gl_FragColor = vec4(fog(c, vP, cameraPosition), 1.);
}
`,h3=`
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
`,g3=`
${mp}
uniform sampler2D tLeaves;
varying vec3 vP, vA;
varying vec2 vS;
varying float vTone;
void main() {
if (length(vP - CENTRE) > uWave) discard;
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
`,_3=`
varying vec3 vP;
void main() {
vP = position;
gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
gl_Position.z -= .0006 * gl_Position.w;
}
`,e6=`
${mp}
varying vec3 vP;
void main() {
float d = length(vP - CENTRE);
float a = step(d, uLines) * smoothstep(uWave - 2., uWave + .5, d) * step(uWave, 49.);
a += smoothstep(uPulse - 3., uPulse, d) * step(d, uPulse) * smoothstep(34., 4., uPulse) * .5;
float tip = smoothstep(uLines - 1.5, uLines, d);
gl_FragColor = vec4(vec3(.22, .36, .72) * (.5 + tip * 2.) * a * exp(-d * .03), a);
}
`,t6=`
${mp}
varying vec3 vP;
void main() {
if (uWave < 14.) discard;
float cloud = fbm(vP.xz * .16 + uT * .01);
gl_FragColor = vec4(uCool * (.05 + .13 * cloud) * (1. + 5. * uFlash) * smoothstep(14., 30., uWave), 1.);
}
`;function n6(e){let t=[];for(let n of e){let e=new nn(n,24);for(let n of e.getAttribute(`position`).array)t.push(n);e.dispose()}return new R().setAttribute(`position`,new en(t,3))}function r6(e,t){let{parts:n,textures:r}=t,i={...e,...r},a=(e,t,n={})=>new j({side:2,uniforms:i,vertexShader:e,fragmentShader:t,...n}),s=new nt(7,24).rotateX(Math.PI/2).translate(0,14.4,-1.5),c=new o;c.add(new O(n.racks,a(d3,f3)),new O(n.room,a(_p,l3)),new O(n.rig,a(_p,u3)),new O(n.metal,a(p3,m3)),new O(n.plants,a(h3,g3,{alphaToCoverage:!0})),new O(s,a(_3,t6)),new S(n6([n.room,n.rig,n.racks]),new j({...om,uniforms:e,vertexShader:_3,fragmentShader:e6})));for(let e of c.children)e.frustumCulled=!1;return c}var i6=56,a6=60,o6=`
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
`,s6=class{mesh;place=new V(new Float32Array(168),3);on={value:0};owed=0;constructor(e,t){let n=Float32Array.from({length:i6},(e,t)=>t/i6);this.mesh=pg({position:this.place,aAge:new V(n,1)},o6,{uPx:e.uPx,uT:e.uT,uOn:this.on,uTint:{value:t}}),this.mesh.renderOrder=3,this.mesh.visible=!1}step(e,t){let{mesh:n,place:r,on:i}=this;if(t&&i.value<.01)for(let e=0;e<i6;e++)t.toArray(r.array,e*3);if(i.value+=(+!!t-i.value)*(1-Math.exp(-e*6)),n.visible=i.value>.01,!n.visible)return void(i.value=0);if(t){this.owed+=e*a6;let n=Math.min(55,Math.floor(this.owed));this.owed-=Math.floor(this.owed),r.array.copyWithin(n*3,0,(i6-n)*3);for(let e=0;e<=n;e++)t.toArray(r.array,e*3);r.needsUpdate=!0}}},c6=.17,l6=3,u6=1.2,d6=.12;function f6(e){if(e<0||e>u6)return 0;let t=e>c6?.7*Math.exp((c6-e)/.09):0;return Math.exp(-e/.06)+t+.16*Math.exp(-e/.35)}var p6=new H(1.5,1.85,2.5),m6=5,h6=`
${fp}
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
`,g6=`
uniform float uBolt;
varying float vAcross, vThin;
void main() {
float r = abs(vAcross), core = smoothstep(.22, .04, r) * 9. + pow(1. - r, 3.) * .9;
gl_FragColor = vec4(vec3(.74, .86, 1.) * core * vThin, core) * uBolt;
}
`,_6=class{uniforms;mesh;since=1/0;bolt={value:0};faint=!1;constructor(e){this.uniforms=e;let t=[],n=[];for(let e=0;e<=m6;e++){let r=e?18:72;for(let i=0;i<=r;i++){let a=t.length/3;t.push(i/r,-1,e,i/r,1,e),i<r&&n.push(a,a+1,a+2,a+1,a+3,a+2)}}let r=new R;r.setAttribute(`position`,new en(t,3)),r.setIndex(n),this.mesh=new O(r,new j({...om,uniforms:{...e,uBolt:this.bolt},vertexShader:h6,fragmentShader:g6,side:2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.visible=!1}strike({x:e,y:t,z:n}){let{uRain:r,uStrike:i,uT:a}=this.uniforms;return r.value<.35||this.since<l6?!1:(i.value.set(e,t,n,a.value*7.3%97),this.since=0,this.faint=!1,!0)}hold(e,t){let{uRain:n,uStrike:r}=this.uniforms,i=e!==void 0&&n.value>=.35;if(this.since=i?t:1/0,this.faint=!0,!i)return!1;let{x:a,y:o,z:s}=e;return(r.value.x!==a||r.value.z!==s)&&r.value.set(a,o,s,7.3),!0}step(e){let t=f6(this.since);this.bolt.value=t,this.uniforms.uFlash.value=this.faint?t*d6:t,this.mesh.visible=t>.03,this.since+=e}},eb={right:.95,below:.8,ahead:.3},tb=.55,nb=.45,rb=.8,ib=9,ab=.006,ob=[.07,.16],sb=12.2,cb=12;function lb(e,t){let n=t.x*t.x+t.z*t.z,r=e.x*t.x+e.z*t.z,i=e.x*e.x+e.z*e.z-sb*sb,a=r*r-n*i,o=n>1e-6&&a>=0?(Math.sqrt(a)-r)/n:1/0,s=t.y<0?-e.y/t.y:t.y>0?(cb-e.y)/t.y:1/0;return Math.min(Math.min(o>0?o:1/0,s>0?s:1/0),40)}var ub=e=>({x:.62*Math.sin(e*.43)+.14*Math.sin(e*1.1),y:.22+.36*Math.sin(e*.29+.8)}),db=class{uniforms;calm;power=0;on=0;at=new B;ray=new H;hand=new H;constructor(e,t){this.uniforms=e,this.calm=t}step(e,n,r,i){let{uTorch:a,uTorchAt:o,uT:s}=this.uniforms,c=t.smoothstep(n,nb,rb);if(c===0&&this.power<.004){this.power=this.on=a.value.w=0;return}let l=this.calm?0:s.value,u=r??ub(l),d=this.on===0||this.calm?1:1-Math.exp(-e*(r?ib:2));this.at.x+=(u.x-this.at.x)*d,this.at.y+=(u.y-this.at.y)*d,this.on+=e,this.power+=(c-this.power)*(this.calm?1:1-Math.exp(-e*10));let f=!this.calm&&this.on>ob[0]&&this.on<ob[1],{ray:p,hand:m}=this,h=i.position,[g,_]=[this.at.x+(this.calm?0:ab*Math.sin(l*5.1)*Math.sin(l*2.3)),this.at.y+(this.calm?0:ab*Math.sin(l*4.3+1)*Math.sin(l*1.9))];p.set(g,_,.5).unproject(i).sub(h).normalize();let v=lb(h,p),y=i.aspect<1?tb:1;m.set(eb.right*y,-eb.below*y,-eb.ahead).applyQuaternion(i.quaternion).add(h),o.value.copy(m),p.multiplyScalar(v).add(h).sub(m).normalize(),a.value.set(p.x,p.y,p.z,f?0:this.power)}},fb=new H(.45,.75,1),pb=new H(1,.62,.22),mb=new H(1.6,.98,.5).multiplyScalar(2.2),hb=.01,gb=600,_b=1.1,e8=.22,t8={wide:1.14,tall:.86,side:.9},n8=6,r8=7.2,i8=3.6,a8=1.7,o8=5,s8=7e-4,c8=(e,n,r)=>{let i=t.clamp((e-n)/(r-n),0,1);return i*i*(3-2*i)},l8=[[.3,.25,.68],[-.35,.1,.8],[.1,-.3,.95],[-.15,.35,1.2]],u8=2,d8=.3,f8=.08,p8=new Set([`service`,`store`,`queue`]),m8=4.5,h8=(e,t)=>1-Math.exp(-e*t),g8=()=>new Promise(e=>setTimeout(e));function _8(e){let t=e.getExtension(`WEBGL_debug_renderer_info`);return String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)??``)}var ex=class{options;renderer;scene=new h;camera=new A(46,1,.4,90);uniforms=am();air=new td;floor;architecture;post;governor;lamps;rain;storm;knot;crowd;gates;blaze;torch;spark;answer;quality;world;view;focus=new Set;traced;near=new Set;riding;inside;pouring;recalled;story;tempo=1;returning={seconds:0,side:1};press=0;sinceDrop=0;width=1;height=1;layout=`wide`;hidden=0;rig;orbit;target=new H;mouse={x:0,y:0,sx:0,sy:0};pointer=new B;pointing=!1;raycaster=new y;plane=new ne(new H(0,0,1),0);ground=new ne(new H(0,1,0),0);scratch=new H;labels=[];names=[];packet=new H;reply=new H;gaze=new H;worker=new Worker(new URL(`/_astro/worker-DGKB7LKK.js`,``+import.meta.url),{type:`module`});lit=[];held;relay=new f0(e=>this.worker.postMessage({name:e,count:this.quality.particles}),(e,t)=>{this.architecture.place(e,t),this.statue=t.info.size});statue;last=0;frames=0;pace=new mv;attention=new hv;sky=sn(0);travel=0;intro;overruns=new Map;effort=.35;request=0;lost=!1;ready=!1;wanted=!0;constructor(e){this.options=e;let{canvas:t,coarsePointer:n,reducedMotion:r}=e;this.world=e.world,this.view=e.view,this.intro=r?9:0,this.orbit=new sv(r),this.renderer=new cu({canvas:t,antialias:!1,powerPreference:`high-performance`}),this.renderer.setClearColor(131844,1);let i=_8(this.renderer.getContext()),a=fy(i,n),o=o2(i);this.quality=hy(a,o),this.governor=new r2(o,e=>{this.quality=hy(a,e),s2(i,e),this.resize()}),this.lamps=new mf(this.uniforms.uLamps.value,r),this.uniforms.uLightScale.value.copy(e.assets.lightScale),this.floor=new _1(this.uniforms,e.assets),this.architecture=new mg(this.uniforms,this.air,this.quality,n?.03:.0215),this.rain=new c3(this.uniforms,this.quality.rain),this.storm=new _6(this.uniforms),this.knot=new g2(this.uniforms,Math.round(this.quality.packets*.6),r),this.crowd=new f_(this.uniforms,Math.round(this.quality.dust*.24)),this.gates=new u0(this.uniforms,Math.round(this.quality.dust*.3),r),this.blaze=new o_(this.uniforms,r),this.torch=new db(this.uniforms,r),this.spark=new s6(this.uniforms,fb),this.answer=new s6(this.uniforms,pb),this.post=new uy(this.uniforms,this.quality,this.renderer.extensions.has(`EXT_color_buffer_float`)),this.scene.add(r6(this.uniforms,e.assets),this.floor.mesh,this.architecture.group,this.rain.mesh,this.storm.mesh,this.knot.mesh,this.crowd.mesh,this.gates.iris,this.gates.sparks,this.spark.mesh,this.answer.mesh),this.worker.onmessage=({data:e})=>this.relay.deliver(e),this.resize(),this.rig=new K(dn(this.view,this)),this.architecture.show(this.world.def,this.layout,!1),new ResizeObserver(()=>this.resize()).observe(t),addEventListener(`pointermove`,e=>this.point(e),{passive:!0});for(let e of[`pointermove`,`pointerdown`,`keydown`,`scroll`,`focus`])addEventListener(e,()=>this.attention.notice(performance.now()),{passive:!0});addEventListener(`pointerup`,e=>e.pointerType===`touch`&&this.rest()),addEventListener(`pointercancel`,()=>this.rest()),document.documentElement.addEventListener(`pointerleave`,()=>this.rest()),t.addEventListener(`webglcontextlost`,()=>{this.lost=!0,this.pause(),e.onLabels(this.labels,!1)}),t.addEventListener(`webglcontextrestored`,async()=>{await e.assets.revive(),this.lost=!1,this.resize(),this.wanted&&this.resume()}),this.build()}async build(){let{renderer:e,scene:t,camera:n,post:r,floor:i}=this,{storm:a,knot:o,crowd:s,spark:c,answer:l,gates:u}=this,d=[a,o,s,c,l].map(e=>e.mesh);d.push(u.iris,u.sparks),e.setRenderTarget(r.main);for(let e of d)e.visible=!0;let f=e.compileAsync(t,n),p=[r.compile(e),i.water.compile(e)];for(let e of this.options.ahead)await g8(),this.architecture.prepare(e,this.layout);await Promise.all([f,...p]);let m=[];t.traverse(e=>`material`in e&&m.push(e));for(let t of m)e.setRenderTarget(r.main),e.render(t,n),await g8();for(let t of r.passes(e))t(),await g8();for(let e of d)e.visible=!1;this.ready=!0,this.wanted&&this.resume()}show(e){let t=e.def!==this.world.def&&!this.options.reducedMotion;this.world=e,this.trace(void 0),this.leave(),this.knot.clear(),t&&(this.gates.clear(),this.names.length=this.labels.length=0),this.overruns.clear(),this.architecture.show(e.def,this.layout,t),t&&(this.uniforms.uMix.value=this.uniforms.uPulse.value=0)}focusOn(e){this.focus=new Set(e)}trace(e){e!==this.traced&&(this.traced=e,this.near=e?un(this.world.def,e):new Set)}ride(e){this.riding=new e3(this.world,e)}enter(e){let t=this.world.def.nodes.find(t=>t.id===e);return!t||!p8.has(t.kind)||this.empty(e)?!1:(this.riding=void 0,this.inside=e,!0)}empty(e){let{down:t,bypassed:n}=this.world.nodes[e];return t>0||n}leave(){this.riding=this.inside=this.pouring=this.recalled=this.story=void 0,this.tempo=1}recall(e){this.leave(),this.trace(void 0),this.recalled=e.falls[0].id,this.story={incident:e,at:e.seconds,held:!1},this.returning={seconds:0,side:this.rig.pose.turn+this.orbit.turn>2?-1:1},this.uniforms.uPulse.value=0}follows({at:e,tempo:t,held:n}){this.story&&(Object.assign(this.story,{at:e,held:n}),this.options.reducedMotion||(this.tempo=t))}pour(e){this.leave(),this.pouring=e}nodeAt(e,t){let{uForm:n,uMix:r,uAway:i}=this.uniforms;if(n.value<.85||r.value<.85||i.value>.1)return;let a=this.outlines().map(e=>({...e,halfWidth:e.halfWidth*1.3,halfHeight:e.halfHeight*1.3}));return W(a,e,t)}outlines(){let e=this.height/(2*Math.tan(t.degToRad(this.camera.fov/2))),n=cp(this.layout);return this.world.def.nodes.map((t,r)=>{let i=this.scratch.copy(this.uniforms.uC.value[r]),a=e*n/i.distanceTo(this.camera.position);i.project(this.camera);let o=t.kind===`queue`,s=(o?.32:.52)*a,c=s*nh(this.uniforms.uN.value[r].w);return{id:t.id,x:(i.x*.5+.5)*this.width,y:(.5-i.y*.5)*this.height-(c-s),halfWidth:(o?.65:.52)*a,halfHeight:c}})}stage(e){this.relay.want(e)}light(e){this.lit=e}turn(e){this.held=e}get knob(){return this.uniforms.uKnob.value.getComponent(Math.round(this.relay.swap))}aim(e){this.view=e}drop(e){let t=this.world.def.nodes.find(t=>t.id===e);if(!t)return;let n=gf(t,this.layout);this.world.nodes[e].down>1&&this.storm.strike(n)&&t.kind===`store`&&this.lamps.cut();let{x:r,z:i}=n,a=this.uniforms.uT.value;this.floor.water.drop(r,i,a+.35,1.6),this.floor.water.drop(r+.4,i+.3,a+.7,.8)}holdStorm(){if(!this.story?.held)return;let{incident:e,at:t}=this.story,n=e.lastFall(t),r=n&&this.world.def.nodes.find(e=>e.id===n.id),i=n?t-n.at:1/0,a=this.storm.hold(r&&gf(r,this.layout),i);this.lamps.cut(a&&r?.kind===`store`?i:1/0)}surface(e){this.uniforms.uRise.value[e]=0;let{x:t,z:n}=this.uniforms.uC.value[e],r=this.uniforms.uT.value,{water:i}=this.floor;i.drop(t,n,r+a8*.3,1.1);for(let[e,a,o]of l8)i.drop(t+e,n+a,r+a8*o,.4)}pause(){this.wanted=!1,cancelAnimationFrame(this.request),this.request=0}resume(){if(this.wanted=!0,this.request||this.lost||!this.ready)return;this.last=performance.now(),this.attention.notice(this.last);let e=t=>{this.request=requestAnimationFrame(e);let n=this.attention.on(t,document.hasFocus());this.pace.due(t,this.moving,n)&&(n&&this.governor.frame(t-this.last),this.frame((t-this.last)/1e3),this.last=t)};this.request=requestAnimationFrame(e)}frame(e){let n=t.clamp(e,.001,.05),{uniforms:r,renderer:i,camera:a,quality:o}=this;this.frames++,this.intro+=Math.min(e,.6),this.options.onFrame(n);let s=t.clamp(n*Math.abs(this.tempo),1e-4,.05),c=this.options.reducedMotion?n*.15:n*this.tempo;r.uT.value=Math.max(0,r.uT.value+c),this.holdStorm(),this.storm.step(s),this.powerOn(n),this.follow(s),this.readWorld(s),this.knot.step(s,this.world),this.gather(s),this.gates.step(s,this.world,this.layout,(e,t)=>this.floor.water.drop(e,t,r.uT.value,.4)),this.blaze.step(s,[this.gates.fire,this.knot.fire],this.world,this.layout),this.options.reducedMotion||this.air.step(s);let l=er(this.view),{uAway:u,uShown:d,uTower:f}=r,p=this.options.reducedMotion?1:h8(s,2.6);u.value+=(l-u.value)*p;let m=this.relay.shown?cn(this.view,`lab`):0;d.value+=(m-d.value)*p,this.relay.step(s,this.options.reducedMotion||d.value*u.value<.02),r.uSwap.value=this.relay.swap,this.architecture.turn(this.options.reducedMotion?s*.15:s,this.held);let h=this.relay.shown?.info.parts??[];r.uParts.value.forEach((e,t,n)=>{n[t]=e+((this.lit.length?this.lit.includes(h[t])?1.3:0:1)-e)*(1-Math.exp(-s*5))}),f.value+=(cn(this.view,`about`)-f.value)*p,this.moveCamera(n);let{def:g,nodes:_}=this.world,v=(g.nodes.every(e=>_[e.id].down>0)?1:this.lamps.darkness)*c8(this.intro,3,4.6);if(this.torch.step(n,v,this.pointing?this.pointer:void 0,a),!this.options.reducedMotion){let{uRain:e}=r,t=this.intro<4.6,n=this.intro>2.6?a3(this.options.load()):0;e.value+=(n-e.value)*h8(s,t?2.5:1/i3),this.rain.fall(e.value),this.floor.water.rain=e.value,this.floor.water.step(i,r.uT.value,s),r.uStir.value=this.floor.water.unrest}(this.frames<3||this.frames%o.reflectionEvery===0)&&this.floor.reflect(i,this.scene,a,[this.architecture.dust,this.rain.mesh]),i.setRenderTarget(this.post.main),i.render(this.scene,a),this.post.render(i,a,a.position.distanceTo(this.target),o.softFocus),this.placeLabels(n)}get moving(){return this.intro<5||this.uniforms.uMix.value<1||this.uniforms.uFlash.value>.03||this.riding!==void 0||this.inside!==void 0||this.recalled!==void 0||this.press>0||this.travel>hb}powerOn(e){let{uniforms:n,intro:r}=this;n.uLines.value=c8(r,0,2.4)*52,n.uWave.value=r>4.4?60:c8(r,.8,4.4)*50;let i=.35+.65*c8(r,1.4,4);this.frames%gb===1&&(this.sky=sn(this.options.hour())),n.uCool.value.fromArray(this.sky.shade).multiplyScalar(i),n.uBeam.value.fromArray(this.sky.beam).multiplyScalar(i);for(let e of[n.uCool.value,n.uBeam.value])e.addScaledVector(p6,n.uFlash.value);let a=this.sky.lamps*c8(r,3,4.6)*this.flicker(r);n.uWarm.value.copy(mb).multiplyScalar(a),n.uForm.value=t.clamp((r-2)/2.6,0,1),n.uHolo.value=n.uForm.value*(.8+.8*this.effort),n.uPulse.value<60&&(n.uPulse.value+=e*17),n.uMix.value=Math.min(1,n.uMix.value+e/1.7)}flicker(e){return e>4.2||Math.sin(e*41)>-.35?1:.25}place=e=>this.uniforms.uC.value[this.world.def.nodes.findIndex(t=>t.id===e)];follow(e){this.inside&&this.empty(this.inside)&&this.leave(),this.riding?.step(e,this.world),this.riding?.over&&this.leave();let t=this.options.reducedMotion?void 0:this.riding,n=t?.at(this.packet,this.place),r=t?.closing?void 0:n,i=t?.answerAt(this.reply,this.place);this.spark.step(e,r),this.answer.step(e,i),this.gaze.copy(this.packet),i&&this.gaze.lerp(i,.5)}gather(e){if(this.options.reducedMotion)return;let t=this.pouring?this.place(this.pouring):void 0;if(this.press=this.crowd.step(e,t),this.sinceDrop+=e,!t||this.sinceDrop<.3)return;this.sinceDrop=0;let n=this.uniforms.uT.value,r=n*2.4,{water:i}=this.floor;i.drop(t.x+Math.sin(r)*.7,t.z+Math.cos(r)*.7,n,this.press*.6)}readWorld(e){let{world:n,uniforms:r,focus:i,riding:a,pouring:o}=this,{traced:s,near:c,inside:l}=this,u=e=>o?e===o?u8:1:l?e===l?1:f8:a?.closing?a.shines(e)?u8:d8:a?e===a.here?u8:a.passed(e)?1:d8:e===s?u8:s?c.has(e)?1:d8:i.size===0||i.has(e)?1:0,d=h8(e,s?9:4),f=h8(e,7),p=0;n.def.nodes.forEach((i,a)=>{let o=n.nodes[i.id],s=r.uN.value[a],c=i.kind===`queue`?1-Math.exp(-o.queued/r8):Math.min(1,o.throughput/(i.capacity*Math.max(1,o.instances))),m=o.bypassed?Number(o.open===0&&this.strained(i.id)):gn(o)?Math.min(1,.4+o.wait):0,h=r.uCable.value,g=this.options.reducedMotion?1:e/_b;h[a]+=t.clamp(Number(o.bypassed)-h[a],-g,g),i.kind===`queue`&&this.switchBreaker(r.uBreak.value[a],o,e),s.x+=(c-s.x)*f,p+=c/n.def.nodes.length,!this.recalled&&o.overrun>(this.overruns.get(i.id)??0)&&this.drop(i.id),this.overruns.set(i.id,o.overrun);let _=r.uRise.value,v=this.options.reducedMotion?void 0:this.story?.incident.fateOf(i.id,this.story.at);if(v){let e=1-Math.exp(-3*v.lay),t=v.back>=0;t&&this.tempo>0&&s.y>.95&&_[a]===1&&this.surface(a),_[a]=t&&e>.95?Math.min(1,v.back/a8):1,s.y=t?e*Math.exp(-3*v.back):e}else o.down>0?_[a]=1:s.y>.95&&_[a]===1&&!this.options.reducedMotion?this.surface(a):_[a]=Math.min(1,_[a]+e/a8),s.y+=(+(o.down>0)-s.y)*h8(e,3);this.options.reducedMotion||this.standBeside(a,o,e),s.z+=(m-s.z)*f*.5,s.w=o.down>0||_[a]===0||this.options.reducedMotion?o.instances:rh(s.w,o.instances,e);let y=r.uLit.value;y[a]+=(u(i.id)-y[a])*d;let b=r.uOpen.value;b[a]+=(Number(i.id===l)-b[a])*h8(e,1/dm)}),this.effort+=(p-this.effort)*h8(e,2);let m=n.def.nodes.map(e=>n.nodes[e.id].down>0);this.lamps.step(e,this.camera.position,r.uC.value,r.uN.value,m),r.uMains.value=this.lamps.powered,n.flow.forEach((e,t)=>{let r=this.architecture.flow[t],{from:i,to:c}=n.def.links[t],p=a?.closing&&a.takes(i,c);r.x+=((p?Math.max(e,m8):e)-r.x)*f;let m=a?a.closing?a.takes(i,c):a.link?.[0]===i&&a.link[1]===c:i===(l??s)||c===(l??s),[h,g]=[n.nodes[i],n.nodes[c]],_=h.down>0&&g.down>0||h.open>0||g.open>0?0:(l||s||a)&&!o?m?u8:d8:u(i)*u(c);r.z+=(_-r.z)*d});let h=Math.min(1,(1-n.success)*4);r.uGlow.value.set(.75+h*.25,.88-h*.6,1-h*.85)}standBeside(e,n,r){let i=this.uniforms.uAside.value[e],{beside:a,lying:o}=sg(n),s=this.story?1:r/_h;i.w+=t.clamp(a-i.w,-s,s),i.z=o,this.architecture.stand(e);let c=this.uniforms.uCopy.value[e],{id:l,kind:u}=this.world.def.nodes[e];if(u!==`store`)return;let d=l===this.traced&&!this.inside&&!this.riding&&n.down<=0&&n.standby===0,f=n.standby>0&&i.w<1,p=d||f||pn(this.world,l);c.z+=(Number(p)-c.z)*h8(r,p?5:3),c.z<.003&&!p&&(c.z=0),c.w+=(cg(n.lag)-c.w)*(this.story?1:h8(r,6))}switchBreaker(e,t,n){let r=t.open>0,i=this.options.reducedMotion;e.x+=(Number(t.breaker)-e.x)*(i?1:h8(n,6)),e.y+=(Number(r)-e.y)*(i?1:h8(n,r?16:7));let a=t.open<e8||t.open>3-e8;e.z+=(Number(r&&a&&!i)-e.z)*h8(n,14)}strained(e){let{def:t,nodes:n}=this.world;return t.links.some(({from:t,to:r})=>{let i=n[r];return t===e&&(i.down>0||gn(i))})}goal(){if(this.riding&&!this.riding.closing&&!this.options.reducedMotion)return n3(this.gaze,this.layout);if(this.inside&&!this.options.reducedMotion)return this.closeTo(this.inside);let e=dn(this.view,this);if(this.recalled&&!this.options.reducedMotion){let{seconds:t,side:n}=this.returning;return mn(e,this.place(this.recalled),n,t,this.layout)}if(this.focus.size===0||this.layout!==`wide`)return e;let t=this.scratch.set(0,0,0);return this.world.def.nodes.forEach((e,n)=>{this.focus.has(e.id)&&t.add(this.uniforms.uC.value[n])}),ln(e,t.divideScalar(this.focus.size))}closeTo(e){let t=this.world.def.nodes.findIndex(t=>t.id===e),{x:n,y:r,z:i}=this.uniforms.uC.value[t],a=this.uniforms.uTall.value[t],o=a*nh(this.uniforms.uN.value[t].w),s=cp(this.layout)*(this.world.def.nodes[t].kind===`queue`?1.5:1);return mm({x:n,y:r+(o-a)/2,z:i,tall:o,wide:s},this.layout,this.width/this.height)}moveCamera(e){let{rig:n,target:r,mouse:i,camera:a,orbit:o}=this;this.returning.seconds+=e;let s=this.goal();o.step(e,s),this.options.reducedMotion?n.jump(s):(n.follow(s,e,this.riding?.closing===!1?o8:i8),i.sx+=(i.x-i.sx)*h8(e,3),i.sy+=(i.y-i.sy)*h8(e,3));let{pose:c}=n,l=this.scratch.copy(a.position),u=1-c8(this.intro,.2,4.2),d=t.degToRad(c.turn+o.turn)-i.sx*.075,f=c.back*(1+u*.3);r.set(c.pan,c.look,0),a.position.set(Math.sin(d)*f,Math.max(.6,c.height+o.height+i.sy*.55+u*2.6),Math.cos(d)*f),this.travel=l.distanceTo(a.position)/e,a.fov=c.fov+u*8+this.press*3,a.lookAt(r),a.rotateZ(-i.sx*.006-t.clamp(n.turning*s8,-.02,.02)),a.setViewOffset(this.width,this.height,-c.shift*this.width,c.lift*this.height,this.width,this.height),a.updateMatrixWorld()}placeLabels(e){let{nodes:t}=this.world.def,{labels:n,names:r}=this,i=this.options.nameSizes();n.length=r.length=t.length,t.forEach((e,t)=>{let n=this.scratch.copy(this.uniforms.uC.value[t]);n.y-=(e.kind===`queue`?.42:.66)*t8[this.layout],n.project(this.camera);let a=r[t]??={x:0,y:0,wide:0,tall:0,dx:0,dy:0};a.x=(n.x*.5+.5)*this.width,a.y=(.5-n.y*.5)*this.height+(i[t]?.above??0),a.wide=i[t]?.wide??0,a.tall=i[t]?.tall??0}),this.frames%n8===0&&c4(r,this.outlines(),this.width),r.forEach(({x:t,y:r,dx:a,dy:o},s)=>{let c=n[s]??={x:t,y:r,dx:a,dy:o},l=this.options.reducedMotion?1:h8(e,7);c.dx+=(a-c.dx)*l,c.dy+=(o-c.dy)*l,c.x=t+c.dx,c.y=r-(i[s]?.above??0)+c.dy});let{uForm:a,uMix:o}=this.uniforms;this.options.onLabels(this.labels,a.value>.85&&o.value>.85)}resize(){let{canvas:e}=this.options;this.width=Math.max(1,e.clientWidth),this.height=Math.max(1,e.clientHeight),this.hidden=Math.max(0,this.height-document.documentElement.clientHeight);let t=Math.min(devicePixelRatio||1,this.quality.dpr),n=Math.max(2,Math.floor(this.width*t)),r=Math.max(2,Math.floor(this.height*t));this.renderer.setSize(n,r,!1),this.post.resize(n,r,_y(this.quality,t)),this.floor.resize(n,r,this.quality.reflectionScale),this.uniforms.uPx.value=r,this.uniforms.uBeamSteps.value=this.quality.beamSteps,this.camera.aspect=this.width/this.height;let i=hf(this.width,this.height);i!==this.layout&&(this.layout=i,this.architecture.show(this.world.def,i,!1))}point(e){this.mouse.x=e.clientX/this.width*2-1,this.mouse.y=1-e.clientY/this.height*2,this.pointer.set(this.mouse.x,this.mouse.y),this.pointing=!0,this.raycaster.setFromCamera(this.pointer,this.camera);let t=this.raycaster.ray.intersectPlane(this.plane,this.scratch);t&&this.air.point(t.x,t.y);let n=this.raycaster.ray.intersectPlane(this.ground,this.scratch);this.floor.water.touch(n?.x,n?.z)}rest(){this.pointing=!1,this.air.release(),this.floor.water.touch(),this.mouse.x=this.mouse.y=0}};export{ex as Hall};