import{U as Ut,c as hr,N as Ot,S as mr,C as Je,R as _r,e as Qe,w as ke,V as Mt,l as di,M as en,F as gr,a as Aa,W as ui,b as Nt,d as nt,L as Xt,H as Ft,D as yt,B as xt,f as dn,g as Ue,p as vr,h as pi,i as Sr,j as Er,A as sn,O as Mr,k as xr,m as Tr,n as Ar,o as Rr,q as br,r as Cr,s as Pr,t as Lr,u as Dr,v as wr,x as Ur,y as Nr,z as Ir,Z as yr,E as Or,G as zn,I as Fr,J as Un,K as Pt,P as vn,Q as Br,T as Yt,X as Gr,Y as Hr,_ as Ra,$ as Vr,a0 as ba,a1 as Wr,a2 as Ca,a3 as kr,a4 as Be,a5 as Pa,a6 as zr,a7 as Xr,a8 as tn,a9 as Ze,aa as $n,ab as La,ac as qt,ad as xn,ae as Yr,af as Qt,ag as cn,ah as nn,ai as un,aj as Ht,ak as pn,al as Da,am as Zt,an as hi,ao as Kr,ap as qr,aq as Kt,ar as an,as as Ke,at as Zr,au as Nn,av as $r,aw as In,ax as Vt,ay as jr,az as Qr,aA as Jr,aB as $t,aC as wa,aD as Ua,aE as Na,aF as Rn,aG as Ia,aH as ya,aI as eo,aJ as to,aK as no,aL as io,aM as ao,aN as ro,aO as oo,aP as so,aQ as mi,aR as lo,aS as Tn,aT as co,aU as _i,aV as gi,aW as vi,aX as fo,aY as Si,aZ as uo,a_ as jn,a$ as Xn,b0 as Oa,b1 as Fa,b2 as Ba,b3 as Yn,b4 as Ga,b5 as po,b6 as ho,b7 as mo,b8 as _o,b9 as Ha,ba as go,bb as vo,bc as So,bd as yn,be as On,bf as Fn,bg as Bn,bh as Ei,bi as Mi,bj as xi,bk as Ti,bl as Ai,bm as Ri,bn as bi,bo as Ci,bp as Pi,bq as Kn,br as Li,bs as Di,bt as wi,bu as Ui,bv as Ni,bw as Ii,bx as yi,by as Oi,bz as Fi,bA as Bi,bB as Gi,bC as Hi,bD as Vi,bE as Wi,bF as ki,bG as zi,bH as Xi,bI as Yi,bJ as Ki,bK as qi,bL as qn,bM as Zi,bN as Va,bO as $i,bP as Wa,bQ as Eo,bR as Mo,bS as ji,bT as Et,bU as xo,bV as ka,bW as za,bX as Xa,bY as Ya,bZ as Ka,b_ as qa,b$ as Za,c0 as Gn,c1 as Hn,c2 as $a,c3 as bn,c4 as hn,c5 as To,c6 as Ao,c7 as Ro,c8 as bo,c9 as Co,ca as Po,cb as Lo,cc as Do,cd as wo,ce as Uo,cf as No,cg as Jt,ch as jt,ci as Qi,cj as Ji,ck as Io,cl as yo}from"./three-core-BEJwUHS5.js";function ja(){let e=null,n=!1,t=null,i=null;function l(s,f){i=e.requestAnimationFrame(l),t(s,f)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(l),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function Oo(e){const n=new WeakMap;function t(m,L){const R=m.array,w=m.usage,U=R.byteLength,g=e.createBuffer();e.bindBuffer(L,g),e.bufferData(L,R,w),m.onUploadCallback();let S;if(R instanceof Float32Array)S=e.FLOAT;else if(typeof Float16Array<"u"&&R instanceof Float16Array)S=e.HALF_FLOAT;else if(R instanceof Uint16Array)m.isFloat16BufferAttribute?S=e.HALF_FLOAT:S=e.UNSIGNED_SHORT;else if(R instanceof Int16Array)S=e.SHORT;else if(R instanceof Uint32Array)S=e.UNSIGNED_INT;else if(R instanceof Int32Array)S=e.INT;else if(R instanceof Int8Array)S=e.BYTE;else if(R instanceof Uint8Array)S=e.UNSIGNED_BYTE;else if(R instanceof Uint8ClampedArray)S=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+R);return{buffer:g,type:S,bytesPerElement:R.BYTES_PER_ELEMENT,version:m.version,size:U}}function i(m,L,R){const w=L.array,U=L.updateRanges;if(e.bindBuffer(R,m),U.length===0)e.bufferSubData(R,0,w);else{U.sort((S,M)=>S.start-M.start);let g=0;for(let S=1;S<U.length;S++){const M=U[g],F=U[S];F.start<=M.start+M.count+1?M.count=Math.max(M.count,F.start+F.count-M.start):(++g,U[g]=F)}U.length=g+1;for(let S=0,M=U.length;S<M;S++){const F=U[S];e.bufferSubData(R,F.start*w.BYTES_PER_ELEMENT,w,F.start,F.count)}L.clearUpdateRanges()}L.onUploadCallback()}function l(m){return m.isInterleavedBufferAttribute&&(m=m.data),n.get(m)}function s(m){m.isInterleavedBufferAttribute&&(m=m.data);const L=n.get(m);L&&(e.deleteBuffer(L.buffer),n.delete(m))}function f(m,L){if(m.isInterleavedBufferAttribute&&(m=m.data),m.isGLBufferAttribute){const w=n.get(m);(!w||w.version<m.version)&&n.set(m,{buffer:m.buffer,type:m.type,bytesPerElement:m.elementSize,version:m.version});return}const R=n.get(m);if(R===void 0)n.set(m,t(m,L));else if(R.version<m.version){if(R.size!==m.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(R.buffer,m,L),R.version=m.version}}return{get:l,remove:s,update:f}}var Fo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bo=`#ifdef USE_ALPHAHASH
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
#endif`,Go=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ho=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ko=`#ifdef USE_AOMAP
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
#endif`,zo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xo=`#ifdef USE_BATCHING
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
#endif`,Yo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ko=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$o=`#ifdef USE_IRIDESCENCE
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
#endif`,jo=`#ifdef USE_BUMPMAP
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
#endif`,Qo=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,es=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ts=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ns=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,is=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,as=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,os=`#define PI 3.141592653589793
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
} // validated`,ss=`vec3 transformedNormal = objectNormal;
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
#endif`,ls=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fs=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ds=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,us="gl_FragColor = linearToOutputTexel( gl_FragColor );",ps=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hs=`#ifdef USE_ENVMAP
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
#endif`,ms=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_s=`#ifdef USE_ENVMAP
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
#endif`,gs=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vs=`#ifdef USE_ENVMAP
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
#endif`,Ss=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Es=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ms=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xs=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ts=`#ifdef USE_GRADIENTMAP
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
}`,As=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rs=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cs=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Ps=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ls=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ds=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ws=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Us=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ns=`PhysicalMaterial material;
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
#endif`,Is=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ys=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Os=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Fs=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bs=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Gs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vs=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ws=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ks=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zs=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xs=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ys=`#if defined( USE_POINTS_UV )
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
#endif`,Ks=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qs=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zs=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$s=`#if defined( USE_MORPHCOLORS )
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
#endif`,js=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qs=`#ifdef USE_MORPHTARGETS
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
#endif`,Js=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,el=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,il=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,al=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rl=`#ifdef USE_NORMALMAP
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
#endif`,ol=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ll=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ul=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ml=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_l=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Sl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,El=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ml=`float getShadowMask() {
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
}`,xl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tl=`#ifdef USE_SKINNING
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
#endif`,Al=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rl=`#ifdef USE_SKINNING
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
#endif`,bl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ll=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dl=`#ifdef USE_TRANSMISSION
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
#endif`,wl=`#ifdef USE_TRANSMISSION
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
#endif`,Ul=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Il=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ol=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fl=`uniform sampler2D t2D;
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
}`,Bl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gl=`uniform float backgroundBlurriness;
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
}`,Hl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wl=`#include <common>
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
}`,kl=`#if DEPTH_PACKING == 3200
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
}`,zl=`#define DISTANCE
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
}`,Xl=`#define DISTANCE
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
}`,Yl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ql=`uniform float scale;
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
}`,Zl=`uniform vec3 diffuse;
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
}`,$l=`#include <common>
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
}`,jl=`uniform vec3 diffuse;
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
}`,Ql=`#define LAMBERT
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
}`,Jl=`#define LAMBERT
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
}`,ec=`#define MATCAP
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
}`,tc=`#define MATCAP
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
}`,nc=`#define NORMAL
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
}`,ic=`#define NORMAL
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
}`,ac=`#define PHONG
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
}`,rc=`#define PHONG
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
}`,oc=`#define STANDARD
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
}`,sc=`#define STANDARD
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
}`,lc=`#define TOON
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
}`,cc=`#define TOON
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
}`,fc=`uniform float size;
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
}`,dc=`uniform vec3 diffuse;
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
}`,uc=`#include <common>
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
}`,pc=`uniform vec3 color;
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
}`,hc=`uniform float rotation;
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
}`,mc=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:Fo,alphahash_pars_fragment:Bo,alphamap_fragment:Go,alphamap_pars_fragment:Ho,alphatest_fragment:Vo,alphatest_pars_fragment:Wo,aomap_fragment:ko,aomap_pars_fragment:zo,batching_pars_vertex:Xo,batching_vertex:Yo,begin_vertex:Ko,beginnormal_vertex:qo,bsdfs:Zo,iridescence_fragment:$o,bumpmap_pars_fragment:jo,clipping_planes_fragment:Qo,clipping_planes_pars_fragment:Jo,clipping_planes_pars_vertex:es,clipping_planes_vertex:ts,color_fragment:ns,color_pars_fragment:is,color_pars_vertex:as,color_vertex:rs,common:os,defaultnormal_vertex:ss,displacementmap_pars_vertex:ls,displacementmap_vertex:cs,emissivemap_fragment:fs,emissivemap_pars_fragment:ds,colorspace_fragment:us,colorspace_pars_fragment:ps,envmap_fragment:hs,envmap_common_pars_fragment:ms,envmap_pars_fragment:_s,envmap_pars_vertex:gs,envmap_physical_pars_fragment:Ps,envmap_vertex:vs,fog_vertex:Ss,fog_pars_vertex:Es,fog_fragment:Ms,fog_pars_fragment:xs,gradientmap_pars_fragment:Ts,lightmap_pars_fragment:As,lights_lambert_fragment:Rs,lights_lambert_pars_fragment:bs,lights_pars_begin:Cs,lights_toon_fragment:Ls,lights_toon_pars_fragment:Ds,lights_phong_fragment:ws,lights_phong_pars_fragment:Us,lights_physical_fragment:Ns,lights_physical_pars_fragment:Is,lights_fragment_begin:ys,lights_fragment_maps:Os,lights_fragment_end:Fs,lightprobes_pars_fragment:Bs,logdepthbuf_fragment:Gs,logdepthbuf_pars_fragment:Hs,logdepthbuf_pars_vertex:Vs,logdepthbuf_vertex:Ws,map_fragment:ks,map_pars_fragment:zs,map_particle_fragment:Xs,map_particle_pars_fragment:Ys,metalnessmap_fragment:Ks,metalnessmap_pars_fragment:qs,morphinstance_vertex:Zs,morphcolor_vertex:$s,morphnormal_vertex:js,morphtarget_pars_vertex:Qs,morphtarget_vertex:Js,normal_fragment_begin:el,normal_fragment_maps:tl,normal_pars_fragment:nl,normal_pars_vertex:il,normal_vertex:al,normalmap_pars_fragment:rl,clearcoat_normal_fragment_begin:ol,clearcoat_normal_fragment_maps:sl,clearcoat_pars_fragment:ll,iridescence_pars_fragment:cl,opaque_fragment:fl,packing:dl,premultiplied_alpha_fragment:ul,project_vertex:pl,dithering_fragment:hl,dithering_pars_fragment:ml,roughnessmap_fragment:_l,roughnessmap_pars_fragment:gl,shadowmap_pars_fragment:vl,shadowmap_pars_vertex:Sl,shadowmap_vertex:El,shadowmask_pars_fragment:Ml,skinbase_vertex:xl,skinning_pars_vertex:Tl,skinning_vertex:Al,skinnormal_vertex:Rl,specularmap_fragment:bl,specularmap_pars_fragment:Cl,tonemapping_fragment:Pl,tonemapping_pars_fragment:Ll,transmission_fragment:Dl,transmission_pars_fragment:wl,uv_pars_fragment:Ul,uv_pars_vertex:Nl,uv_vertex:Il,worldpos_vertex:yl,background_vert:Ol,background_frag:Fl,backgroundCube_vert:Bl,backgroundCube_frag:Gl,cube_vert:Hl,cube_frag:Vl,depth_vert:Wl,depth_frag:kl,distance_vert:zl,distance_frag:Xl,equirect_vert:Yl,equirect_frag:Kl,linedashed_vert:ql,linedashed_frag:Zl,meshbasic_vert:$l,meshbasic_frag:jl,meshlambert_vert:Ql,meshlambert_frag:Jl,meshmatcap_vert:ec,meshmatcap_frag:tc,meshnormal_vert:nc,meshnormal_frag:ic,meshphong_vert:ac,meshphong_frag:rc,meshphysical_vert:oc,meshphysical_frag:sc,meshtoon_vert:lc,meshtoon_frag:cc,points_vert:fc,points_frag:dc,shadow_vert:uc,shadow_frag:pc,sprite_vert:hc,sprite_frag:mc},ue={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},wt={basic:{uniforms:Et([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Et([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Et([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Et([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Et([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Je(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Et([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Et([ue.points,ue.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Et([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Et([ue.common,ue.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Et([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Et([ue.sprite,ue.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:Et([ue.common,ue.displacementmap,{referencePosition:{value:new Ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:Et([ue.lights,ue.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};wt.physical={uniforms:Et([wt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const Sn={r:0,b:0,g:0},_c=new en,Qa=new Be;Qa.set(-1,0,0,0,1,0,0,0,1);function gc(e,n,t,i,l,s){const f=new Je(0);let m=l===!0?0:1,L,R,w=null,U=0,g=null;function S(v){let N=v.isScene===!0?v.background:null;if(N&&N.isTexture){const x=v.backgroundBlurriness>0;N=n.get(N,x)}return N}function M(v){let N=!1;const x=S(v);x===null?d(f,m):x&&x.isColor&&(d(x,1),N=!0);const P=e.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,s):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(e.autoClear||N)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function F(v,N){const x=S(N);x&&x.isCubeTexture?(R===void 0&&(R=new qt(new jn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Xn(wt.backgroundCube.uniforms),vertexShader:wt.backgroundCube.vertexShader,fragmentShader:wt.backgroundCube.fragmentShader,side:xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),R.geometry.deleteAttribute("normal"),R.geometry.deleteAttribute("uv"),R.onBeforeRender=function(P,E,o){this.matrixWorld.copyPosition(o.matrixWorld)},Object.defineProperty(R.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(R)),R.material.uniforms.envMap.value=x,R.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,R.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,R.material.uniforms.backgroundRotation.value.setFromMatrix4(_c.makeRotationFromEuler(N.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&R.material.uniforms.backgroundRotation.value.premultiply(Qa),R.material.toneMapped=nt.getTransfer(x.colorSpace)!==Ke,(w!==x||U!==x.version||g!==e.toneMapping)&&(R.material.needsUpdate=!0,w=x,U=x.version,g=e.toneMapping),R.layers.enableAll(),v.unshift(R,R.geometry,R.material,0,0,null)):x&&x.isTexture&&(L===void 0&&(L=new qt(new Oa(2,2),new tn({name:"BackgroundMaterial",uniforms:Xn(wt.background.uniforms),vertexShader:wt.background.vertexShader,fragmentShader:wt.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),L.geometry.deleteAttribute("normal"),Object.defineProperty(L.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(L)),L.material.uniforms.t2D.value=x,L.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,L.material.toneMapped=nt.getTransfer(x.colorSpace)!==Ke,x.matrixAutoUpdate===!0&&x.updateMatrix(),L.material.uniforms.uvTransform.value.copy(x.matrix),(w!==x||U!==x.version||g!==e.toneMapping)&&(L.material.needsUpdate=!0,w=x,U=x.version,g=e.toneMapping),L.layers.enableAll(),v.unshift(L,L.geometry,L.material,0,0,null))}function d(v,N){v.getRGB(Sn,Fa(e)),t.buffers.color.setClear(Sn.r,Sn.g,Sn.b,N,s)}function c(){R!==void 0&&(R.geometry.dispose(),R.material.dispose(),R=void 0),L!==void 0&&(L.geometry.dispose(),L.material.dispose(),L=void 0)}return{getClearColor:function(){return f},setClearColor:function(v,N=1){f.set(v),m=N,d(f,m)},getClearAlpha:function(){return m},setClearAlpha:function(v){m=v,d(f,m)},render:M,addToRenderList:F,dispose:c}}function vc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},l=g(null);let s=l,f=!1;function m(O,X,Z,A,j){let q=!1;const V=U(O,A,Z,X);s!==V&&(s=V,R(s.object)),q=S(O,A,Z,j),q&&M(O,A,Z,j),j!==null&&n.update(j,e.ELEMENT_ARRAY_BUFFER),(q||f)&&(f=!1,x(O,X,Z,A),j!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(j).buffer))}function L(){return e.createVertexArray()}function R(O){return e.bindVertexArray(O)}function w(O){return e.deleteVertexArray(O)}function U(O,X,Z,A){const j=A.wireframe===!0;let q=i[X.id];q===void 0&&(q={},i[X.id]=q);const V=O.isInstancedMesh===!0?O.id:0;let fe=q[V];fe===void 0&&(fe={},q[V]=fe);let Y=fe[Z.id];Y===void 0&&(Y={},fe[Z.id]=Y);let J=Y[j];return J===void 0&&(J=g(L()),Y[j]=J),J}function g(O){const X=[],Z=[],A=[];for(let j=0;j<t;j++)X[j]=0,Z[j]=0,A[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:Z,attributeDivisors:A,object:O,attributes:{},index:null}}function S(O,X,Z,A){const j=s.attributes,q=X.attributes;let V=0;const fe=Z.getAttributes();for(const Y in fe)if(fe[Y].location>=0){const ie=j[Y];let Ae=q[Y];if(Ae===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(Ae=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(Ae=O.instanceColor)),ie===void 0||ie.attribute!==Ae||Ae&&ie.data!==Ae.data)return!0;V++}return s.attributesNum!==V||s.index!==A}function M(O,X,Z,A){const j={},q=X.attributes;let V=0;const fe=Z.getAttributes();for(const Y in fe)if(fe[Y].location>=0){let ie=q[Y];ie===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(ie=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(ie=O.instanceColor));const Ae={};Ae.attribute=ie,ie&&ie.data&&(Ae.data=ie.data),j[Y]=Ae,V++}s.attributes=j,s.attributesNum=V,s.index=A}function F(){const O=s.newAttributes;for(let X=0,Z=O.length;X<Z;X++)O[X]=0}function d(O){c(O,0)}function c(O,X){const Z=s.newAttributes,A=s.enabledAttributes,j=s.attributeDivisors;Z[O]=1,A[O]===0&&(e.enableVertexAttribArray(O),A[O]=1),j[O]!==X&&(e.vertexAttribDivisor(O,X),j[O]=X)}function v(){const O=s.newAttributes,X=s.enabledAttributes;for(let Z=0,A=X.length;Z<A;Z++)X[Z]!==O[Z]&&(e.disableVertexAttribArray(Z),X[Z]=0)}function N(O,X,Z,A,j,q,V){V===!0?e.vertexAttribIPointer(O,X,Z,j,q):e.vertexAttribPointer(O,X,Z,A,j,q)}function x(O,X,Z,A){F();const j=A.attributes,q=Z.getAttributes(),V=X.defaultAttributeValues;for(const fe in q){const Y=q[fe];if(Y.location>=0){let J=j[fe];if(J===void 0&&(fe==="instanceMatrix"&&O.instanceMatrix&&(J=O.instanceMatrix),fe==="instanceColor"&&O.instanceColor&&(J=O.instanceColor)),J!==void 0){const ie=J.normalized,Ae=J.itemSize,Ie=n.get(J);if(Ie===void 0)continue;const k=Ie.buffer,he=Ie.type,Se=Ie.bytesPerElement,Re=he===e.INT||he===e.UNSIGNED_INT||J.gpuType===Ha;if(J.isInterleavedBufferAttribute){const me=J.data,Ne=me.isInterleavedBuffer===!0?me.stride:me.itemSize,gt=J.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let be=0;be<Y.locationSize;be++)c(Y.location+be,me.meshPerAttribute);O.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let be=0;be<Y.locationSize;be++)d(Y.location+be);e.bindBuffer(e.ARRAY_BUFFER,k);for(let be=0;be<Y.locationSize;be++)N(Y.location+be,Ae/Y.locationSize,he,ie,Ne*Se,(gt+Ae/Y.locationSize*be)*Se,Re)}else{if(J.isInstancedBufferAttribute){for(let me=0;me<Y.locationSize;me++)c(Y.location+me,J.meshPerAttribute);O.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let me=0;me<Y.locationSize;me++)d(Y.location+me);e.bindBuffer(e.ARRAY_BUFFER,k);for(let me=0;me<Y.locationSize;me++)N(Y.location+me,Ae/Y.locationSize,he,ie,Ae*Se,Ae/Y.locationSize*me*Se,Re)}}else if(V!==void 0){const ie=V[fe];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(Y.location,ie);break;case 3:e.vertexAttrib3fv(Y.location,ie);break;case 4:e.vertexAttrib4fv(Y.location,ie);break;default:e.vertexAttrib1fv(Y.location,ie)}}}}v()}function P(){K();for(const O in i){const X=i[O];for(const Z in X){const A=X[Z];for(const j in A){const q=A[j];for(const V in q)w(q[V].object),delete q[V];delete A[j]}}delete i[O]}}function E(O){if(i[O.id]===void 0)return;const X=i[O.id];for(const Z in X){const A=X[Z];for(const j in A){const q=A[j];for(const V in q)w(q[V].object),delete q[V];delete A[j]}}delete i[O.id]}function o(O){for(const X in i){const Z=i[X];for(const A in Z){const j=Z[A];if(j[O.id]===void 0)continue;const q=j[O.id];for(const V in q)w(q[V].object),delete q[V];delete j[O.id]}}}function p(O){for(const X in i){const Z=i[X],A=O.isInstancedMesh===!0?O.id:0,j=Z[A];if(j!==void 0){for(const q in j){const V=j[q];for(const fe in V)w(V[fe].object),delete V[fe];delete j[q]}delete Z[A],Object.keys(Z).length===0&&delete i[X]}}}function K(){I(),f=!0,s!==l&&(s=l,R(s.object))}function I(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:m,reset:K,resetDefaultState:I,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfObject:p,releaseStatesOfProgram:o,initAttributes:F,enableAttribute:d,disableUnusedAttributes:v}}function Sc(e,n,t){let i;function l(L){i=L}function s(L,R){e.drawArrays(i,L,R),t.update(R,i,1)}function f(L,R,w){w!==0&&(e.drawArraysInstanced(i,L,R,w),t.update(R,i,w))}function m(L,R,w){if(w===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,L,0,R,0,w);let g=0;for(let S=0;S<w;S++)g+=R[S];t.update(g,i,1)}this.setMode=l,this.render=s,this.renderInstances=f,this.renderMultiDraw=m}function Ec(e,n,t,i){let l;function s(){if(l!==void 0)return l;if(n.has("EXT_texture_filter_anisotropic")===!0){const o=n.get("EXT_texture_filter_anisotropic");l=e.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(o){return!(o!==Vt&&i.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function m(o){const p=o===Ft&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(o!==Ut&&o!==Ht&&!p&&i.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function L(o){if(o==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";o="mediump"}return o==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let R=t.precision!==void 0?t.precision:"highp";const w=L(R);w!==R&&(ke("WebGLRenderer:",R,"not supported, using",w,"instead."),R=w);const U=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&U===!1;t.reversedDepthBuffer===!0&&U===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&U===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const S=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),F=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),N=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:L,textureFormatReadable:f,textureTypeReadable:m,precision:R,logarithmicDepthBuffer:g,reversedDepthBuffer:U,maxTextures:S,maxVertexTextures:M,maxTextureSize:F,maxCubemapSize:d,maxAttributes:c,maxVertexUniforms:v,maxVaryings:N,maxFragmentUniforms:x,maxSamples:P,samples:E}}function Mc(e){const n=this;let t=null,i=0,l=!1,s=!1;const f=new Pa,m=new Be,L={value:null,needsUpdate:!1};this.uniform=L,this.numPlanes=0,this.numIntersection=0,this.init=function(U,g){const S=U.length!==0||g||i!==0||l;return l=g,i=U.length,S},this.beginShadows=function(){s=!0,w(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(U,g){t=w(U,g,0)},this.setState=function(U,g,S){const M=U.clippingPlanes,F=U.clipIntersection,d=U.clipShadows,c=e.get(U);if(!l||M===null||M.length===0||s&&!d)s?w(null):R();else{const v=s?0:i,N=v*4;let x=c.clippingState||null;L.value=x,x=w(M,g,N,S);for(let P=0;P!==N;++P)x[P]=t[P];c.clippingState=x,this.numIntersection=F?this.numPlanes:0,this.numPlanes+=v}};function R(){L.value!==t&&(L.value=t,L.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function w(U,g,S,M){const F=U!==null?U.length:0;let d=null;if(F!==0){if(d=L.value,M!==!0||d===null){const c=S+F*4,v=g.matrixWorldInverse;m.getNormalMatrix(v),(d===null||d.length<c)&&(d=new Float32Array(c));for(let N=0,x=S;N!==F;++N,x+=4)f.copy(U[N]).applyMatrix4(v,m),f.normal.toArray(d,x),d[x+3]=f.constant}L.value=d,L.needsUpdate=!0}return n.numPlanes=F,n.numIntersection=0,d}}class Qn extends Nt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},l=[i,i,i,i,i,i];this.texture=new Ba(l),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new jn(5,5,5),s=new tn({name:"CubemapFromEquirect",uniforms:Xn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xt,blending:Qt});s.uniforms.tEquirect.value=t;const f=new qt(l,s),m=t.minFilter;return t.minFilter===Xt&&(t.minFilter=Pt),new Yn(1,10,this).update(n,f),t.minFilter=m,f.geometry.dispose(),f.material.dispose(),this}clear(n,t=!0,i=!0,l=!0){const s=n.getRenderTarget();for(let f=0;f<6;f++)n.setRenderTarget(this,f),n.clear(t,i,l);n.setRenderTarget(s)}}const ea=256,xc=3,Tc=20,Ja=256,er=16,Ac=3,Rc=new Ue,bc=new Je;class Cn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yn(1,10,null),this._boxMesh=new qt(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,l=100,s={}){const{size:f=256,position:m=Rc}=s,L=this._renderer;this._setSize(f);const R=this._allocateTarget(),w=this._getSourceTarget(!0);t>0&&(w.texture.mipmapsAutoUpdate=!1);const U=L.autoClear,g=L.autoClearColor,S=L.autoClearDepth,M=L.autoClearStencil,F=n.background;L.autoClear=!0,L.autoClearColor=!0,L.autoClearDepth=!0,L.autoClearStencil=!0,F===null&&(n.background=L.getClearColor(bc));const d=new Yn(i,l,w);return d.position.copy(m),d.update(L,n),L.autoClear=U,L.autoClearColor=g,L.autoClearDepth=S,L.autoClearStencil=M,n.background=F,t>0&&(w.texture.mipmapsAutoUpdate=!0,this._blur(R,t)),this._applyPMREM(R),R}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ia(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=na(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(ea,To(n))}_fromTexture(n,t){n.mapping===bn||n.mapping===hn?this._setSize(n.image.length===0?ea:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=ta(n,!1,!1),i=Math.log2(n)-xc;for(let l=0;l<=i;l++)t.texture.mipmaps.push({width:n>>l,height:n>>l});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ta(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const l=this._boxMesh,s=this._cubeCamera;l.material=i,s.renderTarget=n,s.activeMipmapLevel=t;const f=n.width>>t;n.viewport.set(0,0,f,f),s.update(this._renderer,l),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===bn||n.mapping===hn?(this._cubemapMaterial===null&&(this._cubemapMaterial=ia()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=na()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Cc(),this._integrationMaterial=Pc());const t=this._cubeSize,i=n.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/er);for(let f=0;f<=i;f++){const m=Cn.lodToRoughness(f,i);if(f>i-Ac)s.roughness.value=m,this._renderCube(n,f,this._integrationMaterial);else{const L=m>0?Math.log2(t)+.5*Math.log2(6/(Ja*Math.pow(m,4)))+.5:0;l.roughness.value=m,l.lodBias.value=L,this._renderCube(n,f,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Lc());const i=this._blurMaterial,l=i.uniforms,s=this._sourceTarget;l.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,l.envMap.value=s.texture,this._renderCube(n,0,i),l.envMap.value=n.texture,this._renderCube(s,0,i)}}function ta(e,n,t){return new Qn(e,{minFilter:Xt,generateMipmaps:n,type:Ft,colorSpace:$a,depthBuffer:t})}function mn(e,n,t){return new tn({name:e,uniforms:n,vertexShader:we.cube_vert,fragmentShader:t,side:xt,blending:Qt,depthTest:!1,depthWrite:!1})}function Cc(){return mn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ja}u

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
	`)}function Pc(){return mn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:er}},`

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
	`)}function Lc(){return mn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tc}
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
	`)}function na(){return mn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ia(){return mn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dc(e){let n=new WeakMap,t=new WeakMap,i=null;function l(g,S=!1){return g==null?null:S?f(g):s(g)}function s(g){if(g&&g.isTexture){const S=g.mapping;if(S===Gn||S===Hn)if(n.has(g)){const M=n.get(g).texture;return m(M,g.mapping)}else{const M=g.image;if(M&&M.height>0){const F=new Qn(M.height);return F.fromEquirectangularTexture(e,g),n.set(g,F),g.addEventListener("dispose",R),m(F.texture,g.mapping)}else return null}}return g}function f(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){const S=g.mapping,M=S===Gn||S===Hn,F=S===bn||S===hn;if(M||F){let d=t.get(g);const c=d!==void 0?d.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==c)return i===null&&(i=new Cn(e)),d=M?i.fromEquirectangular(g,d):i.fromCubemap(g,d),d.texture.pmremVersion=g.pmremVersion,t.set(g,d),d.texture;if(d!==void 0)return d.texture;{const v=g.image;return M&&v&&v.height>0||F&&v&&L(v)?(i===null&&(i=new Cn(e)),d=M?i.fromEquirectangular(g):i.fromCubemap(g),d.texture.pmremVersion=g.pmremVersion,t.set(g,d),g.addEventListener("dispose",w),d.texture):null}}}return g}function m(g,S){return S===Gn?g.mapping=bn:S===Hn&&(g.mapping=hn),g}function L(g){let S=0;const M=6;for(let F=0;F<M;F++)g[F]!==void 0&&S++;return S===M}function R(g){const S=g.target;S.removeEventListener("dispose",R);const M=n.get(S);M!==void 0&&(n.delete(S),M.dispose())}function w(g){const S=g.target;S.removeEventListener("dispose",w);const M=t.get(S);M!==void 0&&(t.delete(S),M.dispose())}function U(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:l,dispose:U}}function wc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const l=e.getExtension(i);return n[i]=l,l}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const l=t(i);return l===null&&Jr("WebGLRenderer: "+i+" extension not supported."),l}}}function Uc(e,n,t,i){const l={},s=new WeakMap,f=new FinalizationRegistry(M=>delete l[M]);function m(M){L(M.target)}function L(M){M.index!==null&&n.remove(M.index);for(const d in M.attributes)n.remove(M.attributes[d]);M.removeEventListener("dispose",m),delete l[M.id],f.unregister(M);const F=s.get(M);F&&(n.remove(F),s.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function R(M,F){return l[F.id]!==void 0||(F.addEventListener("dispose",m),l[F.id]=new WeakRef(F),f.register(F,F.id,F),t.memory.geometries++),F}function w(M){const F=M.attributes;for(const d in F)n.update(F[d],e.ARRAY_BUFFER)}function U(M){const F=M.index,d=M.attributes.position;let c=0;if(d===void 0)return;const v=F!==null?F.array.length:d.array.length/3-1,N=d.count>=65535?Eo:Mo,x=new N(Math.ceil(v/3)*6,1),P=x.array;if(F!==null){const o=F.array;c=F.version;for(let p=0,K=0;p<v;p+=3){const I=o[p+0],O=o[p+1],X=o[p+2];P[K++]=I,P[K++]=O,P[K++]=O,P[K++]=X,P[K++]=X,P[K++]=I}}else{c=d.version;for(let o=0,p=0;o<v;o+=3){const K=o+0,I=o+1,O=o+2;P[p++]=K,P[p++]=I,P[p++]=I,P[p++]=O,P[p++]=O,P[p++]=K}}x.version=c;const E=s.get(M);E&&n.remove(E),s.set(M,x)}function g(M){const F=s.get(M);if(F){const d=M.index;d!==null&&F.version<d.version&&U(M)}else U(M);return s.get(M)}function S(){for(const M in l){const F=l[M].deref();F!==void 0&&L(F)}}return{get:R,update:w,getWireframeAttribute:g,dispose:S}}function Nc(e,n,t){let i;function l(U){i=U}let s,f;function m(U){s=U.type,f=U.bytesPerElement}function L(U,g){e.drawElements(i,g,s,U*f),t.update(g,i,1)}function R(U,g,S){S!==0&&(e.drawElementsInstanced(i,g,s,U*f,S),t.update(g,i,S))}function w(U,g,S){if(S===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,s,U,0,S);let F=0;for(let d=0;d<S;d++)F+=g[d];t.update(F,i,1)}this.setMode=l,this.setIndex=m,this.render=L,this.renderInstances=R,this.renderMultiDraw=w}function Ic(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,f,m){switch(t.calls++,f){case e.TRIANGLES:t.triangles+=m*(s/3);break;case e.LINES:t.lines+=m*(s/2);break;case e.LINE_STRIP:t.lines+=m*(s-1);break;case e.LINE_LOOP:t.lines+=m*s;break;case e.POINTS:t.points+=m*s;break;default:Qe("WebGLInfo: Unknown draw mode:",f);break}}function l(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:l,update:i}}function yc(e,n,t){const i=new WeakMap,l=new Mt;function s(f,m,L){const R=f.morphTargetInfluences,w=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,U=w!==void 0?w.length:0;let g=i.get(m);if(g===void 0||g.count!==U){let K=function(){o.dispose(),i.delete(m),m.removeEventListener("dispose",K)};g!==void 0&&g.texture.dispose();const S=m.morphAttributes.position!==void 0,M=m.morphAttributes.normal!==void 0,F=m.morphAttributes.color!==void 0,d=m.morphAttributes.position||[],c=m.morphAttributes.normal||[],v=m.morphAttributes.color||[];let N=0;S===!0&&(N=1),M===!0&&(N=2),F===!0&&(N=3);let x=m.attributes.position.count*N,P=1;x>n.maxTextureSize&&(P=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const E=new Float32Array(x*P*4*U),o=new Va(E,x,P,U);o.type=Ht,o.needsUpdate=!0;const p=N*4;for(let I=0;I<U;I++){const O=d[I],X=c[I],Z=v[I],A=x*P*4*I;for(let j=0;j<O.count;j++){const q=j*p;S===!0&&(l.fromBufferAttribute(O,j),E[A+q+0]=l.x,E[A+q+1]=l.y,E[A+q+2]=l.z,E[A+q+3]=0),M===!0&&(l.fromBufferAttribute(X,j),E[A+q+4]=l.x,E[A+q+5]=l.y,E[A+q+6]=l.z,E[A+q+7]=0),F===!0&&(l.fromBufferAttribute(Z,j),E[A+q+8]=l.x,E[A+q+9]=l.y,E[A+q+10]=l.z,E[A+q+11]=Z.itemSize===4?l.w:1)}}g={count:U,texture:o,size:new Ze(x,P)},i.set(m,g),m.addEventListener("dispose",K)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)L.getUniforms().setValue(e,"morphTexture",f.morphTexture,t);else{let S=0;for(let F=0;F<R.length;F++)S+=R[F];const M=m.morphTargetsRelative?1:1-S;L.getUniforms().setValue(e,"morphTargetBaseInfluence",M),L.getUniforms().setValue(e,"morphTargetInfluences",R)}L.getUniforms().setValue(e,"morphTargetsTexture",g.texture,t),L.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}return{update:s}}function Oc(e,n,t,i,l){let s=new WeakMap;function f(R){const w=l.render.frame,U=R.geometry,g=n.get(R,U);if(s.get(g)!==w&&(n.update(g),s.set(g,w)),R.isInstancedMesh&&(R.hasEventListener("dispose",L)===!1&&R.addEventListener("dispose",L),s.get(R)!==w&&(t.update(R.instanceMatrix,e.ARRAY_BUFFER),R.instanceColor!==null&&t.update(R.instanceColor,e.ARRAY_BUFFER),s.set(R,w))),R.isSkinnedMesh){const S=R.skeleton;s.get(S)!==w&&(S.update(),s.set(S,w))}return g}function m(){s=new WeakMap}function L(R){const w=R.target;w.removeEventListener("dispose",L),i.releaseStatesOfObject(w),t.remove(w.instanceMatrix),w.instanceColor!==null&&t.remove(w.instanceColor)}return{update:f,dispose:m}}const Fc={[Za]:"LINEAR_TONE_MAPPING",[qa]:"REINHARD_TONE_MAPPING",[Ka]:"CINEON_TONE_MAPPING",[Ya]:"ACES_FILMIC_TONE_MAPPING",[Xa]:"AGX_TONE_MAPPING",[za]:"NEUTRAL_TONE_MAPPING",[ka]:"CUSTOM_TONE_MAPPING"};function Bc(e,n,t,i,l,s){const f=new Nt(n,t,{type:e,depthBuffer:l,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let m=null,L=null,R=null;const w=new $n;w.setAttribute("position",new hi([-1,3,0,-1,-1,0,3,-1,0],3)),w.setAttribute("uv",new hi([0,2,0,0,2,0],2));const U=new Kr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new qt(w,U),S=new qr(-1,1,1,-1,0,1);let M=null,F=null,d=!1,c,v=null,N=[],x=!1;this.setSize=function(P,E){f.setSize(P,E),m!==null&&m.setSize(P,E),L!==null&&L.setSize(P,E);for(let o=0;o<N.length;o++){const p=N[o];p.setSize&&p.setSize(P,E)}},this.setEffects=function(P){N=P,x=N.length>0&&N[0].isRenderPass===!0;const E=f.width,o=f.height;N.length>0&&m===null&&(m=new Nt(E,o,{type:Ft,depthBuffer:!1,stencilBuffer:!1}),L=new Nt(E,o,{type:Ft,depthBuffer:!1,stencilBuffer:!1}));const p=l===!0&&N.some(K=>K.needsDepthTexture===!0);p!==(f.depthTexture!==null)&&(p===!0&&R===null&&(R=new un(E,o),s===!0&&(R.format=Kt,R.type=an)),f.dispose(),f.depthTexture=p?R:null,f.resolveDepthBuffer=p,f.storeMultisampledDepthBuffer=p);for(let K=0;K<N.length;K++){const I=N[K];I.setSize&&I.setSize(E,o),p&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(R)}},this.begin=function(P,E){if(d||P.toneMapping===Ot&&N.length===0)return!1;if(v=E,E!==null){const o=E.width,p=E.height;(f.width!==o||f.height!==p)&&this.setSize(o,p)}return x===!1&&P.setRenderTarget(f),c=P.toneMapping,P.toneMapping=Ot,!0},this.hasRenderPass=function(){return x},this.end=function(P,E){P.toneMapping=c,d=!0;let o=f,p=m;for(let K=0;K<N.length;K++){const I=N[K];I.enabled!==!1&&(I.render(P,p,o,E),I.needsSwap!==!1&&(o=p,p=p===m?L:m))}if(M!==P.outputColorSpace||F!==P.toneMapping){M=P.outputColorSpace,F=P.toneMapping,U.defines={},nt.getTransfer(M)===Ke&&(U.defines.SRGB_TRANSFER="");const K=Fc[F];K&&(U.defines[K]=""),U.needsUpdate=!0}U.uniforms.tDiffuse.value=o.texture,P.setRenderTarget(v),P.render(g,S),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){f.dispose(),m!==null&&m.dispose(),L!==null&&L.dispose(),w.dispose(),U.dispose()}}const tr=new Lo,nr=new un(1,1),ir=new Da(1),ar=new Va,rr=new Po,or=new Ba,aa=[],ra=[],oa=new Float32Array(16),sa=new Float32Array(9),la=new Float32Array(4);function rn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const l=n*t;let s=aa[l];if(s===void 0&&(s=new Float32Array(l),aa[l]=s),n!==0){i.toArray(s,0);for(let f=1,m=0;f!==n;++f)m+=t,e[f].toArray(s,m)}return s}function st(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function lt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Pn(e,n){let t=ra[n];t===void 0&&(t=new Int32Array(n),ra[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Gc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Hc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2fv(this.addr,n),lt(t,n)}}function Vc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(st(t,n))return;e.uniform3fv(this.addr,n),lt(t,n)}}function Wc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4fv(this.addr,n),lt(t,n)}}function kc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),lt(t,n)}else{if(st(t,i))return;la.set(i),e.uniformMatrix2fv(this.addr,!1,la),lt(t,i)}}function zc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),lt(t,n)}else{if(st(t,i))return;sa.set(i),e.uniformMatrix3fv(this.addr,!1,sa),lt(t,i)}}function Xc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),lt(t,n)}else{if(st(t,i))return;oa.set(i),e.uniformMatrix4fv(this.addr,!1,oa),lt(t,i)}}function Yc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Kc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2iv(this.addr,n),lt(t,n)}}function qc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(st(t,n))return;e.uniform3iv(this.addr,n),lt(t,n)}}function Zc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4iv(this.addr,n),lt(t,n)}}function $c(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function jc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2uiv(this.addr,n),lt(t,n)}}function Qc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(st(t,n))return;e.uniform3uiv(this.addr,n),lt(t,n)}}function Jc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4uiv(this.addr,n),lt(t,n)}}function Ln(e){return e.version===0&&(e.compareFunction=Ca,e.needsUpdate=!0),e}function ef(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let s;this.type===e.SAMPLER_2D_SHADOW?s=Ln(nr):s=tr,t.setTexture2D(n||s,l)}function tf(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture3D(n||rr,l)}function nf(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Ln(ir):s=or,t.setTextureCube(n||s,l)}function af(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture2DArray(n||ar,l)}function rf(e){switch(e){case 5126:return Gc;case 35664:return Hc;case 35665:return Vc;case 35666:return Wc;case 35674:return kc;case 35675:return zc;case 35676:return Xc;case 5124:case 35670:return Yc;case 35667:case 35671:return Kc;case 35668:case 35672:return qc;case 35669:case 35673:return Zc;case 5125:return $c;case 36294:return jc;case 36295:return Qc;case 36296:return Jc;case 35678:case 36198:case 36298:case 36306:case 35682:return ef;case 35679:case 36299:case 36307:return tf;case 35680:case 36300:case 36308:case 36293:return nf;case 36289:case 36303:case 36311:case 36292:return af}}function of(e,n){e.uniform1fv(this.addr,n)}function sf(e,n){const t=rn(n,this.size,2);e.uniform2fv(this.addr,t)}function lf(e,n){const t=rn(n,this.size,3);e.uniform3fv(this.addr,t)}function cf(e,n){const t=rn(n,this.size,4);e.uniform4fv(this.addr,t)}function ff(e,n){const t=rn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function df(e,n){const t=rn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function uf(e,n){const t=rn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function pf(e,n){e.uniform1iv(this.addr,n)}function hf(e,n){e.uniform2iv(this.addr,n)}function mf(e,n){e.uniform3iv(this.addr,n)}function _f(e,n){e.uniform4iv(this.addr,n)}function gf(e,n){e.uniform1uiv(this.addr,n)}function vf(e,n){e.uniform2uiv(this.addr,n)}function Sf(e,n){e.uniform3uiv(this.addr,n)}function Ef(e,n){e.uniform4uiv(this.addr,n)}function Mf(e,n,t){const i=this.cache,l=n.length,s=Pn(t,l);st(i,s)||(e.uniform1iv(this.addr,s),lt(i,s));let f;this.type===e.SAMPLER_2D_SHADOW?f=Ln(nr):f=tr;for(let m=0;m!==l;++m)t.setTexture2D(n[m]||f,s[m])}function xf(e,n,t){const i=this.cache,l=n.length,s=Pn(t,l);st(i,s)||(e.uniform1iv(this.addr,s),lt(i,s));for(let f=0;f!==l;++f)t.setTexture3D(n[f]||rr,s[f])}function Tf(e,n,t){const i=this.cache,l=n.length,s=Pn(t,l);st(i,s)||(e.uniform1iv(this.addr,s),lt(i,s));let f;this.type===e.SAMPLER_CUBE_SHADOW?f=Ln(ir):f=or;for(let m=0;m!==l;++m)t.setTextureCube(n[m]||f,s[m])}function Af(e,n,t){const i=this.cache,l=n.length,s=Pn(t,l);st(i,s)||(e.uniform1iv(this.addr,s),lt(i,s));for(let f=0;f!==l;++f)t.setTexture2DArray(n[f]||ar,s[f])}function Rf(e){switch(e){case 5126:return of;case 35664:return sf;case 35665:return lf;case 35666:return cf;case 35674:return ff;case 35675:return df;case 35676:return uf;case 5124:case 35670:return pf;case 35667:case 35671:return hf;case 35668:case 35672:return mf;case 35669:case 35673:return _f;case 5125:return gf;case 36294:return vf;case 36295:return Sf;case 36296:return Ef;case 35678:case 36198:case 36298:case 36306:case 35682:return Mf;case 35679:case 36299:case 36307:return xf;case 35680:case 36300:case 36308:case 36293:return Tf;case 36289:case 36303:case 36311:case 36292:return Af}}class bf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rf(t.type)}}class Cf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rf(t.type)}}class Pf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const l=this.seq;for(let s=0,f=l.length;s!==f;++s){const m=l[s];m.setValue(n,t[m.id],i)}}}const Vn=/(\w+)(\])?(\[|\.)?/g;function ca(e,n){e.seq.push(n),e.map[n.id]=n}function Lf(e,n,t){const i=e.name,l=i.length;for(Vn.lastIndex=0;;){const s=Vn.exec(i),f=Vn.lastIndex;let m=s[1];const L=s[2]==="]",R=s[3];if(L&&(m=m|0),R===void 0||R==="["&&f+2===l){ca(t,R===void 0?new bf(m,e,n):new Cf(m,e,n));break}else{let U=t.map[m];U===void 0&&(U=new Pf(m),ca(t,U)),t=U}}}class An{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let f=0;f<i;++f){const m=n.getActiveUniform(t,f),L=n.getUniformLocation(t,m.name);Lf(m,L,this)}const l=[],s=[];for(const f of this.seq)f.type===n.SAMPLER_2D_SHADOW||f.type===n.SAMPLER_CUBE_SHADOW||f.type===n.SAMPLER_2D_ARRAY_SHADOW?l.push(f):s.push(f);l.length>0&&(this.seq=l.concat(s))}setValue(n,t,i,l){const s=this.map[t];s!==void 0&&s.setValue(n,i,l)}setOptional(n,t,i){const l=t[i];l!==void 0&&this.setValue(n,i,l)}static upload(n,t,i,l){for(let s=0,f=t.length;s!==f;++s){const m=t[s],L=i[m.id];L.needsUpdate!==!1&&m.setValue(n,L.value,l)}}static seqWithValue(n,t){const i=[];for(let l=0,s=n.length;l!==s;++l){const f=n[l];f.id in t&&i.push(f)}return i}}function fa(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Df=37297;let wf=0;function Uf(e,n){const t=e.split(`
`),i=[],l=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let f=l;f<s;f++){const m=f+1;i.push(`${m===n?">":" "} ${m}: ${t[f]}`)}return i.join(`
`)}const da=new Be;function Nf(e){nt._getMatrix(da,nt.workingColorSpace,e);const n=`mat3( ${da.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(e)){case Wa:return[n,"LinearTransferOETF"];case Ke:return[n,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function ua(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";const f=/ERROR: 0:(\d+)/.exec(s);if(f){const m=parseInt(f[1]);return t.toUpperCase()+`

`+s+`

`+Uf(e.getShaderSource(n),m)}else return s}function If(e,n){const t=Nf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const yf={[Za]:"Linear",[qa]:"Reinhard",[Ka]:"Cineon",[Ya]:"ACESFilmic",[Xa]:"AgX",[za]:"Neutral",[ka]:"Custom"};function Of(e,n){const t=yf[n];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const En=new Ue;function Ff(){nt.getLuminanceCoefficients(En);const e=En.x.toFixed(4),n=En.y.toFixed(4),t=En.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bf(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fn).join(`
`)}function Gf(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Hf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let l=0;l<i;l++){const s=e.getActiveAttrib(n,l),f=s.name;let m=1;s.type===e.FLOAT_MAT2&&(m=2),s.type===e.FLOAT_MAT3&&(m=3),s.type===e.FLOAT_MAT4&&(m=4),t[f]={type:s.type,location:e.getAttribLocation(n,f),locationSize:m}}return t}function fn(e){return e!==""}function pa(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function ha(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Vf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zn(e){return e.replace(Vf,Wf)}function Wf(e,n){const t=we[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Zn(t)}const kf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ma(e){return e.replace(kf,zf)}function zf(e,n,t,i){let l="";for(let s=parseInt(n);s<parseInt(t);s++)l+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return l}function _a(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const Xf={[xn]:"SHADOWMAP_TYPE_PCF",[cn]:"SHADOWMAP_TYPE_VSM"};function Yf(e){return Xf[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Kf={[hn]:"ENVMAP_MODE_REFRACTION"};function qf(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Kf[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Zf={[Co]:"ENVMAP_BLENDING_MULTIPLY",[bo]:"ENVMAP_BLENDING_MIX",[Ro]:"ENVMAP_BLENDING_ADD"};function $f(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Zf[e.combine]||"ENVMAP_BLENDING_NONE"}function jf(e,n,t,i){const l=e.getContext(),s=t.defines;let f=t.vertexShader,m=t.fragmentShader;const L=Yf(t),R=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",w=qf(t),U=$f(t),g=Bf(t),S=Gf(s),M=l.createProgram();let F,d,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(F=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(fn).join(`
`),F.length>0&&(F+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(fn).join(`
`),d.length>0&&(d+=`
`)):(F=[_a(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+w:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+L:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fn).join(`
`),d=[_a(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+R:"",t.envMap?"#define "+w:"",t.envMap?"#define "+U:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+L:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ot?"#define TONE_MAPPING":"",t.toneMapping!==Ot?we.tonemapping_pars_fragment:"",t.toneMapping!==Ot?Of("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,If("linearToOutputTexel",t.outputColorSpace),Ff(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fn).join(`
`)),f=Zn(f),f=pa(f,t),f=ha(f,t),m=Zn(m),m=pa(m,t),m=ha(m,t),f=ma(f),m=ma(m),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,F=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+F,d=["#define varying in",t.glslVersion===ji?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ji?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=c+F+f,N=c+d+m,x=fa(l,l.VERTEX_SHADER,v),P=fa(l,l.FRAGMENT_SHADER,N);l.attachShader(M,x),l.attachShader(M,P),t.index0AttributeName!==void 0?l.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&l.bindAttribLocation(M,0,"position"),l.linkProgram(M);function E(I){if(e.debug.checkShaderErrors){const O=l.getProgramInfoLog(M)||"",X=l.getShaderInfoLog(x)||"",Z=l.getShaderInfoLog(P)||"",A=O.trim(),j=X.trim(),q=Z.trim();let V=!0,fe=!0;if(l.getProgramParameter(M,l.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(l,M,x,P);else{const Y=ua(l,x,"vertex"),J=ua(l,P,"fragment");Qe("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(M,l.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+A+`
`+Y+`
`+J)}else A!==""?ke("WebGLProgram: Program Info Log:",A):(j===""||q==="")&&(fe=!1);fe&&(I.diagnostics={runnable:V,programLog:A,vertexShader:{log:j,prefix:F},fragmentShader:{log:q,prefix:d}})}l.deleteShader(x),l.deleteShader(P),o=new An(l,M),p=Hf(l,M)}let o;this.getUniforms=function(){return o===void 0&&E(this),o};let p;this.getAttributes=function(){return p===void 0&&E(this),p};let K=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=l.getProgramParameter(M,Df)),K},this.destroy=function(){i.releaseStatesOfProgram(this),l.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wf++,this.cacheKey=n,this.usedTimes=1,this.program=M,this.vertexShader=x,this.fragmentShader=P,this}let Qf=0;class Jf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const l=this._getShaderCacheForMaterial(n);return l.has(t)===!1&&(l.add(t),t.usedTimes++),l.has(i)===!1&&(l.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new ed(n),t.set(n,i)),i}}class ed{constructor(n){this.id=Qf++,this.code=n,this.usedTimes=0}}function td(e){return e===nn||e===Kn||e===qn}function nd(e,n,t,i,l,s){const f=new xo,m=new Jf,L=new Set,R=[],w=new Map,U=i.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(o){return L.add(o),o===0?"uv":`uv${o}`}function M(o,p,K,I,O,X){const Z=I.fog,A=O.geometry,j=o.isMeshStandardMaterial||o.isMeshLambertMaterial||o.isMeshPhongMaterial?I.environment:null,q=o.isMeshStandardMaterial||o.isMeshLambertMaterial&&!o.envMap||o.isMeshPhongMaterial&&!o.envMap,V=n.get(o.envMap||j,q),fe=g[o.type];let Y=i.precision;o.precision!==null&&(Y=i.getMaxPrecision(o.precision),Y!==o.precision&&ke("WebGLProgram.getParameters:",o.precision,"not supported, using",Y,"instead."));const J=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ie=J!==void 0?J.length:0;let Ae=0;A.morphAttributes.position!==void 0&&(Ae=1),A.morphAttributes.normal!==void 0&&(Ae=2),A.morphAttributes.color!==void 0&&(Ae=3);let Ie,k,he,Se;if(fe){const de=wt[fe];Ie=de.vertexShader,k=de.fragmentShader}else{Ie=o.vertexShader,k=o.fragmentShader;const de=m.getVertexShaderStage(o),We=m.getFragmentShaderStage(o);m.update(o,de,We),he=de.id,Se=We.id}const Re=e.getRenderTarget(),me=e.state.buffers.depth.getReversed(),Ne=O.isInstancedMesh===!0,gt=O.isBatchedMesh===!0,be=!!o.map,qe=!!o.matcap,ze=!!V,ye=ze&&V.isPMREMTexture===!0,ut=!!o.aoMap,at=!!o.lightMap,vt=!!o.bumpMap&&o.wireframe===!1,et=!!o.normalMap,Lt=!!o.displacementMap,ct=!!o.emissiveMap,Tt=!!o.metalnessMap,At=!!o.roughnessMap,Rt=o.anisotropy>0,T=o.clearcoat>0,bt=o.diffuseRoughness>0,$e=o.dispersion>0,je=o.retroreflectivity>0,ce=o.iridescence>0,rt=o.sheen>0,Te=o.transmission>0,Ce=Rt&&!!o.anisotropyMap,u=T&&!!o.clearcoatMap,a=T&&!!o.clearcoatNormalMap,C=T&&!!o.clearcoatRoughnessMap,$=bt&&!!o.diffuseRoughnessMap,z=ce&&!!o.iridescenceMap,te=ce&&!!o.iridescenceThicknessMap,se=rt&&!!o.sheenColorMap,G=rt&&!!o.sheenRoughnessMap,H=!!o.specularMap,ae=!!o.specularColorMap,h=!!o.specularIntensityMap,W=Te&&!!o.transmissionMap,B=Te&&!!o.thicknessMap,re=!!o.gradientMap,ee=!!o.alphaMap,ne=o.alphaTest>0,Me=!!o.alphaHash,De=!!o.extensions;let Q=Ot;o.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(Q=e.toneMapping);const xe=ye?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Le={shaderID:fe,shaderType:o.type,shaderName:o.name,vertexShader:Ie,fragmentShader:k,defines:o.defines,customVertexShaderID:he,customFragmentShaderID:Se,isRawShaderMaterial:o.isRawShaderMaterial===!0,glslVersion:o.glslVersion,precision:Y,batching:gt,batchingColor:gt&&O._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&O.instanceColor!==null,instancingMorph:Ne&&O.morphTexture!==null,outputColorSpace:Re===null?e.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!o.alphaToCoverage,map:be,matcap:qe,envMap:ze,envMapMode:ze&&V.mapping,envMapPMREM:ye,envMapMaxLod:ye?xe.length-1:null,envMapSize:ye?xe[0].width:null,aoMap:ut,lightMap:at,bumpMap:vt,normalMap:et,displacementMap:Lt,emissiveMap:ct,normalMapObjectSpace:et&&o.normalMapType===uo,normalMapTangentSpace:et&&o.normalMapType===Si,packedNormalMap:et&&o.normalMapType===Si&&td(o.normalMap.format),metalnessMap:Tt,roughnessMap:At,anisotropy:Rt,anisotropyMap:Ce,clearcoat:T,clearcoatMap:u,clearcoatNormalMap:a,clearcoatRoughnessMap:C,diffuseRoughness:bt,diffuseRoughnessMap:$,dispersion:$e,retroreflection:je,iridescence:ce,iridescenceMap:z,iridescenceThicknessMap:te,sheen:rt,sheenColorMap:se,sheenRoughnessMap:G,specularMap:H,specularColorMap:ae,specularIntensityMap:h,transmission:Te,transmissionMap:W,thicknessMap:B,gradientMap:re,opaque:o.transparent===!1&&o.blending===Tn&&o.alphaToCoverage===!1,alphaMap:ee,alphaTest:ne,alphaHash:Me,combine:o.combine,mapUv:be&&S(o.map.channel),aoMapUv:ut&&S(o.aoMap.channel),lightMapUv:at&&S(o.lightMap.channel),bumpMapUv:vt&&S(o.bumpMap.channel),normalMapUv:et&&S(o.normalMap.channel),displacementMapUv:Lt&&S(o.displacementMap.channel),emissiveMapUv:ct&&S(o.emissiveMap.channel),metalnessMapUv:Tt&&S(o.metalnessMap.channel),roughnessMapUv:At&&S(o.roughnessMap.channel),anisotropyMapUv:Ce&&S(o.anisotropyMap.channel),clearcoatMapUv:u&&S(o.clearcoatMap.channel),clearcoatNormalMapUv:a&&S(o.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&S(o.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&S(o.diffuseRoughnessMap.channel),iridescenceMapUv:z&&S(o.iridescenceMap.channel),iridescenceThicknessMapUv:te&&S(o.iridescenceThicknessMap.channel),sheenColorMapUv:se&&S(o.sheenColorMap.channel),sheenRoughnessMapUv:G&&S(o.sheenRoughnessMap.channel),specularMapUv:H&&S(o.specularMap.channel),specularColorMapUv:ae&&S(o.specularColorMap.channel),specularIntensityMapUv:h&&S(o.specularIntensityMap.channel),transmissionMapUv:W&&S(o.transmissionMap.channel),thicknessMapUv:B&&S(o.thicknessMap.channel),alphaMapUv:ee&&S(o.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(et||Rt),vertexNormals:!!A.attributes.normal,vertexColors:o.vertexColors,vertexAlphas:o.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!A.attributes.uv&&(be||ee),fog:!!Z,useFog:o.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:o.wireframe===!1&&(o.flatShading===!0||A.attributes.normal===void 0&&et===!1&&(o.isMeshLambertMaterial||o.isMeshPhongMaterial||o.isMeshStandardMaterial||o.isMeshPhysicalMaterial)),sizeAttenuation:o.sizeAttenuation===!0,logarithmicDepthBuffer:U,reversedDepthBuffer:me,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ae,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numLightProbeGrids:X.filter(de=>de.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:o.dithering,shadowMapEnabled:e.shadowMap.enabled&&K.length>0,shadowMapType:e.shadowMap.type,toneMapping:Q,decodeVideoTexture:be&&o.map.isVideoTexture===!0&&nt.getTransfer(o.map.colorSpace)===Ke,decodeVideoTextureEmissive:ct&&o.emissiveMap.isVideoTexture===!0&&nt.getTransfer(o.emissiveMap.colorSpace)===Ke,premultipliedAlpha:o.premultipliedAlpha,doubleSided:o.side===yt,flipSided:o.side===xt,useDepthPacking:o.depthPacking>=0,depthPacking:o.depthPacking||0,index0AttributeName:o.index0AttributeName,extensionClipCullDistance:De&&o.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&o.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:o.customProgramCacheKey()};return Le.vertexUv1s=L.has(1),Le.vertexUv2s=L.has(2),Le.vertexUv3s=L.has(3),L.clear(),Le}function F(o){const p=[];if(o.shaderID?p.push(o.shaderID):(p.push(o.customVertexShaderID),p.push(o.customFragmentShaderID)),o.defines!==void 0)for(const K in o.defines)p.push(K),p.push(o.defines[K]);return o.isRawShaderMaterial===!1&&(d(p,o),c(p,o),p.push(e.outputColorSpace)),p.push(o.customProgramCacheKey),p.join()}function d(o,p){o.push(p.precision),o.push(p.outputColorSpace),o.push(p.envMapMode),o.push(p.envMapPMREM),o.push(p.envMapMaxLod),o.push(p.envMapSize),o.push(p.mapUv),o.push(p.alphaMapUv),o.push(p.lightMapUv),o.push(p.aoMapUv),o.push(p.bumpMapUv),o.push(p.normalMapUv),o.push(p.displacementMapUv),o.push(p.emissiveMapUv),o.push(p.metalnessMapUv),o.push(p.roughnessMapUv),o.push(p.anisotropyMapUv),o.push(p.clearcoatMapUv),o.push(p.clearcoatNormalMapUv),o.push(p.clearcoatRoughnessMapUv),o.push(p.diffuseRoughnessMapUv),o.push(p.iridescenceMapUv),o.push(p.iridescenceThicknessMapUv),o.push(p.sheenColorMapUv),o.push(p.sheenRoughnessMapUv),o.push(p.specularMapUv),o.push(p.specularColorMapUv),o.push(p.specularIntensityMapUv),o.push(p.transmissionMapUv),o.push(p.thicknessMapUv),o.push(p.combine),o.push(p.fogExp2),o.push(p.sizeAttenuation),o.push(p.morphTargetsCount),o.push(p.numSunLights),o.push(p.numDirLights),o.push(p.numPointLights),o.push(p.numSpotLights),o.push(p.numSpotLightMaps),o.push(p.numHemiLights),o.push(p.numRectAreaLights),o.push(p.numSunLightShadows),o.push(p.numDirLightShadows),o.push(p.numPointLightShadows),o.push(p.numSpotLightShadows),o.push(p.numSpotLightShadowsWithMaps),o.push(p.numLightProbes),o.push(p.numLightProbeGrids),o.push(p.shadowMapType),o.push(p.toneMapping),o.push(p.numClippingPlanes),o.push(p.numClipIntersection),o.push(p.depthPacking)}function c(o,p){f.disableAll(),p.instancing&&f.enable(0),p.instancingColor&&f.enable(1),p.instancingMorph&&f.enable(2),p.matcap&&f.enable(3),p.envMap&&f.enable(4),p.normalMapObjectSpace&&f.enable(5),p.normalMapTangentSpace&&f.enable(6),p.clearcoat&&f.enable(7),p.iridescence&&f.enable(8),p.alphaTest&&f.enable(9),p.vertexColors&&f.enable(10),p.vertexAlphas&&f.enable(11),p.vertexUv1s&&f.enable(12),p.vertexUv2s&&f.enable(13),p.vertexUv3s&&f.enable(14),p.vertexTangents&&f.enable(15),p.anisotropy&&f.enable(16),p.alphaHash&&f.enable(17),p.batching&&f.enable(18),p.dispersion&&f.enable(19),p.retroreflection&&f.enable(24),p.diffuseRoughness&&f.enable(25),p.batchingColor&&f.enable(20),p.gradientMap&&f.enable(21),p.packedNormalMap&&f.enable(22),p.vertexNormals&&f.enable(23),o.push(f.mask),f.disableAll(),p.fog&&f.enable(0),p.useFog&&f.enable(1),p.flatShading&&f.enable(2),p.logarithmicDepthBuffer&&f.enable(3),p.reversedDepthBuffer&&f.enable(4),p.skinning&&f.enable(5),p.morphTargets&&f.enable(6),p.morphNormals&&f.enable(7),p.morphColors&&f.enable(8),p.premultipliedAlpha&&f.enable(9),p.shadowMapEnabled&&f.enable(10),p.doubleSided&&f.enable(11),p.flipSided&&f.enable(12),p.useDepthPacking&&f.enable(13),p.dithering&&f.enable(14),p.transmission&&f.enable(15),p.sheen&&f.enable(16),p.opaque&&f.enable(17),p.pointsUvs&&f.enable(18),p.decodeVideoTexture&&f.enable(19),p.decodeVideoTextureEmissive&&f.enable(20),p.alphaToCoverage&&f.enable(21),p.numLightProbeGrids>0&&f.enable(22),p.hasPositionAttribute&&f.enable(23),o.push(f.mask)}function v(o){const p=g[o.type];let K;if(p){const I=wt[p];K=fo.clone(I.uniforms)}else K=o.uniforms;return K}function N(o,p){let K=w.get(p);return K!==void 0?++K.usedTimes:(K=new jf(e,p,o,l),R.push(K),w.set(p,K)),K}function x(o){if(--o.usedTimes===0){const p=R.indexOf(o);R[p]=R[R.length-1],R.pop(),w.delete(o.cacheKey),o.destroy()}}function P(o){m.remove(o)}function E(){m.dispose()}return{getParameters:M,getProgramCacheKey:F,getUniforms:v,acquireProgram:N,releaseProgram:x,releaseShaderCache:P,programs:R,dispose:E}}function id(){let e=new WeakMap;function n(f){return e.has(f)}function t(f){let m=e.get(f);return m===void 0&&(m={},e.set(f,m)),m}function i(f){e.delete(f)}function l(f,m,L){e.get(f)[m]=L}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:l,dispose:s}}function ad(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function ga(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function va(){const e=[];let n=0;const t=[],i=[],l=[];function s(){n=0,t.length=0,i.length=0,l.length=0}function f(g){let S=0;return g.isInstancedMesh&&(S+=2),g.isSkinnedMesh&&(S+=1),S}function m(g,S,M,F,d,c){let v=e[n];return v===void 0?(v={id:g.id,object:g,geometry:S,material:M,materialVariant:f(g),groupOrder:F,renderOrder:g.renderOrder,z:d,group:c},e[n]=v):(v.id=g.id,v.object=g,v.geometry=S,v.material=M,v.materialVariant=f(g),v.groupOrder=F,v.renderOrder=g.renderOrder,v.z=d,v.group=c),n++,v}function L(g,S,M,F,d,c,v){v.reversedDepth===!0&&(d=-d);const N=m(g,S,M,F,d,c);M.transmission>0?i.push(N):M.transparent===!0?l.push(N):t.push(N)}function R(g,S,M,F,d,c){const v=m(g,S,M,F,d,c);M.transmission>0?i.unshift(v):M.transparent===!0?l.unshift(v):t.unshift(v)}function w(g,S){t.length>1&&t.sort(g||ad),i.length>1&&i.sort(S||ga),l.length>1&&l.sort(S||ga)}function U(){for(let g=n,S=e.length;g<S;g++){const M=e[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:l,init:s,push:L,unshift:R,finish:U,sort:w}}function rd(){let e=new WeakMap;function n(i,l){const s=e.get(i);let f;return s===void 0?(f=new va,e.set(i,[f])):l>=s.length?(f=new va,s.push(f)):f=s[l],f}function t(){e=new WeakMap}return{get:n,dispose:t}}function od(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new Ue,color:new Je};break;case"SpotLight":t={position:new Ue,direction:new Ue,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ue,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ue,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new Ue,halfWidth:new Ue,halfHeight:new Ue};break}return e[n.id]=t,t}}}function sd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let ld=0;function cd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function fd(e){const n=new od,t=sd(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let R=0;R<9;R++)i.probe.push(new Ue);const l=new Ue,s=new en,f=new en;function m(R){let w=0,U=0,g=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let S=0,M=0,F=0,d=0,c=0,v=0,N=0,x=0,P=0,E=0,o=0,p=0,K=0,I=0;R.sort(cd);for(let X=0,Z=R.length;X<Z;X++){const A=R[X],j=A.color,q=A.intensity,V=A.distance;let fe=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===nn?fe=A.shadow.map.texture:fe=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)w+=j.r*q,U+=j.g*q,g+=j.b*q;else if(A.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(A.sh.coefficients[Y],q);I++}else if(A.isSunLight){const Y=n.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const J=A.shadow,ie=t.get(A);ie.shadowIntensity=J.intensity,ie.shadowBias=J.bias,ie.shadowNormalBias=J.normalBias,ie.shadowRadius=J.radius,ie.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[M]=ie,i.sunShadowMap[M]=fe;const Ae=J.getViewportCount();for(let Ie=0;Ie<Ae;Ie++)i.sunShadowMatrix[F+Ie]=J.getMatrix(Ie),i.sunShadowCascade[F+Ie]=J._cascadeData[Ie];F+=Ae,M++}i.sun[S]=Y,S++}else if(A.isDirectionalLight){const Y=n.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const J=A.shadow,ie=t.get(A);ie.shadowIntensity=J.intensity,ie.shadowBias=J.bias,ie.shadowNormalBias=J.normalBias,ie.shadowRadius=J.radius,ie.shadowMapSize=J.mapSize,i.directionalShadow[d]=ie,i.directionalShadowMap[d]=fe,i.directionalShadowMatrix[d]=A.shadow.matrix,P++}i.directional[d]=Y,d++}else if(A.isSpotLight){const Y=n.get(A);Y.position.setFromMatrixPosition(A.matrixWorld),Y.color.copy(j).multiplyScalar(q),Y.distance=V,Y.coneCos=Math.cos(A.angle),Y.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),Y.decay=A.decay,i.spot[v]=Y;const J=A.shadow;if(A.map&&(i.spotLightMap[p]=A.map,p++,J.updateMatrices(A),A.castShadow&&K++),i.spotLightMatrix[v]=J.matrix,A.castShadow){const ie=t.get(A);ie.shadowIntensity=J.intensity,ie.shadowBias=J.bias,ie.shadowNormalBias=J.normalBias,ie.shadowRadius=J.radius,ie.shadowMapSize=J.mapSize,i.spotShadow[v]=ie,i.spotShadowMap[v]=fe,o++}v++}else if(A.isRectAreaLight){const Y=n.get(A);Y.color.copy(j).multiplyScalar(q),Y.halfWidth.set(A.width*.5,0,0),Y.halfHeight.set(0,A.height*.5,0),i.rectArea[N]=Y,N++}else if(A.isPointLight){const Y=n.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity),Y.distance=A.distance,Y.decay=A.decay,A.castShadow){const J=A.shadow,ie=t.get(A);ie.shadowIntensity=J.intensity,ie.shadowBias=J.bias,ie.shadowNormalBias=J.normalBias,ie.shadowRadius=J.radius,ie.shadowMapSize=J.mapSize,ie.shadowCameraNear=J.camera.near,ie.shadowCameraFar=J.camera.far,i.pointShadow[c]=ie,i.pointShadowMap[c]=fe,i.pointShadowMatrix[c]=A.shadow.matrix,E++}i.point[c]=Y,c++}else if(A.isHemisphereLight){const Y=n.get(A);Y.skyColor.copy(A.color).multiplyScalar(q),Y.groundColor.copy(A.groundColor).multiplyScalar(q),i.hemi[x]=Y,x++}}N>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=w,i.ambient[1]=U,i.ambient[2]=g;const O=i.hash;(O.sunLength!==S||O.directionalLength!==d||O.pointLength!==c||O.spotLength!==v||O.rectAreaLength!==N||O.hemiLength!==x||O.numSunShadows!==M||O.numDirectionalShadows!==P||O.numPointShadows!==E||O.numSpotShadows!==o||O.numSpotMaps!==p||O.numLightProbes!==I)&&(i.sun.length=S,i.directional.length=d,i.spot.length=v,i.rectArea.length=N,i.point.length=c,i.hemi.length=x,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=F,i.sunShadowCascade.length=F,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=o,i.spotShadowMap.length=o,i.spotLightMatrix.length=o+p-K,i.spotLightMap.length=p,i.numSpotLightShadowsWithMaps=K,i.numLightProbes=I,O.sunLength=S,O.directionalLength=d,O.pointLength=c,O.spotLength=v,O.rectAreaLength=N,O.hemiLength=x,O.numSunShadows=M,O.numDirectionalShadows=P,O.numPointShadows=E,O.numSpotShadows=o,O.numSpotMaps=p,O.numLightProbes=I,i.version=ld++)}function L(R,w){let U=0,g=0,S=0,M=0,F=0,d=0;const c=w.matrixWorldInverse;for(let v=0,N=R.length;v<N;v++){const x=R[v];if(x.isSunLight){const P=i.sun[U];P.direction.setFromMatrixPosition(x.matrixWorld),P.direction.transformDirection(c),U++}else if(x.isDirectionalLight){const P=i.directional[g];P.direction.setFromMatrixPosition(x.matrixWorld),l.setFromMatrixPosition(x.target.matrixWorld),P.direction.sub(l),P.direction.transformDirection(c),g++}else if(x.isSpotLight){const P=i.spot[M];P.position.setFromMatrixPosition(x.matrixWorld),P.position.applyMatrix4(c),P.direction.setFromMatrixPosition(x.matrixWorld),l.setFromMatrixPosition(x.target.matrixWorld),P.direction.sub(l),P.direction.transformDirection(c),M++}else if(x.isRectAreaLight){const P=i.rectArea[F];P.position.setFromMatrixPosition(x.matrixWorld),P.position.applyMatrix4(c),f.identity(),s.copy(x.matrixWorld),s.premultiply(c),f.extractRotation(s),P.halfWidth.set(x.width*.5,0,0),P.halfHeight.set(0,x.height*.5,0),P.halfWidth.applyMatrix4(f),P.halfHeight.applyMatrix4(f),F++}else if(x.isPointLight){const P=i.point[S];P.position.setFromMatrixPosition(x.matrixWorld),P.position.applyMatrix4(c),S++}else if(x.isHemisphereLight){const P=i.hemi[d];P.direction.setFromMatrixPosition(x.matrixWorld),P.direction.transformDirection(c),d++}}}return{setup:m,setupView:L,state:i}}function Sa(e){const n=new fd(e),t=[],i=[],l=[];function s(U){w.camera=U,t.length=0,i.length=0,l.length=0}function f(U){U.isLightProbeGrid?l.push(U):t.push(U)}function m(U){i.push(U)}function L(){n.setup(t),l.sort((U,g)=>U.priority-g.priority||U.id-g.id)}function R(U){n.setupView(t,U)}const w={lightsArray:t,shadowsArray:i,lightProbeGridArray:l,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:w,setupLights:L,setupLightsView:R,pushLight:f,pushShadow:m}}function dd(e){let n=new WeakMap;function t(l,s=0){const f=n.get(l);let m;return f===void 0?(m=new Sa(e),n.set(l,[m])):s>=f.length?(m=new Sa(e),f.push(m)):m=f[s],m}function i(){n=new WeakMap}return{get:t,dispose:i}}const ud=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pd=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hd=[new Ue(1,0,0),new Ue(-1,0,0),new Ue(0,1,0),new Ue(0,-1,0),new Ue(0,0,1),new Ue(0,0,-1)],md=[new Ue(0,-1,0),new Ue(0,-1,0),new Ue(0,0,1),new Ue(0,0,-1),new Ue(0,-1,0),new Ue(0,-1,0)],Ea=new en,ln=new Ue,Wn=new Ue;function _d(e,n,t){let i=new Aa;const l=new Ze,s=new Ze,f=new Mt,m=new zr,L=new Xr,R={},w=t.maxTextureSize,U={[dn]:xt,[xt]:dn,[yt]:yt},g=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:ud,fragmentShader:pd}),S=g.clone();S.defines.HORIZONTAL_PASS=1;const M=new $n;M.setAttribute("position",new La(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const F=new qt(M,g),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xn;let c=this.type;this.render=function(E,o,p){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;this.type===Yr&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xn);const K=e.getRenderTarget(),I=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),X=e.state;X.setBlending(Qt),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const Z=c!==this.type;Z&&o.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(j=>j.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,j=E.length;A<j;A++){const q=E[A],V=q.shadow;if(V===void 0){ke("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;l.copy(V.mapSize);const fe=V.getFrameExtents();l.multiply(fe),s.copy(V.mapSize),(l.x>w||l.y>w)&&(l.x>w&&(s.x=Math.floor(w/fe.x),l.x=s.x*fe.x,V.mapSize.x=s.x),l.y>w&&(s.y=Math.floor(w/fe.y),l.y=s.y*fe.y,V.mapSize.y=s.y));const Y=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||Z===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===cn){if(q.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Nt(l.x,l.y,{format:nn,type:Ft,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new un(l.x,l.y,Ht),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=pn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Yt,V.map.depthTexture.magFilter=Yt}else q.isPointLight?(V.map=new Qn(l.x),V.map.depthTexture=new Da(l.x,Zt)):(V.map=new Nt(l.x,l.y),V.map.depthTexture=new un(l.x,l.y,Zt)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=pn,this.type===xn?(V.map.depthTexture.compareFunction=Y?Ra:ba,V.map.depthTexture.minFilter=Pt,V.map.depthTexture.magFilter=Pt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Yt,V.map.depthTexture.magFilter=Yt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==l.x||V.map.height!==l.y)&&V.map.setSize(l.x,l.y);const J=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,p);const ie=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:p.layers;for(let Ae=0;Ae<J;Ae++){const Ie=V.getCamera(Ae);if(q.isPointLight){const k=V.camera,he=V.matrix,Se=q.distance||k.far;Se!==k.far&&(k.far=Se,k.updateProjectionMatrix()),ln.setFromMatrixPosition(q.matrixWorld),k.position.copy(ln),Wn.copy(k.position),Wn.add(hd[Ae]),k.up.copy(md[Ae]),k.lookAt(Wn),k.updateMatrixWorld(),he.makeTranslation(-ln.x,-ln.y,-ln.z),Ea.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Ea,k.coordinateSystem,k.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Ae),e.clear();else{Ae===0&&(e.setRenderTarget(V.map),e.clear());const k=V.getViewport(Ae);f.set(s.x*k.x,s.y*k.y,s.x*k.z,s.y*k.w),X.viewport(f)}i=V.getFrustum(Ae),x(o,p,Ie,q,ie,this.type)}V.isPointLightShadow!==!0&&this.type===cn&&v(V,p),V.needsUpdate=!1}c=this.type,d.needsUpdate=!1,e.setRenderTarget(K,I,O)};function v(E,o){const p=n.update(F);g.defines.VSM_SAMPLES!==E.blurSamples&&(g.defines.VSM_SAMPLES=E.blurSamples,S.defines.VSM_SAMPLES=E.blurSamples,g.needsUpdate=!0,S.needsUpdate=!0),E.mapPass===null?E.mapPass=new Nt(l.x,l.y,{format:nn,type:Ft}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),g.uniforms.shadow_pass.value=E.map.depthTexture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(o,null,p,g,F,null),S.uniforms.shadow_pass.value=E.mapPass.texture,S.uniforms.resolution.value.set(E.map.width,E.map.height),S.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(o,null,p,S,F,null)}function N(E,o,p,K){let I=null;const O=p.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)I=O;else if(I=p.isPointLight===!0?L:m,e.localClippingEnabled&&o.clipShadows===!0&&Array.isArray(o.clippingPlanes)&&o.clippingPlanes.length!==0||o.displacementMap&&o.displacementScale!==0||o.alphaMap&&o.alphaTest>0||o.map&&o.alphaTest>0||o.alphaToCoverage===!0){const X=I.uuid,Z=o.uuid;let A=R[X];A===void 0&&(A={},R[X]=A);let j=A[Z];j===void 0&&(j=I.clone(),A[Z]=j,o.addEventListener("dispose",P)),I=j}if(I.visible=o.visible,I.wireframe=o.wireframe,K===cn?I.side=o.shadowSide!==null?o.shadowSide:o.side:I.side=o.shadowSide!==null?o.shadowSide:U[o.side],I.alphaMap=o.alphaMap,I.alphaTest=o.alphaToCoverage===!0?.5:o.alphaTest,I.map=o.map,I.clipShadows=o.clipShadows,I.clippingPlanes=o.clippingPlanes,I.clipIntersection=o.clipIntersection,I.displacementMap=o.displacementMap,I.displacementScale=o.displacementScale,I.displacementBias=o.displacementBias,I.wireframeLinewidth=o.wireframeLinewidth,I.linewidth=o.linewidth,p.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const X=e.properties.get(I);X.light=p}return I}function x(E,o,p,K,I,O){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===cn)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,E.matrixWorld);const A=n.update(E),j=E.material;if(Array.isArray(j)){const q=A.groups;for(let V=0,fe=q.length;V<fe;V++){const Y=q[V],J=j[Y.materialIndex];if(J&&J.visible){const ie=N(E,J,K,O);E.onBeforeShadow(e,E,o,p,A,ie,Y),e.renderBufferDirect(p,null,A,ie,E,Y),E.onAfterShadow(e,E,o,p,A,ie,Y)}}}else if(j.visible){const q=N(E,j,K,O);E.onBeforeShadow(e,E,o,p,A,q,null),e.renderBufferDirect(p,null,A,q,E,null),E.onAfterShadow(e,E,o,p,A,q,null)}}const Z=E.children;for(let A=0,j=Z.length;A<j;A++)x(Z[A],o,p,K,I,O)}function P(E){E.target.removeEventListener("dispose",P);for(const p in R){const K=R[p],I=E.target.uuid;I in K&&(K[I].dispose(),delete K[I])}}}function gd(e,n){function t(){let h=!1;const W=new Mt;let B=null;const re=new Mt(0,0,0,0);return{setMask:function(ee){B!==ee&&!h&&(e.colorMask(ee,ee,ee,ee),B=ee)},setLocked:function(ee){h=ee},setClear:function(ee,ne,Me,De,Q){Q===!0&&(ee*=De,ne*=De,Me*=De),W.set(ee,ne,Me,De),re.equals(W)===!1&&(e.clearColor(ee,ne,Me,De),re.copy(W))},reset:function(){h=!1,B=null,re.set(-1,0,0,0)}}}function i(){let h=!1,W=!1,B=null,re=null,ee=null;return{setReversed:function(ne){if(W!==ne){const Me=n.get("EXT_clip_control");ne?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),W=ne;const De=ee;ee=null,this.setClear(De)}},getReversed:function(){return W},setTest:function(ne){ne?me(e.DEPTH_TEST):Ne(e.DEPTH_TEST)},setMask:function(ne){B!==ne&&!h&&(e.depthMask(ne),B=ne)},setFunc:function(ne){if(W&&(ne=Do[ne]),re!==ne){switch(ne){case oo:e.depthFunc(e.NEVER);break;case ro:e.depthFunc(e.ALWAYS);break;case ao:e.depthFunc(e.LESS);break;case pi:e.depthFunc(e.LEQUAL);break;case io:e.depthFunc(e.EQUAL);break;case no:e.depthFunc(e.GEQUAL);break;case to:e.depthFunc(e.GREATER);break;case eo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}re=ne}},setLocked:function(ne){h=ne},setClear:function(ne){ee!==ne&&(ee=ne,W&&(ne=1-ne),e.clearDepth(ne))},reset:function(){h=!1,B=null,re=null,ee=null,W=!1}}}function l(){let h=!1,W=null,B=null,re=null,ee=null,ne=null,Me=null,De=null,Q=null;return{setTest:function(xe){h||(xe?me(e.STENCIL_TEST):Ne(e.STENCIL_TEST))},setMask:function(xe){W!==xe&&!h&&(e.stencilMask(xe),W=xe)},setFunc:function(xe,Le,de){(B!==xe||re!==Le||ee!==de)&&(e.stencilFunc(xe,Le,de),B=xe,re=Le,ee=de)},setOp:function(xe,Le,de){(ne!==xe||Me!==Le||De!==de)&&(e.stencilOp(xe,Le,de),ne=xe,Me=Le,De=de)},setLocked:function(xe){h=xe},setClear:function(xe){Q!==xe&&(e.clearStencil(xe),Q=xe)},reset:function(){h=!1,W=null,B=null,re=null,ee=null,ne=null,Me=null,De=null,Q=null}}}const s=new t,f=new i,m=new l;let L={};const R=new WeakMap;let w={},U={},g={},S=new WeakMap,M=[],F=null,d=!1,c=null,v=null,N=null,x=null,P=null,E=null,o=null,p=new Je(0,0,0),K=0,I=!1,O=null,X=null,Z=null,A=null,j=null;const q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,fe=0;const Y=e.getParameter(e.VERSION);Y.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=fe>=1):Y.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=fe>=2);let J=null,ie={};const Ae=e.getParameter(e.SCISSOR_BOX),Ie=e.getParameter(e.VIEWPORT),k=new Mt().fromArray(Ae),he=new Mt().fromArray(Ie);function Se(h,W,B,re){const ee=new Uint8Array(4),ne=e.createTexture();e.bindTexture(h,ne),e.texParameteri(h,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(h,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Me=0;Me<B;Me++)h===e.TEXTURE_3D||h===e.TEXTURE_2D_ARRAY?e.texImage3D(W,0,e.RGBA,1,1,re,0,e.RGBA,e.UNSIGNED_BYTE,ee):e.texImage2D(W+Me,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ee);return ne}const Re={};Re[e.TEXTURE_2D]=Se(e.TEXTURE_2D,e.TEXTURE_2D,1),Re[e.TEXTURE_CUBE_MAP]=Se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[e.TEXTURE_2D_ARRAY]=Se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Re[e.TEXTURE_3D]=Se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),f.setClear(1),m.setClear(0),me(e.DEPTH_TEST),f.setFunc(pi),vt(!1),et(mi),me(e.CULL_FACE),ut(Qt);function me(h){w[h]!==!0&&(e.enable(h),w[h]=!0)}function Ne(h){w[h]!==!1&&(e.disable(h),w[h]=!1)}function gt(h,W){return g[h]!==W?(e.bindFramebuffer(h,W),g[h]=W,h===e.DRAW_FRAMEBUFFER&&(g[e.FRAMEBUFFER]=W),h===e.FRAMEBUFFER&&(g[e.DRAW_FRAMEBUFFER]=W),!0):!1}function be(h,W){let B=M,re=!1;if(h){B=S.get(W),B===void 0&&(B=[],S.set(W,B));const ee=h.textures;if(B.length!==ee.length||B[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,Me=ee.length;ne<Me;ne++)B[ne]=e.COLOR_ATTACHMENT0+ne;B.length=ee.length,re=!0}}else B[0]!==e.BACK&&(B[0]=e.BACK,re=!0);re&&e.drawBuffers(B)}function qe(h){return F!==h?(e.useProgram(h),F=h,!0):!1}const ze={[sn]:e.FUNC_ADD,[Er]:e.FUNC_SUBTRACT,[Sr]:e.FUNC_REVERSE_SUBTRACT};ze[wo]=e.MIN,ze[Uo]=e.MAX;const ye={[yr]:e.ZERO,[Ir]:e.ONE,[Nr]:e.SRC_COLOR,[Ur]:e.SRC_ALPHA,[wr]:e.SRC_ALPHA_SATURATE,[Dr]:e.DST_COLOR,[Lr]:e.DST_ALPHA,[Pr]:e.ONE_MINUS_SRC_COLOR,[Cr]:e.ONE_MINUS_SRC_ALPHA,[br]:e.ONE_MINUS_DST_COLOR,[Rr]:e.ONE_MINUS_DST_ALPHA,[Ar]:e.CONSTANT_COLOR,[Tr]:e.ONE_MINUS_CONSTANT_COLOR,[xr]:e.CONSTANT_ALPHA,[Mr]:e.ONE_MINUS_CONSTANT_ALPHA};function ut(h,W,B,re,ee,ne,Me,De,Q,xe){if(h===Qt){d===!0&&(Ne(e.BLEND),d=!1);return}if(d===!1&&(me(e.BLEND),d=!0),h!==co){if(h!==c||xe!==I){if((v!==sn||P!==sn)&&(e.blendEquation(e.FUNC_ADD),v=sn,P=sn),xe)switch(h){case Tn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case vi:e.blendFunc(e.ONE,e.ONE);break;case gi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case _i:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Qe("WebGLState: Invalid blending: ",h);break}else switch(h){case Tn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case vi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case gi:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _i:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",h);break}N=null,x=null,E=null,o=null,p.set(0,0,0),K=0,c=h,I=xe}return}ee=ee||W,ne=ne||B,Me=Me||re,(W!==v||ee!==P)&&(e.blendEquationSeparate(ze[W],ze[ee]),v=W,P=ee),(B!==N||re!==x||ne!==E||Me!==o)&&(e.blendFuncSeparate(ye[B],ye[re],ye[ne],ye[Me]),N=B,x=re,E=ne,o=Me),(De.equals(p)===!1||Q!==K)&&(e.blendColor(De.r,De.g,De.b,Q),p.copy(De),K=Q),c=h,I=!1}function at(h,W){h.side===yt?Ne(e.CULL_FACE):me(e.CULL_FACE);let B=h.side===xt;W&&(B=!B),vt(B),h.blending===Tn&&h.transparent===!1?ut(Qt):ut(h.blending,h.blendEquation,h.blendSrc,h.blendDst,h.blendEquationAlpha,h.blendSrcAlpha,h.blendDstAlpha,h.blendColor,h.blendAlpha,h.premultipliedAlpha),f.setFunc(h.depthFunc),f.setTest(h.depthTest),f.setMask(h.depthWrite),s.setMask(h.colorWrite);const re=h.stencilWrite;m.setTest(re),re&&(m.setMask(h.stencilWriteMask),m.setFunc(h.stencilFunc,h.stencilRef,h.stencilFuncMask),m.setOp(h.stencilFail,h.stencilZFail,h.stencilZPass)),ct(h.polygonOffset,h.polygonOffsetFactor,h.polygonOffsetUnits),h.alphaToCoverage===!0?me(e.SAMPLE_ALPHA_TO_COVERAGE):Ne(e.SAMPLE_ALPHA_TO_COVERAGE)}function vt(h){O!==h&&(h?e.frontFace(e.CW):e.frontFace(e.CCW),O=h)}function et(h){h!==so?(me(e.CULL_FACE),h!==X&&(h===mi?e.cullFace(e.BACK):h===lo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ne(e.CULL_FACE),X=h}function Lt(h){h!==Z&&(V&&e.lineWidth(h),Z=h)}function ct(h,W,B){h?(me(e.POLYGON_OFFSET_FILL),(A!==W||j!==B)&&(A=W,j=B,f.getReversed()&&(W=-W,B=-B),e.polygonOffset(W,B))):Ne(e.POLYGON_OFFSET_FILL)}function Tt(h){h?me(e.SCISSOR_TEST):Ne(e.SCISSOR_TEST)}function At(h){h===void 0&&(h=e.TEXTURE0+q-1),J!==h&&(e.activeTexture(h),J=h)}function Rt(h,W,B){B===void 0&&(J===null?B=e.TEXTURE0+q-1:B=J);let re=ie[B];re===void 0&&(re={type:void 0,texture:void 0},ie[B]=re),(re.type!==h||re.texture!==W)&&(J!==B&&(e.activeTexture(B),J=B),e.bindTexture(h,W||Re[h]),re.type=h,re.texture=W)}function T(){const h=ie[J];h!==void 0&&h.type!==void 0&&(e.bindTexture(h.type,null),h.type=void 0,h.texture=void 0)}function bt(){try{e.compressedTexImage2D(...arguments)}catch(h){Qe("WebGLState:",h)}}function $e(){try{e.compressedTexImage3D(...arguments)}catch(h){Qe("WebGLState:",h)}}function je(){try{e.texSubImage2D(...arguments)}catch(h){Qe("WebGLState:",h)}}function ce(){try{e.texSubImage3D(...arguments)}catch(h){Qe("WebGLState:",h)}}function rt(){try{e.compressedTexSubImage2D(...arguments)}catch(h){Qe("WebGLState:",h)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(h){Qe("WebGLState:",h)}}function Ce(){try{e.texStorage2D(...arguments)}catch(h){Qe("WebGLState:",h)}}function u(){try{e.texStorage3D(...arguments)}catch(h){Qe("WebGLState:",h)}}function a(){try{e.texImage2D(...arguments)}catch(h){Qe("WebGLState:",h)}}function C(){try{e.texImage3D(...arguments)}catch(h){Qe("WebGLState:",h)}}function $(h){return U[h]!==void 0?U[h]:e.getParameter(h)}function z(h,W){U[h]!==W&&(e.pixelStorei(h,W),U[h]=W)}function te(h){k.equals(h)===!1&&(e.scissor(h.x,h.y,h.z,h.w),k.copy(h))}function se(h){he.equals(h)===!1&&(e.viewport(h.x,h.y,h.z,h.w),he.copy(h))}function G(h,W){let B=R.get(W);B===void 0&&(B=new WeakMap,R.set(W,B));let re=B.get(h);re===void 0&&(re=e.getUniformBlockIndex(W,h.name),e.uniformBlockBinding(W,re,re),B.set(h,re))}function H(h,W,B){const ee=R.get(W).get(h);L[ee]!==B&&(e.bindBufferBase(e.UNIFORM_BUFFER,ee,B),L[ee]=B)}function ae(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),f.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),w={},U={},J=null,ie={},g={},L={},S=new WeakMap,M=[],F=null,d=!1,c=null,v=null,N=null,x=null,P=null,E=null,o=null,p=new Je(0,0,0),K=0,I=!1,O=null,X=null,Z=null,A=null,j=null,k.set(0,0,e.canvas.width,e.canvas.height),he.set(0,0,e.canvas.width,e.canvas.height),s.reset(),f.reset(),m.reset()}return{buffers:{color:s,depth:f,stencil:m},enable:me,disable:Ne,bindFramebuffer:gt,drawBuffers:be,useProgram:qe,setBlending:ut,setMaterial:at,setFlipSided:vt,setCullFace:et,setLineWidth:Lt,setPolygonOffset:ct,setScissorTest:Tt,activeTexture:At,bindTexture:Rt,unbindTexture:T,compressedTexImage2D:bt,compressedTexImage3D:$e,texImage2D:a,texImage3D:C,pixelStorei:z,getParameter:$,updateUBOMapping:G,uniformBlockBinding:H,texStorage2D:Ce,texStorage3D:u,texSubImage2D:je,texSubImage3D:ce,compressedTexSubImage2D:rt,compressedTexSubImage3D:Te,scissor:te,viewport:se,reset:ae}}function vd(e,n,t,i,l,s,f){const m=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,L=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),R=new Ze,w=new WeakMap,U=new Set;let g;const S=new WeakMap,M=new Set,F=new FinalizationRegistry(u=>M.delete(u));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(u,a){return d?new OffscreenCanvas(u,a):Ao("canvas")}function v(u,a,C){let $=1;const z=Ce(u);if((z.width>C||z.height>C)&&($=C/Math.max(z.width,z.height)),$<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){const te=Math.floor($*z.width),se=Math.floor($*z.height);g===void 0&&(g=c(te,se));const G=a?c(te,se):g;return G.width=te,G.height=se,G.getContext("2d").drawImage(u,0,0,te,se),ke("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+te+"x"+se+")."),G}else return"data"in u&&ke("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),u;return u}function N(u){return u.generateMipmaps}function x(u){e.generateMipmap(u)}function P(u){return u.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?e.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(u,a,C,$,z,te=!1){if(u!==null){if(e[u]!==void 0)return e[u];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let se;$&&(se=n.get("EXT_texture_norm16"),se||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=a;if(a===e.RED&&(C===e.FLOAT&&(G=e.R32F),C===e.HALF_FLOAT&&(G=e.R16F),C===e.UNSIGNED_BYTE&&(G=e.R8),C===e.UNSIGNED_SHORT&&se&&(G=se.R16_EXT),C===e.SHORT&&se&&(G=se.R16_SNORM_EXT)),a===e.RED_INTEGER&&(C===e.UNSIGNED_BYTE&&(G=e.R8UI),C===e.UNSIGNED_SHORT&&(G=e.R16UI),C===e.UNSIGNED_INT&&(G=e.R32UI),C===e.BYTE&&(G=e.R8I),C===e.SHORT&&(G=e.R16I),C===e.INT&&(G=e.R32I)),a===e.RG&&(C===e.FLOAT&&(G=e.RG32F),C===e.HALF_FLOAT&&(G=e.RG16F),C===e.UNSIGNED_BYTE&&(G=e.RG8),C===e.UNSIGNED_SHORT&&se&&(G=se.RG16_EXT),C===e.SHORT&&se&&(G=se.RG16_SNORM_EXT)),a===e.RG_INTEGER&&(C===e.UNSIGNED_BYTE&&(G=e.RG8UI),C===e.UNSIGNED_SHORT&&(G=e.RG16UI),C===e.UNSIGNED_INT&&(G=e.RG32UI),C===e.BYTE&&(G=e.RG8I),C===e.SHORT&&(G=e.RG16I),C===e.INT&&(G=e.RG32I)),a===e.RGB_INTEGER&&(C===e.UNSIGNED_BYTE&&(G=e.RGB8UI),C===e.UNSIGNED_SHORT&&(G=e.RGB16UI),C===e.UNSIGNED_INT&&(G=e.RGB32UI),C===e.BYTE&&(G=e.RGB8I),C===e.SHORT&&(G=e.RGB16I),C===e.INT&&(G=e.RGB32I)),a===e.RGBA_INTEGER&&(C===e.UNSIGNED_BYTE&&(G=e.RGBA8UI),C===e.UNSIGNED_SHORT&&(G=e.RGBA16UI),C===e.UNSIGNED_INT&&(G=e.RGBA32UI),C===e.BYTE&&(G=e.RGBA8I),C===e.SHORT&&(G=e.RGBA16I),C===e.INT&&(G=e.RGBA32I)),a===e.RGB&&(C===e.UNSIGNED_SHORT&&se&&(G=se.RGB16_EXT),C===e.SHORT&&se&&(G=se.RGB16_SNORM_EXT),C===e.UNSIGNED_INT_5_9_9_9_REV&&(G=e.RGB9_E5),C===e.UNSIGNED_INT_10F_11F_11F_REV&&(G=e.R11F_G11F_B10F)),a===e.RGBA){const H=te?Wa:nt.getTransfer(z);C===e.FLOAT&&(G=e.RGBA32F),C===e.HALF_FLOAT&&(G=e.RGBA16F),C===e.UNSIGNED_BYTE&&(G=H===Ke?e.SRGB8_ALPHA8:e.RGBA8),C===e.UNSIGNED_SHORT&&se&&(G=se.RGBA16_EXT),C===e.SHORT&&se&&(G=se.RGBA16_SNORM_EXT),C===e.UNSIGNED_SHORT_4_4_4_4&&(G=e.RGBA4),C===e.UNSIGNED_SHORT_5_5_5_1&&(G=e.RGB5_A1)}return(G===e.R16F||G===e.R32F||G===e.RG16F||G===e.RG32F||G===e.RGBA16F||G===e.RGBA32F)&&n.get("EXT_color_buffer_float"),G}function o(u,a){let C;return u?a===null||a===Zt||a===an?C=e.DEPTH24_STENCIL8:a===Ht?C=e.DEPTH32F_STENCIL8:a===Rn&&(C=e.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):a===null||a===Zt||a===an?C=e.DEPTH_COMPONENT24:a===Ht?C=e.DEPTH_COMPONENT32F:a===Rn&&(C=e.DEPTH_COMPONENT16),C}function p(u,a){return N(u)===!0||u.isFramebufferTexture&&u.minFilter!==Yt&&u.minFilter!==Pt?Math.log2(Math.max(a.width,a.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?a.mipmaps.length:1}function K(u){const a=new WeakRef(u);i.get(u).__ref=a,M.add(a),F.register(u,a,a)}function I(u){const a=i.get(u).__ref;a!==void 0&&(M.delete(a),F.unregister(a))}function O(u){Z(u.target)}function X(u){A(u.target)}function Z(u){u.removeEventListener("dispose",O),I(u),q(u),u.isVideoTexture&&w.delete(u),u.isHTMLTexture&&U.delete(u)}function A(u){u.removeEventListener("dispose",X),I(u),fe(u)}function j(){for(const u of M){const a=u.deref();a!==void 0&&(a.isRenderTarget===!0?A(a):Z(a))}M.clear(),U.clear()}function q(u){const a=i.get(u);if(a.__webglInit===void 0)return;const C=u.source,$=S.get(C);if($){const z=$[a.__cacheKey];z.usedTimes--,z.usedTimes===0&&V(u),Object.keys($).length===0&&S.delete(C)}i.remove(u)}function V(u){const a=i.get(u);e.deleteTexture(a.__webglTexture);const C=u.source,$=S.get(C);delete $[a.__cacheKey],f.memory.textures--}function fe(u){const a=i.get(u);a.__depthDisposeCallback&&a.__depthDisposeCallback();const C=u.depthTexture;if(C&&C.renderTarget===u&&Z(C),u.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(a.__webglFramebuffer[z]))for(let te=0;te<a.__webglFramebuffer[z].length;te++)e.deleteFramebuffer(a.__webglFramebuffer[z][te]);else e.deleteFramebuffer(a.__webglFramebuffer[z]);a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer[z])}else{if(Array.isArray(a.__webglFramebuffer))for(let z=0;z<a.__webglFramebuffer.length;z++)e.deleteFramebuffer(a.__webglFramebuffer[z]);else e.deleteFramebuffer(a.__webglFramebuffer);if(a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer),a.__webglMultisampledFramebuffer&&e.deleteFramebuffer(a.__webglMultisampledFramebuffer),a.__webglColorRenderbuffer)for(let z=0;z<a.__webglColorRenderbuffer.length;z++)a.__webglColorRenderbuffer[z]&&e.deleteRenderbuffer(a.__webglColorRenderbuffer[z]);a.__webglDepthRenderbuffer&&e.deleteRenderbuffer(a.__webglDepthRenderbuffer)}const $=u.textures;for(let z=0,te=$.length;z<te;z++){const se=i.get($[z]);se.__webglTexture&&(e.deleteTexture(se.__webglTexture),f.memory.textures--),i.remove($[z])}i.remove(u)}let Y=0;function J(){Y=0}function ie(){return Y}function Ae(u){Y=u}function Ie(){const u=Y;return u>=l.maxTextures&&ke("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+l.maxTextures),Y+=1,u}function k(u){const a=[];return a.push(u.wrapS),a.push(u.wrapT),a.push(u.wrapR||0),a.push(u.magFilter),a.push(u.minFilter),a.push(u.anisotropy),a.push(u.internalFormat),a.push(u.format),a.push(u.type),a.push(u.generateMipmaps),a.push(u.mipmapsAutoUpdate),a.push(u.premultiplyAlpha),a.push(u.flipY),a.push(u.unpackAlignment),a.push(u.colorSpace),a.join()}function he(u,a){const C=i.get(u);if(u.isVideoTexture&&rt(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&C.__version!==u.version){const $=u.image;if($===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{at(C,u,a);return}}else u.isExternalTexture&&(C.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,C.__webglTexture,e.TEXTURE0+a)}function Se(u,a){const C=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&C.__version!==u.version){at(C,u,a);return}else u.isExternalTexture&&(C.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,C.__webglTexture,e.TEXTURE0+a)}function Re(u,a){const C=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&C.__version!==u.version){at(C,u,a);return}t.bindTexture(e.TEXTURE_3D,C.__webglTexture,e.TEXTURE0+a)}function me(u,a){const C=i.get(u);if(u.version>0&&C.__version!==u.version){vt(C,u,a);return}t.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+a)}const Ne={[Fr]:e.REPEAT,[zn]:e.CLAMP_TO_EDGE,[Or]:e.MIRRORED_REPEAT},gt={[Yt]:e.NEAREST,[Br]:e.NEAREST_MIPMAP_NEAREST,[vn]:e.NEAREST_MIPMAP_LINEAR,[Pt]:e.LINEAR,[Un]:e.LINEAR_MIPMAP_NEAREST,[Xt]:e.LINEAR_MIPMAP_LINEAR},be={[kr]:e.NEVER,[Ca]:e.ALWAYS,[Wr]:e.LESS,[ba]:e.LEQUAL,[Vr]:e.EQUAL,[Ra]:e.GEQUAL,[Hr]:e.GREATER,[Gr]:e.NOTEQUAL};function qe(u,a){if(a.type===Ht&&n.has("OES_texture_float_linear")===!1&&(a.magFilter===Pt||a.magFilter===Un||a.magFilter===vn||a.magFilter===Xt||a.minFilter===Pt||a.minFilter===Un||a.minFilter===vn||a.minFilter===Xt)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(u,e.TEXTURE_WRAP_S,Ne[a.wrapS]),e.texParameteri(u,e.TEXTURE_WRAP_T,Ne[a.wrapT]),(u===e.TEXTURE_3D||u===e.TEXTURE_2D_ARRAY)&&e.texParameteri(u,e.TEXTURE_WRAP_R,Ne[a.wrapR]),e.texParameteri(u,e.TEXTURE_MAG_FILTER,gt[a.magFilter]),e.texParameteri(u,e.TEXTURE_MIN_FILTER,gt[a.minFilter]),a.compareFunction&&(e.texParameteri(u,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(u,e.TEXTURE_COMPARE_FUNC,be[a.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(a.magFilter===Yt||a.minFilter!==vn&&a.minFilter!==Xt||a.type===Ht&&n.has("OES_texture_float_linear")===!1)return;if(a.anisotropy>1||i.get(a).__currentAnisotropy){const C=n.get("EXT_texture_filter_anisotropic");e.texParameterf(u,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy}}}function ze(u,a){let C=!1;u.__webglInit===void 0&&(u.__webglInit=!0,a.addEventListener("dispose",O),K(a));const $=a.source;let z=S.get($);z===void 0&&(z={},S.set($,z));const te=k(a);if(te!==u.__cacheKey){z[te]===void 0&&(z[te]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,C=!0),z[te].usedTimes++;const se=z[u.__cacheKey];se!==void 0&&(z[u.__cacheKey].usedTimes--,se.usedTimes===0&&V(a)),u.__cacheKey=te,u.__webglTexture=z[te].texture}return C}function ye(u,a,C){return Math.floor(Math.floor(u/C)/a)}function ut(u,a,C,$){const te=u.updateRanges;if(te.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,a.width,a.height,C,$,a.data);else{te.sort((h,W)=>h.start-W.start);let se=0;for(let h=1;h<te.length;h++){const W=te[se],B=te[h],re=W.start+W.count,ee=ye(B.start,a.width,4),ne=ye(W.start,a.width,4);B.start<=re+1&&ee===ne&&ye(B.start+B.count-1,a.width,4)===ee?W.count=Math.max(W.count,B.start+B.count-W.start):(++se,te[se]=B)}te.length=se+1;const G=t.getParameter(e.UNPACK_ROW_LENGTH),H=t.getParameter(e.UNPACK_SKIP_PIXELS),ae=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,a.width);for(let h=0,W=te.length;h<W;h++){const B=te[h],re=Math.floor(B.start/4),ee=Math.ceil(B.count/4),ne=re%a.width,Me=Math.floor(re/a.width),De=ee,Q=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(e.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(e.TEXTURE_2D,0,ne,Me,De,Q,C,$,a.data)}u.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,G),t.pixelStorei(e.UNPACK_SKIP_PIXELS,H),t.pixelStorei(e.UNPACK_SKIP_ROWS,ae)}}function at(u,a,C){let $=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&($=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&($=e.TEXTURE_3D);const z=ze(u,a),te=a.source;t.bindTexture($,u.__webglTexture,e.TEXTURE0+C);const se=i.get(te);if(te.version!==se.__version||z===!0){if(t.activeTexture(e.TEXTURE0+C),(typeof ImageBitmap<"u"&&a.image instanceof ImageBitmap)===!1){const Q=nt.getPrimaries(nt.workingColorSpace),xe=a.colorSpace===$t?null:nt.getPrimaries(a.colorSpace),Le=a.colorSpace===$t||Q===xe?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let H=v(a.image,!1,l.maxTextureSize);H=Te(a,H);const ae=s.convert(a.format,a.colorSpace),h=s.convert(a.type);let W=E(a.internalFormat,ae,h,a.normalized,a.colorSpace,a.isVideoTexture);qe($,a);let B;const re=a.mipmaps,ee=a.isVideoTexture!==!0,ne=se.__version===void 0||z===!0,Me=te.dataReady,De=p(a,H);if(a.isDepthTexture)W=o(a.format===Kt,a.type),ne&&(ee?t.texStorage2D(e.TEXTURE_2D,1,W,H.width,H.height):t.texImage2D(e.TEXTURE_2D,0,W,H.width,H.height,0,ae,h,null));else if(a.isDataTexture)if(re.length>0){ee&&ne&&t.texStorage2D(e.TEXTURE_2D,De,W,re[0].width,re[0].height);for(let Q=0,xe=re.length;Q<xe;Q++)B=re[Q],ee?Me&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,B.width,B.height,ae,h,B.data):t.texImage2D(e.TEXTURE_2D,Q,W,B.width,B.height,0,ae,h,B.data);a.generateMipmaps=!1}else ee?(ne&&t.texStorage2D(e.TEXTURE_2D,De,W,H.width,H.height),Me&&ut(a,H,ae,h)):t.texImage2D(e.TEXTURE_2D,0,W,H.width,H.height,0,ae,h,H.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){ee&&ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,De,W,re[0].width,re[0].height,H.depth);for(let Q=0,xe=re.length;Q<xe;Q++)if(B=re[Q],a.format!==Vt)if(ae!==null)if(ee){if(Me)if(a.layerUpdates.size>0){const Le=$i(B.width,B.height,a.format,a.type);for(const de of a.layerUpdates){const We=B.data.subarray(de*Le/B.data.BYTES_PER_ELEMENT,(de+1)*Le/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,de,B.width,B.height,1,ae,We)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,B.width,B.height,H.depth,ae,B.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Q,W,B.width,B.height,H.depth,0,B.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Me&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,B.width,B.height,H.depth,ae,h,B.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Q,W,B.width,B.height,H.depth,0,ae,h,B.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{ee&&ne&&t.texStorage2D(e.TEXTURE_2D,De,W,re[0].width,re[0].height);for(let Q=0,xe=re.length;Q<xe;Q++)B=re[Q],a.format!==Vt?ae!==null?ee?Me&&t.compressedTexSubImage2D(e.TEXTURE_2D,Q,0,0,B.width,B.height,ae,B.data):t.compressedTexImage2D(e.TEXTURE_2D,Q,W,B.width,B.height,0,B.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Me&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,B.width,B.height,ae,h,B.data):t.texImage2D(e.TEXTURE_2D,Q,W,B.width,B.height,0,ae,h,B.data)}else if(a.isDataArrayTexture)if(ee){if(ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,De,W,H.width,H.height,H.depth),Me)if(a.layerUpdates.size>0){const Q=$i(H.width,H.height,a.format,a.type);for(const xe of a.layerUpdates){const Le=H.data.subarray(xe*Q/H.data.BYTES_PER_ELEMENT,(xe+1)*Q/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,xe,H.width,H.height,1,ae,h,Le)}a.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,ae,h,H.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,W,H.width,H.height,H.depth,0,ae,h,H.data);else if(a.isData3DTexture)ee?(ne&&t.texStorage3D(e.TEXTURE_3D,De,W,H.width,H.height,H.depth),Me&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,ae,h,H.data)):t.texImage3D(e.TEXTURE_3D,0,W,H.width,H.height,H.depth,0,ae,h,H.data);else if(a.isFramebufferTexture){if(ne)if(ee)t.texStorage2D(e.TEXTURE_2D,De,W,H.width,H.height);else{let Q=H.width,xe=H.height;for(let Le=0;Le<De;Le++)t.texImage2D(e.TEXTURE_2D,Le,W,Q,xe,0,ae,h,null),Q>>=1,xe>>=1}}else if(a.isHTMLTexture){if("texElementImage2D"in e){const Q=e.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),H.parentNode!==Q){Q.appendChild(H),U.add(a),Q.onpaint=xe=>{const Le=xe.changedElements;for(const de of U)Le.includes(de.image)&&(de.needsUpdate=!0)},Q.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,H);else{const Le=e.RGBA,de=e.RGBA,We=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Le,de,We,H)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(re.length>0){if(ee&&ne){const Q=Ce(re[0]);t.texStorage2D(e.TEXTURE_2D,De,W,Q.width,Q.height)}for(let Q=0,xe=re.length;Q<xe;Q++)B=re[Q],ee?Me&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,ae,h,B):t.texImage2D(e.TEXTURE_2D,Q,W,ae,h,B);a.generateMipmaps=!1}else if(ee){if(ne){const Q=Ce(H);t.texStorage2D(e.TEXTURE_2D,De,W,Q.width,Q.height)}Me&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ae,h,H)}else t.texImage2D(e.TEXTURE_2D,0,W,ae,h,H);N(a)&&a.mipmapsAutoUpdate===!0&&x($),se.__version=te.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function vt(u,a,C){if(a.image.length!==6)return;const $=ze(u,a),z=a.source;t.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture,e.TEXTURE0+C);const te=i.get(z);if(z.version!==te.__version||$===!0){t.activeTexture(e.TEXTURE0+C);const se=nt.getPrimaries(nt.workingColorSpace),G=a.colorSpace===$t?null:nt.getPrimaries(a.colorSpace),H=a.colorSpace===$t||se===G?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);const ae=a.isCompressedTexture||a.image[0].isCompressedTexture,h=a.image[0]&&a.image[0].isDataTexture,W=[];for(let de=0;de<6;de++)!ae&&!h?W[de]=v(a.image[de],!0,l.maxCubemapSize):W[de]=h?a.image[de].image:a.image[de],W[de]=Te(a,W[de]);const B=W[0],re=s.convert(a.format,a.colorSpace),ee=s.convert(a.type);let ne=E(a.internalFormat,re,ee,a.normalized,a.colorSpace);const Me=a.isVideoTexture!==!0,De=te.__version===void 0||$===!0,Q=z.dataReady;let xe=p(a,B);qe(e.TEXTURE_CUBE_MAP,a);let Le;if(a.isDepthTexture){if(ne=o(a.format===Kt,a.type),De)if(Me)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ne,B.width,B.height);else for(let de=0;de<6;de++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ne,B.width,B.height,0,re,ee,null)}else if(ae){Me&&De&&t.texStorage2D(e.TEXTURE_CUBE_MAP,xe,ne,B.width,B.height);for(let de=0;de<6;de++){Le=W[de].mipmaps;for(let We=0;We<Le.length;We++){const ft=Le[We];a.format!==Vt?re!==null?Me?Q&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,We,0,0,ft.width,ft.height,re,ft.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,We,ne,ft.width,ft.height,0,ft.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,We,0,0,ft.width,ft.height,re,ee,ft.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,We,ne,ft.width,ft.height,0,re,ee,ft.data)}}}else{if(Le=a.mipmaps,Me&&De){Le.length>0&&xe++;const de=Ce(W[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,xe,ne,de.width,de.height)}for(let de=0;de<6;de++)if(h){Me?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,W[de].width,W[de].height,re,ee,W[de].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ne,W[de].width,W[de].height,0,re,ee,W[de].data);for(let We=0;We<Le.length;We++){const Bt=Le[We].image[de].image;Me?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,We+1,0,0,Bt.width,Bt.height,re,ee,Bt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,We+1,ne,Bt.width,Bt.height,0,re,ee,Bt.data)}}else{Me?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,re,ee,W[de]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ne,re,ee,W[de]);for(let We=0;We<Le.length;We++){const ft=Le[We];Me?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,We+1,0,0,re,ee,ft.image[de]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,We+1,ne,re,ee,ft.image[de])}}}N(a)&&a.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),te.__version=z.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function et(u,a,C,$,z,te){const se=s.convert(C.format,C.colorSpace),G=s.convert(C.type),H=E(C.internalFormat,se,G,C.normalized,C.colorSpace),ae=i.get(a),h=i.get(C);if(h.__renderTarget=a,!ae.__hasExternalTextures){const W=Math.max(1,a.width>>te),B=Math.max(1,a.height>>te);z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY?t.texImage3D(z,te,H,W,B,a.depth,0,se,G,null):t.texImage2D(z,te,H,W,B,0,se,G,null)}t.bindFramebuffer(e.FRAMEBUFFER,u),ce(a)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,z,h.__webglTexture,0,je(a)):(z===e.TEXTURE_2D||z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,$,z,h.__webglTexture,te),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Lt(u,a,C){if(e.bindRenderbuffer(e.RENDERBUFFER,u),a.depthBuffer){const $=a.depthTexture,z=$&&$.isDepthTexture?$.type:null,te=o(a.stencilBuffer,z),se=a.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ce(a)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je(a),te,a.width,a.height):C?e.renderbufferStorageMultisample(e.RENDERBUFFER,je(a),te,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,te,a.width,a.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,u)}else{const $=a.textures;for(let z=0;z<$.length;z++){const te=$[z],se=s.convert(te.format,te.colorSpace),G=s.convert(te.type),H=E(te.internalFormat,se,G,te.normalized,te.colorSpace);ce(a)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je(a),H,a.width,a.height):C?e.renderbufferStorageMultisample(e.RENDERBUFFER,je(a),H,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,H,a.width,a.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ct(u,a,C){const $=a.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,u),!(a.depthTexture&&a.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const z=i.get(a.depthTexture);z.__renderTarget=a;const te=$?a.depthTexture.image[0]:a.depthTexture.image;(!z.__webglTexture||te.width!==a.width||te.height!==a.height)&&(te.width=a.width,te.height=a.height,a.depthTexture.needsUpdate=!0),$?me(a.depthTexture,0):he(a.depthTexture,0);const se=z.__webglTexture,G=je(a),H=$?e.TEXTURE_CUBE_MAP_POSITIVE_X+C:e.TEXTURE_2D,ae=a.depthTexture.format===Kt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(a.depthTexture.format===pn)ce(a)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,H,se,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,ae,H,se,0);else if(a.depthTexture.format===Kt)ce(a)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,H,se,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,ae,H,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(u){const a=i.get(u),C=u.isWebGLCubeRenderTarget===!0;if(a.__boundDepthTexture!==u.depthTexture){const $=u.depthTexture;if(a.__depthDisposeCallback&&a.__depthDisposeCallback(),$){const z=()=>{delete a.__boundDepthTexture,delete a.__depthDisposeCallback,$.removeEventListener("dispose",z)};$.addEventListener("dispose",z),a.__depthDisposeCallback=z}a.__boundDepthTexture=$}if(u.depthTexture&&!a.__autoAllocateDepthBuffer)if(C)for(let $=0;$<6;$++)ct(a.__webglFramebuffer[$],u,$);else u.texture.mipmaps.length>0?ct(a.__webglFramebuffer[0],u,0):ct(a.__webglFramebuffer,u,0);else if(C){a.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[$]),a.__webglDepthbuffer[$]===void 0)a.__webglDepthbuffer[$]=e.createRenderbuffer(),Lt(a.__webglDepthbuffer[$],u,!1);else{const z=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=a.__webglDepthbuffer[$];e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,te)}}else if(u.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer),a.__webglDepthbuffer===void 0)a.__webglDepthbuffer=e.createRenderbuffer(),Lt(a.__webglDepthbuffer,u,!1);else{const z=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=a.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,te)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function At(u,a,C){const $=i.get(u);a!==void 0&&et($.__webglFramebuffer,u,u.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),C!==void 0&&Tt(u)}function Rt(u){const a=u.texture,C=i.get(u),$=i.get(a);u.addEventListener("dispose",X),K(u);const z=u.textures,te=u.isWebGLCubeRenderTarget===!0,se=z.length>1;if(se||($.__webglTexture===void 0&&($.__webglTexture=e.createTexture()),$.__version=a.version,f.memory.textures++),te){C.__webglFramebuffer=[];for(let G=0;G<6;G++)if(a.mipmaps.length>0){C.__webglFramebuffer[G]=[];for(let H=0;H<a.mipmaps.length;H++)C.__webglFramebuffer[G][H]=e.createFramebuffer()}else C.__webglFramebuffer[G]=e.createFramebuffer()}else{if(a.mipmaps.length>0){C.__webglFramebuffer=[];for(let G=0;G<a.mipmaps.length;G++)C.__webglFramebuffer[G]=e.createFramebuffer()}else C.__webglFramebuffer=e.createFramebuffer();if(se)for(let G=0,H=z.length;G<H;G++){const ae=i.get(z[G]);ae.__webglTexture===void 0&&(ae.__webglTexture=e.createTexture(),f.memory.textures++)}if(u.samples>0&&ce(u)===!1){C.__webglMultisampledFramebuffer=e.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let G=0;G<z.length;G++){const H=z[G];C.__webglColorRenderbuffer[G]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,C.__webglColorRenderbuffer[G]);const ae=s.convert(H.format,H.colorSpace),h=s.convert(H.type),W=E(H.internalFormat,ae,h,H.normalized,H.colorSpace,u.isXRRenderTarget===!0),B=je(u);e.renderbufferStorageMultisample(e.RENDERBUFFER,B,W,u.width,u.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+G,e.RENDERBUFFER,C.__webglColorRenderbuffer[G])}e.bindRenderbuffer(e.RENDERBUFFER,null),u.depthBuffer&&(C.__webglDepthRenderbuffer=e.createRenderbuffer(),Lt(C.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(te){t.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture),qe(e.TEXTURE_CUBE_MAP,a);for(let G=0;G<6;G++)if(a.mipmaps.length>0)for(let H=0;H<a.mipmaps.length;H++)et(C.__webglFramebuffer[G][H],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,H);else et(C.__webglFramebuffer[G],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);N(a)?x(e.TEXTURE_CUBE_MAP):a.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),t.unbindTexture()}else if(se){for(let G=0,H=z.length;G<H;G++){const ae=z[G],h=i.get(ae);let W=e.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(W=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(W,h.__webglTexture),qe(W,ae),et(C.__webglFramebuffer,u,ae,e.COLOR_ATTACHMENT0+G,W,0),N(ae)&&x(W)}t.unbindTexture()}else{let G=e.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(G=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(G,$.__webglTexture),qe(G,a),a.mipmaps.length>0)for(let H=0;H<a.mipmaps.length;H++)et(C.__webglFramebuffer[H],u,a,e.COLOR_ATTACHMENT0,G,H);else et(C.__webglFramebuffer,u,a,e.COLOR_ATTACHMENT0,G,0);N(a)?x(G):a.mipmaps.length>0&&e.texParameteri(G,e.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),t.unbindTexture()}u.depthBuffer&&Tt(u)}function T(u){const a=u.textures;for(let C=0,$=a.length;C<$;C++){const z=a[C];if(N(z)&&z.mipmapsAutoUpdate===!0){const te=P(u),se=i.get(z).__webglTexture;t.bindTexture(te,se),x(te),t.unbindTexture()}}}const bt=[];function $e(u){if(u.samples>0){if(ce(u)===!1){const a=u.textures,C=u.width,$=u.height;let z=e.COLOR_BUFFER_BIT;const te=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=i.get(u),G=a.length>1;if(G)for(let ae=0;ae<a.length;ae++)t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let ae=0;ae<a.length;ae++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(z|=e.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(z|=e.STENCIL_BUFFER_BIT)),G){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,se.__webglColorRenderbuffer[ae]);const h=i.get(a[ae]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,h,0)}e.blitFramebuffer(0,0,C,$,0,0,C,$,z,e.NEAREST),L===!0&&(bt.length=0,bt.push(e.COLOR_ATTACHMENT0+ae),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&bt.push(te),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),G)for(let ae=0;ae<a.length;ae++){t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,se.__webglColorRenderbuffer[ae]);const h=i.get(a[ae]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,h,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&L){const a=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[a])}}}function je(u){return Math.min(l.maxSamples,u.samples)}function ce(u){const a=i.get(u);return u.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&a.__useRenderToTexture!==!1}function rt(u){const a=f.render.frame;w.get(u)!==a&&(w.set(u,a),u.update())}function Te(u,a){const C=u.colorSpace,$=u.format,z=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||C!==$a&&C!==$t&&(nt.getTransfer(C)===Ke?($!==Vt||z!==Ut)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",C)),a}function Ce(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(R.width=u.naturalWidth||u.width,R.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(R.width=u.displayWidth,R.height=u.displayHeight):(R.width=u.width,R.height=u.height),R}this.allocateTextureUnit=Ie,this.resetTextureUnits=J,this.getTextureUnits=ie,this.setTextureUnits=Ae,this.setTexture2D=he,this.setTexture2DArray=Se,this.setTexture3D=Re,this.setTextureCube=me,this.rebindTextures=At,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=ce,this.dispose=j}function Sd(e,n){function t(i,l=$t){let s;const f=nt.getTransfer(l);if(i===Ut)return e.UNSIGNED_BYTE;if(i===Ia)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ya)return e.UNSIGNED_SHORT_5_5_5_1;if(i===po)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ho)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===mo)return e.BYTE;if(i===_o)return e.SHORT;if(i===Rn)return e.UNSIGNED_SHORT;if(i===Ha)return e.INT;if(i===Zt)return e.UNSIGNED_INT;if(i===Ht)return e.FLOAT;if(i===Ft)return e.HALF_FLOAT;if(i===go)return e.ALPHA;if(i===vo)return e.RGB;if(i===Vt)return e.RGBA;if(i===pn)return e.DEPTH_COMPONENT;if(i===Kt)return e.DEPTH_STENCIL;if(i===So)return e.RED;if(i===Na)return e.RED_INTEGER;if(i===nn)return e.RG;if(i===Ua)return e.RG_INTEGER;if(i===wa)return e.RGBA_INTEGER;if(i===yn||i===On||i===Fn||i===Bn)if(f===Ke)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===yn)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===On)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===yn)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===On)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fn)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bn)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ei||i===Mi||i===xi||i===Ti)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ei)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mi)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xi)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ti)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ai||i===Ri||i===bi||i===Ci||i===Pi||i===Kn||i===Li)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ai||i===Ri)return f===Ke?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===bi)return f===Ke?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ci)return s.COMPRESSED_R11_EAC;if(i===Pi)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Kn)return s.COMPRESSED_RG11_EAC;if(i===Li)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Di||i===wi||i===Ui||i===Ni||i===Ii||i===yi||i===Oi||i===Fi||i===Bi||i===Gi||i===Hi||i===Vi||i===Wi||i===ki)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Di)return f===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wi)return f===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ui)return f===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ni)return f===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ii)return f===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yi)return f===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oi)return f===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fi)return f===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bi)return f===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gi)return f===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hi)return f===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vi)return f===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wi)return f===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ki)return f===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zi||i===Xi||i===Yi)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===zi)return f===Ke?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xi)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yi)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ki||i===qi||i===qn||i===Zi)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ki)return s.COMPRESSED_RED_RGTC1_EXT;if(i===qi)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qn)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zi)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===an?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Ed=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Md=`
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

}`;class xd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ga(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new tn({vertexShader:Ed,fragmentShader:Md,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new Oa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Td extends Zr{constructor(n,t){super();const i=this;let l=null,s=1,f=null,m="local-floor",L=1,R=null,w=null,U=null,g=null,S=null,M=null;const F=typeof XRWebGLBinding<"u",d=new xd,c={},v=t.getContextAttributes();let N=null,x=null;const P=[],E=[],o=new Ze;let p=null,K=null;const I=new Nn;I.viewport=new Mt;const O=new Nn;O.viewport=new Mt;const X=[I,O],Z=new $r;let A=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let he=P[k];return he===void 0&&(he=new In,P[k]=he),he.getTargetRaySpace()},this.getControllerGrip=function(k){let he=P[k];return he===void 0&&(he=new In,P[k]=he),he.getGripSpace()},this.getHand=function(k){let he=P[k];return he===void 0&&(he=new In,P[k]=he),he.getHandSpace()};function q(k){const he=E.indexOf(k.inputSource);if(he===-1)return;const Se=P[he];Se!==void 0&&(Se.update(k.inputSource,k.frame,R||f),Se.dispatchEvent({type:k.type,data:k.inputSource}))}function V(){l.removeEventListener("select",q),l.removeEventListener("selectstart",q),l.removeEventListener("selectend",q),l.removeEventListener("squeeze",q),l.removeEventListener("squeezestart",q),l.removeEventListener("squeezeend",q),l.removeEventListener("end",V),l.removeEventListener("inputsourceschange",fe);for(let k=0;k<P.length;k++){const he=E[k];he!==null&&(E[k]=null,P[k].disconnect(he))}A=null,j=null,d.reset();for(const k in c)delete c[k];if(n.setRenderTarget(N),S=null,g=null,U=null,l=null,x=null,Ie.stop(),i.isPresenting=!1,n.setPixelRatio(p),n.setSize(o.width,o.height,!1),K!==null){const k=K.camera;k.fov=K.fov,k.zoom=K.zoom,k.updateProjectionMatrix(),K=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){m=k,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return R||f},this.setReferenceSpace=function(k){R=k},this.getBaseLayer=function(){return g!==null?g:S},this.getBinding=function(){return U===null&&F&&(U=new XRWebGLBinding(l,t)),U},this.getFrame=function(){return M},this.getSession=function(){return l},this.setSession=async function(k){if(l=k,l!==null){if(N=n.getRenderTarget(),l.addEventListener("select",q),l.addEventListener("selectstart",q),l.addEventListener("selectend",q),l.addEventListener("squeeze",q),l.addEventListener("squeezestart",q),l.addEventListener("squeezeend",q),l.addEventListener("end",V),l.addEventListener("inputsourceschange",fe),v.xrCompatible!==!0&&await t.makeXRCompatible(),p=n.getPixelRatio(),n.getSize(o),F&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Re=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?Kt:pn,Re=v.stencil?an:Zt);const Ne={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};U=this.getBinding(),g=U.createProjectionLayer(Ne),l.updateRenderState({layers:[g]}),n.setPixelRatio(1),n.setSize(g.textureWidth,g.textureHeight,!1),x=new Nt(g.textureWidth,g.textureHeight,{format:Vt,type:Ut,depthTexture:new un(g.textureWidth,g.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:n.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};S=new XRWebGLLayer(l,t,Se),l.updateRenderState({baseLayer:S}),n.setPixelRatio(1),n.setSize(S.framebufferWidth,S.framebufferHeight,!1),x=new Nt(S.framebufferWidth,S.framebufferHeight,{format:Vt,type:Ut,colorSpace:n.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(L),R=null,f=await l.requestReferenceSpace(m),Ie.setContext(l),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function fe(k){for(let he=0;he<k.removed.length;he++){const Se=k.removed[he],Re=E.indexOf(Se);Re>=0&&(E[Re]=null,P[Re].disconnect(Se))}for(let he=0;he<k.added.length;he++){const Se=k.added[he];let Re=E.indexOf(Se);if(Re===-1){for(let Ne=0;Ne<P.length;Ne++)if(Ne>=E.length){E.push(Se),Re=Ne;break}else if(E[Ne]===null){E[Ne]=Se,Re=Ne;break}if(Re===-1)break}const me=P[Re];me&&me.connect(Se)}}function Y(k,he){he===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(he.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(l===null)return;let he=k.near,Se=k.far;d.texture!==null&&(d.depthNear>0&&(he=d.depthNear),d.depthFar>0&&(Se=d.depthFar)),Z.near=O.near=I.near=he,Z.far=O.far=I.far=Se,(A!==Z.near||j!==Z.far)&&(l.updateRenderState({depthNear:Z.near,depthFar:Z.far}),A=Z.near,j=Z.far),Z.layers.mask=k.layers.mask|6,I.layers.mask=Z.layers.mask&-5,O.layers.mask=Z.layers.mask&-3;const Re=k.parent,me=Z.cameras;Y(Z,Re);for(let Ne=0;Ne<me.length;Ne++)Y(me[Ne],Re);Z.projectionMatrix.copy(I.projectionMatrix),Z.projectionMatrixInverse.copy(I.projectionMatrixInverse),K===null&&k.isPerspectiveCamera&&(K={camera:k,fov:k.fov,zoom:k.zoom}),J(k,Z,Re)};function J(k,he,Se){Se===null?k.matrix.copy(he.matrixWorld):(k.matrix.copy(Se.matrixWorld),k.matrix.invert(),k.matrix.multiply(he.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(he.projectionMatrix),k.projectionMatrixInverse.copy(he.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=jr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(g===null&&S===null))return L},this.setFoveation=function(k){L=k,g!==null&&(g.fixedFoveation=k),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=k)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(Z)},this.getCameraTexture=function(k){return c[k]};let ie=null;function Ae(k,he){if(w=he.getViewerPose(R||f),M=he,w!==null){const Se=w.views;S!==null&&(n.setRenderTargetFramebuffer(x,S.framebuffer),n.setRenderTarget(x));let Re=!1;Se.length!==Z.cameras.length&&(Z.cameras.length=0,Re=!0);for(let be=0;be<Se.length;be++){const qe=Se[be];let ze=null;if(S!==null)ze=S.getViewport(qe);else{const ut=U.getViewSubImage(g,qe);ze=ut.viewport,be===0&&(n.setRenderTargetTextures(x,ut.colorTexture,ut.depthStencilTexture),n.setRenderTarget(x))}let ye=X[be];ye===void 0&&(ye=new Nn,ye.layers.enable(be),ye.viewport=new Mt,X[be]=ye),ye.matrix.fromArray(qe.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(qe.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(ze.x,ze.y,ze.width,ze.height),be===0&&(Z.matrix.copy(ye.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Re===!0&&Z.cameras.push(ye)}const me=l.enabledFeatures;if(me&&me.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&F){U=i.getBinding();const be=U.getDepthInformation(Se[0]);be&&be.isValid&&be.texture&&d.init(be,l.renderState)}if(me&&me.includes("camera-access")&&F){n.state.unbindTexture(),U=i.getBinding();for(let be=0;be<Se.length;be++){const qe=Se[be].camera;if(qe){let ze=c[qe];ze||(ze=new Ga,c[qe]=ze);const ye=U.getCameraImage(qe);ze.sourceTexture=ye}}}}for(let Se=0;Se<P.length;Se++){const Re=E[Se],me=P[Se];Re!==null&&me!==void 0&&me.update(Re,he,R||f)}ie&&ie(k,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),M=null}const Ie=new ja;Ie.setAnimationLoop(Ae),this.setAnimationLoop=function(k){ie=k},this.dispose=function(){}}}const Ad=new en,sr=new Be;sr.set(-1,0,0,0,1,0,0,0,1);function Rd(e,n){function t(d,c){d.matrixAutoUpdate===!0&&d.updateMatrix(),c.value.copy(d.matrix)}function i(d,c){c.color.getRGB(d.fogColor.value,Fa(e)),c.isFog?(d.fogNear.value=c.near,d.fogFar.value=c.far):c.isFogExp2&&(d.fogDensity.value=c.density)}function l(d,c,v,N,x){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?s(d,c):c.isMeshLambertMaterial?(s(d,c),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(s(d,c),U(d,c)):c.isMeshPhongMaterial?(s(d,c),w(d,c),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(s(d,c),g(d,c),c.isMeshPhysicalMaterial&&S(d,c,x)):c.isMeshMatcapMaterial?(s(d,c),M(d,c)):c.isMeshDepthMaterial?s(d,c):c.isMeshDistanceMaterial?(s(d,c),F(d,c)):c.isMeshNormalMaterial?s(d,c):c.isLineBasicMaterial?(f(d,c),c.isLineDashedMaterial&&m(d,c)):c.isPointsMaterial?L(d,c,v,N):c.isSpriteMaterial?R(d,c):c.isShadowMaterial?(d.color.value.copy(c.color),d.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(d,c){d.opacity.value=c.opacity,c.color&&d.diffuse.value.copy(c.color),c.emissive&&d.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.bumpMap&&(d.bumpMap.value=c.bumpMap,t(c.bumpMap,d.bumpMapTransform),d.bumpScale.value=c.bumpScale,c.side===xt&&(d.bumpScale.value*=-1)),c.normalMap&&(d.normalMap.value=c.normalMap,t(c.normalMap,d.normalMapTransform),d.normalScale.value.copy(c.normalScale),c.side===xt&&d.normalScale.value.negate()),c.displacementMap&&(d.displacementMap.value=c.displacementMap,t(c.displacementMap,d.displacementMapTransform),d.displacementScale.value=c.displacementScale,d.displacementBias.value=c.displacementBias),c.emissiveMap&&(d.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,d.emissiveMapTransform)),c.specularMap&&(d.specularMap.value=c.specularMap,t(c.specularMap,d.specularMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest);const v=n.get(c),N=v.envMap,x=v.envMapRotation;N&&(d.envMap.value=N,d.envMapRotation.value.setFromMatrix4(Ad.makeRotationFromEuler(x)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(sr),d.reflectivity.value=c.reflectivity,d.ior.value=c.ior,d.refractionRatio.value=c.refractionRatio),c.lightMap&&(d.lightMap.value=c.lightMap,d.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,d.lightMapTransform)),c.aoMap&&(d.aoMap.value=c.aoMap,d.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,d.aoMapTransform))}function f(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform))}function m(d,c){d.dashSize.value=c.dashSize,d.totalSize.value=c.dashSize+c.gapSize,d.scale.value=c.scale}function L(d,c,v,N){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.size.value=c.size*v,d.scale.value=N*.5,c.map&&(d.map.value=c.map,t(c.map,d.uvTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function R(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.rotation.value=c.rotation,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function w(d,c){d.specular.value.copy(c.specular),d.shininess.value=Math.max(c.shininess,1e-4)}function U(d,c){c.gradientMap&&(d.gradientMap.value=c.gradientMap)}function g(d,c){d.metalness.value=c.metalness,c.metalnessMap&&(d.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,d.metalnessMapTransform)),d.roughness.value=c.roughness,c.roughnessMap&&(d.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,d.roughnessMapTransform)),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)}function S(d,c,v){d.ior.value=c.ior,c.diffuseRoughness>0&&(d.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),c.sheen>0&&(d.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),d.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(d.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,d.sheenColorMapTransform)),c.sheenRoughnessMap&&(d.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,d.sheenRoughnessMapTransform))),c.clearcoat>0&&(d.clearcoat.value=c.clearcoat,d.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(d.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,d.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(d.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===xt&&d.clearcoatNormalScale.value.negate())),c.dispersion>0&&(d.dispersion.value=c.dispersion),c.retroreflectivity>0&&(d.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(d.iridescence.value=c.iridescence,d.iridescenceIOR.value=c.iridescenceIOR,d.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(d.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,d.iridescenceMapTransform)),c.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),c.transmission>0&&(d.transmission.value=c.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),c.transmissionMap&&(d.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,d.transmissionMapTransform)),d.thickness.value=c.thickness,c.thicknessMap&&(d.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=c.attenuationDistance,d.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(d.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(d.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=c.specularIntensity,d.specularColor.value.copy(c.specularColor),c.specularColorMap&&(d.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,d.specularColorMapTransform)),c.specularIntensityMap&&(d.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,d.specularIntensityMapTransform))}function M(d,c){c.matcap&&(d.matcap.value=c.matcap)}function F(d,c){const v=n.get(c).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:l}}function bd(e,n,t,i){let l={},s={};function f(v,N){const x=N.program;i.uniformBlockBinding(v,x,l[v.id])}function m(v,N){let x=l[v.id];x===void 0&&(M(v),x=L(v),l[v.id]=x,v.addEventListener("dispose",d));const P=N.program;i.updateUBOMapping(v,P);const E=n.render.frame;s[v.id]!==E&&(R(v),s[v.id]=E)}function L(v){const N=e.createBuffer(),x=v.__size,P=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,N),e.bufferData(e.UNIFORM_BUFFER,x,P),e.bindBuffer(e.UNIFORM_BUFFER,null),N}function R(v){const N=l[v.id],x=v.uniforms,P=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,N);for(let E=0,o=x.length;E<o;E++){const p=x[E];if(Array.isArray(p))for(let K=0,I=p.length;K<I;K++)w(p[K],E,K,P);else w(p,E,0,P)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function w(v,N,x,P){if(g(v,N,x,P)===!0){const E=v.__offset,o=v.value;if(Array.isArray(o)){let p=0;for(let K=0;K<o.length;K++){const I=o[K],O=F(I,!0);U(I,v.__data,p),p+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else U(o,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,v.__data)}}function U(v,N,x){typeof v=="number"||typeof v=="boolean"?N[x]=v:v.isMatrix3?(N[x]=v.elements[0],N[x+1]=v.elements[1],N[x+2]=v.elements[2],N[x+3]=0,N[x+4]=v.elements[3],N[x+5]=v.elements[4],N[x+6]=v.elements[5],N[x+7]=0,N[x+8]=v.elements[6],N[x+9]=v.elements[7],N[x+10]=v.elements[8],N[x+11]=0):ArrayBuffer.isView(v)?N.set(v.subarray(0,N.length-x),x):v.toArray(N,x)}function g(v,N,x,P){const E=v.value,o=N+"_"+x;if(Array.isArray(E)){P[o]===void 0&&(P[o]=[]);const p=P[o];let K=!1;for(let I=0;I<E.length;I++)S(E[I],p,I)===!0&&(K=!0);return K}return S(E,P,o)}function S(v,N,x){if(N[x]===void 0)return typeof v=="number"||typeof v=="boolean"?N[x]=v:ArrayBuffer.isView(v)?N[x]=v.slice():N[x]=v.clone(),!0;{const P=N[x];if(typeof v=="number"||typeof v=="boolean"){if(P!==v)return N[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(P.equals(v)===!1)return P.copy(v),!0}}return!1}function M(v){const N=v.uniforms;let x=0;const P=16;for(let o=0,p=N.length;o<p;o++){const K=Array.isArray(N[o])?N[o]:[N[o]];for(let I=0,O=K.length;I<O;I++){const X=K[I],Z=Array.isArray(X.value)?X.value:[X.value],A=Array.isArray(N[o])||Array.isArray(X.value);let j=x;for(let V=0,fe=Z.length;V<fe;V++){const Y=Z[V],J=F(Y,A),ie=x%P,Ae=ie%J.boundary,Ie=ie+Ae;x+=Ae,Ie!==0&&P-Ie<J.storage&&(x+=P-Ie),V===0&&(j=x),x+=J.storage}const q=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new q((x-j)/Float32Array.BYTES_PER_ELEMENT),X.__offset=j}}const E=x%P;return E>0&&(x+=P-E),v.__size=x,v.__cache={},this}function F(v,N){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",v),N===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function d(v){const N=v.target;N.removeEventListener("dispose",d),e.deleteBuffer(l[N.id]),delete l[N.id],delete s[N.id]}function c(){for(const v in l)e.deleteBuffer(l[v]);l={},s={}}return{bind:f,update:m,dispose:c}}const Cd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Dt=null;function Pd(){return Dt===null&&(Dt=new Qr(Cd,16,16,nn,Ft),Dt.name="DFG_LUT",Dt.minFilter=Pt,Dt.magFilter=Pt,Dt.wrapS=zn,Dt.wrapT=zn,Dt.generateMipmaps=!1,Dt.needsUpdate=!0),Dt}class kd{constructor(n={}){const{canvas:t=hr(),context:i=null,depth:l=!0,stencil:s=!1,alpha:f=!1,antialias:m=!1,premultipliedAlpha:L=!0,preserveDrawingBuffer:R=!1,powerPreference:w="default",failIfMajorPerformanceCaveat:U=!1,reversedDepthBuffer:g=!1,outputBufferType:S=Ut}=n;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=f;const F=S,d=new Set([wa,Ua,Na]),c=new Set([Ut,Zt,Rn,an,Ia,ya]),v=new Uint32Array(4),N=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let P=null,E=null;const o=[],p=[];let K=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ot,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let O=!1,X=null,Z=null,A=null,j=null;this._outputColorSpace=mr;let q=0,V=0,fe=null,Y=-1,J=null;const ie=new Mt,Ae=new Mt;let Ie=null;const k=new Je(0);let he=0,Se=t.width,Re=t.height,me=1,Ne=null,gt=null;const be=new Mt(0,0,Se,Re),qe=new Mt(0,0,Se,Re);let ze=!1;const ye=new Aa,ut=new gr;let at=!1,vt=!1;const et=new en,Lt=new Ue,ct=new Mt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let At=!1;function Rt(){return fe===null?me:1}let T=i;function bt(r,_){return t.getContext(r,_)}let $e,je,ce,rt,Te,Ce,u,a,C,$,z,te,se,G,H,ae,h,W,B,re,ee,ne,Me;try{const r={alpha:!0,depth:l,stencil:s,antialias:m,premultipliedAlpha:L,preserveDrawingBuffer:R,powerPreference:w,failIfMajorPerformanceCaveat:U};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_r}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",de,!1),T===null){const _="webgl2";if(T=bt(_,r),T===null)throw bt(_)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(r){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Qe("WebGLRenderer: "+r.message),r}function De(){$e=new wc(T),$e.init(),ee=new Sd(T,$e),je=new Ec(T,$e,n,ee),ce=new gd(T,$e),je.reversedDepthBuffer&&g&&ce.buffers.depth.setReversed(!0),Z=T.createFramebuffer(),A=T.createFramebuffer(),j=T.createFramebuffer(),rt=new Ic(T),Te=new id,Ce=new vd(T,$e,ce,Te,je,ee,rt),u=new Dc(I),a=new Oo(T),ne=new vc(T,a),C=new Uc(T,a,rt,ne),$=new Oc(T,C,a,ne,rt),W=new yc(T,je,Ce),H=new Mc(Te),z=new nd(I,u,$e,je,ne,H),te=new Rd(I,Te),se=new rd,G=new dd($e),h=new gc(I,u,ce,$,M,L),ae=new _d(I,$,je),Me=new bd(T,rt,je,ce),B=new Sc(T,$e,rt),re=new Nc(T,$e,rt),rt.programs=z.programs,I.capabilities=je,I.extensions=$e,I.properties=Te,I.renderLists=se,I.shadowMap=ae,I.state=ce,I.info=rt}F!==Ut&&(K=new Bc(F,t.width,t.height,m,l,s));const Q=new Td(I,T);this.xr=Q,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const r=$e.get("WEBGL_lose_context");r&&r.loseContext()},this.forceContextRestore=function(){const r=$e.get("WEBGL_lose_context");r&&r.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(r){r!==void 0&&(me=r,this.setSize(Se,Re,!1))},this.getSize=function(r){return r.set(Se,Re)},this.setSize=function(r,_,y=!0){if(Q.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=r,Re=_,t.width=Math.floor(r*me),t.height=Math.floor(_*me),y===!0&&(t.style.width=r+"px",t.style.height=_+"px"),K!==null&&K.setSize(t.width,t.height),this.setViewport(0,0,r,_)},this.getDrawingBufferSize=function(r){return r.set(Se*me,Re*me).floor()},this.setDrawingBufferSize=function(r,_,y){Se=r,Re=_,me=y,t.width=Math.floor(r*y),t.height=Math.floor(_*y),this.setViewport(0,0,r,_)},this.setEffects=function(r){if(F===Ut){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(r){for(let _=0;_<r.length;_++)if(r[_].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}K.setEffects(r||[])},this.getCurrentViewport=function(r){return r.copy(ie)},this.getViewport=function(r){return r.copy(be)},this.setViewport=function(r,_,y,b){r.isVector4?be.set(r.x,r.y,r.z,r.w):be.set(r,_,y,b),ce.viewport(ie.copy(be).multiplyScalar(Rt()).round())},this.getScissor=function(r){return r.copy(qe)},this.setScissor=function(r,_,y,b){r.isVector4?qe.set(r.x,r.y,r.z,r.w):qe.set(r,_,y,b),ce.scissor(Ae.copy(qe).multiplyScalar(Rt()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(r){ce.setScissorTest(ze=r)},this.setOpaqueSort=function(r){Ne=r},this.setTransparentSort=function(r){gt=r},this.getClearColor=function(r){return r.copy(h.getClearColor())},this.setClearColor=function(){h.setClearColor(...arguments)},this.getClearAlpha=function(){return h.getClearAlpha()},this.setClearAlpha=function(){h.setClearAlpha(...arguments)},this.clear=function(r=!0,_=!0,y=!0){let b=0;if(r){let D=!1;if(fe!==null){const le=fe.texture.format;D=d.has(le)}if(D){const le=fe.texture.type,_e=c.has(le),oe=h.getClearColor(),pe=h.getClearAlpha(),Ee=oe.r,Pe=oe.g,Oe=oe.b;_e?(v[0]=Ee,v[1]=Pe,v[2]=Oe,v[3]=pe,T.clearBufferuiv(T.COLOR,0,v)):(N[0]=Ee,N[1]=Pe,N[2]=Oe,N[3]=pe,T.clearBufferiv(T.COLOR,0,N))}else b|=T.COLOR_BUFFER_BIT}_&&(b|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),y&&(b|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b!==0&&T.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(r){r.setRenderer(this),X=r},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",de,!1),h.dispose(),se.dispose(),G.dispose(),Ce.dispose(),Te.dispose(),u.dispose(),$.dispose(),C.dispose(),ne.dispose(),Me.dispose(),z.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ti),Q.removeEventListener("sessionend",ni),Wt.stop()};function xe(r){r.preventDefault(),di("WebGLRenderer: Context Lost."),O=!0}function Le(){di("WebGLRenderer: Context Restored."),O=!1;const r=rt.autoReset,_=ae.enabled,y=ae.autoUpdate,b=ae.needsUpdate,D=ae.type;De(),rt.autoReset=r,ae.enabled=_,ae.autoUpdate=y,ae.needsUpdate=b,ae.type=D}function de(r){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",r.statusMessage)}function We(r){const _=r.target;_.removeEventListener("dispose",We),ft(_)}function ft(r){Bt(r),Te.remove(r)}function Bt(r){const _=Te.get(r).programs;_!==void 0&&(_.forEach(function(y){z.releaseProgram(y)}),r.isShaderMaterial&&z.releaseShaderCache(r))}this.renderBufferDirect=function(r,_,y,b,D,le){_===null&&(_=Tt);const _e=D.isMesh&&D.matrixWorld.determinantAffine()<0,oe=dr(r,_,y,b,D);ce.setMaterial(b,_e);let pe=y.index,Ee=1;if(b.wireframe===!0){if(pe=C.getWireframeAttribute(y),pe===void 0)return;Ee=2}const Pe=y.drawRange,Oe=y.attributes.position;let ge=Pe.start*Ee,Fe=(Pe.start+Pe.count)*Ee;le!==null&&(ge=Math.max(ge,le.start*Ee),Fe=Math.min(Fe,(le.start+le.count)*Ee)),pe!==null?(ge=Math.max(ge,0),Fe=Math.min(Fe,pe.count)):Oe!=null&&(ge=Math.max(ge,0),Fe=Math.min(Fe,Oe.count));const it=Fe-ge;if(it<0||it===1/0)return;ne.setup(D,b,oe,y,pe);let Ye,Xe=B;if(pe!==null&&(Ye=a.get(pe),Xe=re,Xe.setIndex(Ye)),D.isMesh)b.wireframe===!0?(ce.setLineWidth(b.wireframeLinewidth*Rt()),Xe.setMode(T.LINES)):Xe.setMode(T.TRIANGLES);else if(D.isLine){let ht=b.linewidth;ht===void 0&&(ht=1),ce.setLineWidth(ht*Rt()),D.isLineSegments?Xe.setMode(T.LINES):D.isLineLoop?Xe.setMode(T.LINE_LOOP):Xe.setMode(T.LINE_STRIP)}else D.isPoints?Xe.setMode(T.POINTS):D.isSprite&&Xe.setMode(T.TRIANGLES);if(D.isBatchedMesh)if($e.get("WEBGL_multi_draw"))Xe.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const ht=D._multiDrawStarts,ve=D._multiDrawCounts,_t=D._multiDrawCount,He=pe?a.get(pe).bytesPerElement:1,kt=Te.get(b).currentProgram.getUniforms();for(let mt=0;mt<_t;mt++)kt.setValue(T,"_gl_DrawID",mt),Xe.render(ht[mt]/He,ve[mt])}else if(D.isInstancedMesh)Xe.renderInstances(ge,it,D.count);else if(y.isInstancedBufferGeometry){const ht=y._maxInstanceCount!==void 0?y._maxInstanceCount:1/0,ve=Math.min(y.instanceCount,ht);Xe.renderInstances(ge,it,ve)}else Xe.render(ge,it)};function ei(r,_,y,b){X!==null&&r.isNodeMaterial&&X.setObject(b,r),at===!0&&H.setState(r,y,!1),r.transparent===!0&&r.side===yt&&r.forceSinglePass===!1?(r.side=xt,r.needsUpdate=!0,on(r,_,b),r.side=dn,r.needsUpdate=!0,on(r,_,b),r.side=yt):on(r,_,b)}this.compile=function(r,_,y=null){y===null&&(y=r),X!==null&&X.renderStart(r,_,y),E=G.get(y),E.init(_),p.push(E),y.traverseVisible(function(D){D.isLight&&D.layers.test(_.layers)&&(E.pushLight(D),D.castShadow&&E.pushShadow(D))}),r!==y&&r.traverseVisible(function(D){D.isLight&&D.layers.test(_.layers)&&(E.pushLight(D),D.castShadow&&E.pushShadow(D))}),E.setupLights(),X!==null&&X.updateLights(E.state.lightsArray),vt=this.localClippingEnabled,at=H.init(this.clippingPlanes,vt),at===!0&&H.setGlobalState(this.clippingPlanes,_),X!==null&&ae.render(E.state.shadowsArray,y,_);const b=new Set;return r.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const le=D.material;if(le)if(Array.isArray(le))for(let _e=0;_e<le.length;_e++){const oe=le[_e];ei(oe,y,_,D),b.add(oe)}else ei(le,y,_,D),b.add(le)}),E=p.pop(),X!==null&&X.renderEnd(),b},this.compileAsync=function(r,_,y=null){const b=this.compile(r,_,y);return new Promise(D=>{function le(){if(b.forEach(function(_e){const pe=Te.get(_e).currentProgram;(pe===void 0||pe.isReady())&&b.delete(_e)}),b.size===0){D(r);return}setTimeout(le,10)}$e.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Dn=null;function cr(r){Dn&&Dn(r)}function ti(){Wt.stop()}function ni(){Wt.start()}const Wt=new ja;Wt.setAnimationLoop(cr),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(r){Dn=r,Q.setAnimationLoop(r),r===null?Wt.stop():Wt.start()},Q.addEventListener("sessionstart",ti),Q.addEventListener("sessionend",ni),this.render=function(r,_){if(_!==void 0&&_.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;X!==null&&X.renderStart(r,_);const y=Q.enabled===!0&&Q.isPresenting===!0,b=K!==null&&(fe===null||y)&&K.begin(I,fe);if(r.matrixWorldAutoUpdate===!0&&r.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(K===null||K.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(_),_=Q.getCamera()),r.isScene===!0&&r.onBeforeRender(I,r,_,fe),E=G.get(r,p.length),E.init(_),E.state.textureUnits=Ce.getTextureUnits(),p.push(E),et.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),_.isArrayCamera?ut.setFromArrayCamera(_):ye.setFromProjectionMatrix(et,ui,_.reversedDepth),vt=this.localClippingEnabled,at=H.init(this.clippingPlanes,vt),P=se.get(r,o.length),P.init(),o.push(P),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){const _e=I.xr.getDepthSensingMesh();_e!==null&&wn(_e,_,-1/0,I.sortObjects)}wn(r,_,0,I.sortObjects),P.finish(),X!==null&&X.updateLights(E.state.lightsArray),I.sortObjects===!0&&P.sort(Ne,gt),At=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,At&&h.addToRenderList(P,r),this.info.autoReset===!0&&this.info.reset(),at===!0&&H.beginShadows();const D=E.state.shadowsArray;if(ae.render(D,r,_),at===!0&&H.endShadows(),(b&&K.hasRenderPass())===!1){const _e=P.opaque,oe=P.transmissive;if(E.setupLights(),_.isArrayCamera){const pe=_.cameras;if(oe.length>0)for(let Ee=0,Pe=pe.length;Ee<Pe;Ee++){const Oe=pe[Ee];ai(_e,oe,r,Oe)}At&&h.render(r);for(let Ee=0,Pe=pe.length;Ee<Pe;Ee++){const Oe=pe[Ee];ii(P,r,Oe,Oe.viewport)}}else oe.length>0&&ai(_e,oe,r,_),At&&h.render(r),ii(P,r,_)}fe!==null&&V===0&&(Ce.updateMultisampleRenderTarget(fe),Ce.updateRenderTargetMipmap(fe)),b&&K.end(I),r.isScene===!0&&r.onAfterRender(I,r,_),ne.resetDefaultState(),Y=-1,J=null,p.pop(),p.length>0?(E=p[p.length-1],Ce.setTextureUnits(E.state.textureUnits),at===!0&&H.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,o.pop(),o.length>0?P=o[o.length-1]:P=null,X!==null&&X.renderEnd()};function wn(r,_,y,b){if(r.visible===!1)return;if(r.layers.test(_.layers)){if(r.isGroup)y=r.renderOrder;else if(r.isLOD)r.autoUpdate===!0&&r.update(_);else if(r.isLight)E.pushLight(r),r.castShadow&&E.pushShadow(r);else if(r.isSprite){const _e=_.isArrayCamera?ut:ye;if(!r.frustumCulled||r.intersectsFrustum(_e)){b&&ct.setFromMatrixPosition(r.matrixWorld).applyMatrix4(et);const oe=$.update(r),pe=r.material;pe.visible&&P.push(r,oe,pe,y,ct.z,null,_)}}else if(r.isMesh||r.isLine||r.isPoints){const _e=_.isArrayCamera?ut:ye;if(!r.frustumCulled||r.intersectsFrustum(_e)){const oe=$.update(r),pe=r.material;if(b&&(r.boundingSphere!==void 0?(r.boundingSphere===null&&r.computeBoundingSphere(),ct.copy(r.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),ct.copy(oe.boundingSphere.center)),ct.applyMatrix4(r.matrixWorld).applyMatrix4(et)),Array.isArray(pe)){const Ee=oe.groups;for(let Pe=0,Oe=Ee.length;Pe<Oe;Pe++){const ge=Ee[Pe],Fe=pe[ge.materialIndex];Fe&&Fe.visible&&P.push(r,oe,Fe,y,ct.z,ge,_)}}else pe.visible&&P.push(r,oe,pe,y,ct.z,null,_)}}}const le=r.children;for(let _e=0,oe=le.length;_e<oe;_e++)wn(le[_e],_,y,b)}function ii(r,_,y,b){const{opaque:D,transmissive:le,transparent:_e}=r;E.setupLightsView(y),at===!0&&H.setGlobalState(I.clippingPlanes,y),b&&ce.viewport(ie.copy(b)),D.length>0&&_n(D,_,y),le.length>0&&_n(le,_,y),_e.length>0&&_n(_e,_,y),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function ai(r,_,y,b){if((y.isScene===!0?y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[b.id]===void 0){const ge=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[b.id]=new Nt(1,1,{generateMipmaps:!0,type:ge?Ft:Ut,minFilter:Xt,samples:Math.max(4,je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const le=E.state.transmissionRenderTarget[b.id],_e=b.viewport||ie;le.setSize(_e.z*I.transmissionResolutionScale,_e.w*I.transmissionResolutionScale);const oe=I.getRenderTarget(),pe=I.getActiveCubeFace(),Ee=I.getActiveMipmapLevel();I.setRenderTarget(le),I.getClearColor(k),he=I.getClearAlpha(),he<1&&I.setClearColor(16777215,.5),I.clear(),At&&h.render(y);const Pe=I.toneMapping;I.toneMapping=Ot;const Oe=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),E.setupLightsView(b),at===!0&&H.setGlobalState(I.clippingPlanes,b),_n(r,y,b),Ce.updateMultisampleRenderTarget(le),Ce.updateRenderTargetMipmap(le),$e.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Fe=0,it=_.length;Fe<it;Fe++){const Ye=_[Fe],{object:Xe,geometry:ht,material:ve,group:_t}=Ye;if(ve.side===yt&&Xe.layers.test(b.layers)){const He=ve.side;ve.side=xt,ve.needsUpdate=!0,ri(Xe,y,b,ht,ve,_t),ve.side=He,ve.needsUpdate=!0,ge=!0}}ge===!0&&(Ce.updateMultisampleRenderTarget(le),Ce.updateRenderTargetMipmap(le))}I.setRenderTarget(oe,pe,Ee),I.setClearColor(k,he),Oe!==void 0&&(b.viewport=Oe),I.toneMapping=Pe}function _n(r,_,y){const b=_.isScene===!0?_.overrideMaterial:null;for(let D=0,le=r.length;D<le;D++){const _e=r[D],{object:oe,geometry:pe,group:Ee}=_e;let Pe=_e.material;Pe.allowOverride===!0&&b!==null&&(Pe=b),oe.layers.test(y.layers)&&ri(oe,_,y,pe,Pe,Ee)}}function ri(r,_,y,b,D,le){X!==null&&D.isNodeMaterial&&X.setObject(r,D),r.onBeforeRender(I,_,y,b,D,le),r.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,r.matrixWorld),r.normalMatrix.getNormalMatrix(r.modelViewMatrix),D.onBeforeRender(I,_,y,b,r,le),D.transparent===!0&&D.side===yt&&D.forceSinglePass===!1?(D.side=xt,D.needsUpdate=!0,I.renderBufferDirect(y,_,b,D,r,le),D.side=dn,D.needsUpdate=!0,I.renderBufferDirect(y,_,b,D,r,le),D.side=yt):I.renderBufferDirect(y,_,b,D,r,le),r.onAfterRender(I,_,y,b,D,le)}function oi(r){let _=0;for(const y of r)y.texture!==null&&_++;return _}function on(r,_,y){_.isScene!==!0&&(_=Tt);const b=Te.get(r),D=E.state.lights,le=E.state.shadowsArray,_e=D.state.version,oe=z.getParameters(r,D.state,le,_,y,E.state.lightProbeGridArray),pe=z.getProgramCacheKey(oe);let Ee=b.programs;b.environment=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?_.environment:null,b.fog=_.fog;const Pe=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap;b.envMap=u.get(r.envMap||b.environment,Pe),b.envMapRotation=b.environment!==null&&r.envMap===null?_.environmentRotation:r.envMapRotation,Ee===void 0&&(r.addEventListener("dispose",We),Ee=new Map,b.programs=Ee,b.programVariants=new Map);let Oe=Ee.get(pe);if(Oe!==void 0){if(b.currentProgram===Oe&&b.lightsStateVersion===_e)return li(r,oe),Oe}else oe.uniforms=z.getUniforms(r),X!==null&&r.isNodeMaterial&&X.build(r,y,oe),r.onBeforeCompile(oe,I),Oe=z.acquireProgram(oe,pe),Ee.set(pe,Oe),b.uniforms=oe.uniforms;const ge=b.uniforms;return(!r.isShaderMaterial&&!r.isRawShaderMaterial||r.clipping===!0)&&(ge.clippingPlanes=H.uniform),li(r,oe),b.needsLights=pr(r),b.lightsStateVersion=_e,b.needsLights&&(ge.ambientLightColor.value=D.state.ambient,ge.lightProbe.value=D.state.probe,ge.sunLights.value=D.state.sun,ge.sunLightShadows.value=D.state.sunShadow,ge.directionalLights.value=D.state.directional,ge.directionalLightShadows.value=D.state.directionalShadow,ge.spotLights.value=D.state.spot,ge.spotLightShadows.value=D.state.spotShadow,ge.rectAreaLights.value=D.state.rectArea,ge.ltc_1.value=D.state.rectAreaLTC1,ge.ltc_2.value=D.state.rectAreaLTC2,ge.pointLights.value=D.state.point,ge.pointLightShadows.value=D.state.pointShadow,ge.hemisphereLights.value=D.state.hemi,ge.sunShadowMatrix.value=D.state.sunShadowMatrix,ge.sunShadowCascade.value=D.state.sunShadowCascade,ge.directionalShadowMatrix.value=D.state.directionalShadowMatrix,ge.spotLightMatrix.value=D.state.spotLightMatrix,ge.spotLightMap.value=D.state.spotLightMap,ge.pointShadowMatrix.value=D.state.pointShadowMatrix),b.numLightProbeGrids=oi(E.state.lightProbeGridArray),b.currentProgram=Oe,b.uniformsList=null,Oe}function fr(r,_,y,b,D){const le=Te.get(r),_e=le.currentProgram.id+","+b+","+D;let oe=le.programVariants.get(_e);return oe===void 0?(oe=on(r,_,y),le.programVariants.set(_e,oe)):(le.currentProgram=oe,le.uniformsList=null,le.outputColorSpace=b,le.toneMapping=D),oe}function si(r){if(r.uniformsList===null){const _=r.currentProgram.getUniforms();r.uniformsList=An.seqWithValue(_.seq,r.uniforms)}return r.uniformsList}function li(r,_){const y=Te.get(r);y.outputColorSpace=_.outputColorSpace,y.batching=_.batching,y.batchingColor=_.batchingColor,y.instancing=_.instancing,y.instancingColor=_.instancingColor,y.instancingMorph=_.instancingMorph,y.skinning=_.skinning,y.morphTargets=_.morphTargets,y.morphNormals=_.morphNormals,y.morphColors=_.morphColors,y.morphTargetsCount=_.morphTargetsCount,y.numClippingPlanes=_.numClippingPlanes,y.numIntersection=_.numClipIntersection,y.vertexAlphas=_.vertexAlphas,y.vertexTangents=_.vertexTangents,y.toneMapping=_.toneMapping}function dr(r,_,y,b,D){_.isScene!==!0&&(_=Tt),Ce.resetTextureUnits();const le=_.fog,_e=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?_.environment:null,oe=fe===null?I.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:nt.workingColorSpace,pe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,Ee=u.get(b.envMap||_e,pe),Pe=b.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,Oe=!!y.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),ge=!!y.morphAttributes.position,Fe=!!y.morphAttributes.normal,it=!!y.morphAttributes.color;let Ye=Ot;b.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Ye=I.toneMapping);const Xe=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,ht=Xe!==void 0?Xe.length:0,ve=Te.get(b),_t=E.state.lights;if(at===!0&&(vt===!0||r!==J)){const tt=r===J&&b.id===Y;H.setState(b,r,tt)}let He=!1,kt=!1;b.version===ve.__version?ve.needsLights&&ve.lightsStateVersion!==_t.state.version||D.isBatchedMesh&&ve.batching===!1||!D.isBatchedMesh&&ve.batching===!0||D.isBatchedMesh&&ve.batchingColor===!0&&D._colorsTexture===null||D.isBatchedMesh&&ve.batchingColor===!1&&D._colorsTexture!==null||D.isInstancedMesh&&ve.instancing===!1||!D.isInstancedMesh&&ve.instancing===!0||D.isSkinnedMesh&&ve.skinning===!1||!D.isSkinnedMesh&&ve.skinning===!0||D.isInstancedMesh&&ve.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&ve.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&ve.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&ve.instancingMorph===!1&&D.morphTexture!==null||ve.envMap!==Ee||b.fog===!0&&ve.fog!==le||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==H.numPlanes||ve.numIntersection!==H.numIntersection)||ve.vertexAlphas!==Pe||ve.vertexTangents!==Oe||ve.morphTargets!==ge||ve.morphNormals!==Fe||ve.morphColors!==it||ve.morphTargetsCount!==ht||ve.numLightProbeGrids!==oi(E.state.lightProbeGridArray)?He=!0:(ve.outputColorSpace!==oe||ve.toneMapping!==Ye)&&(kt=!0):(He=!0,ve.__version=b.version);let mt=ve.currentProgram;(He===!0||kt===!0)&&(mt=kt===!0?fr(b,_,D,oe,Ye):on(b,_,D),X&&b.isNodeMaterial&&X.onUpdateProgram(b,mt,ve));let gn=!1,Gt=!1,zt=!1;const Ge=mt.getUniforms(),pt=ve.uniforms;if(ce.useProgram(mt.program)&&(gn=!0,Gt=!0,zt=!0),b.id!==Y&&(Y=b.id,Gt=!0),gn||J!==r){ce.buffers.depth.getReversed()&&r.reversedDepth!==!0&&(r._reversedDepth=!0,r.updateProjectionMatrix()),Ge.setValue(T,"projectionMatrix",r.projectionMatrix),Ge.setValue(T,"viewMatrix",r.matrixWorldInverse);const dt=Ge.map.cameraPosition;dt!==void 0&&dt.setValue(T,Lt.setFromMatrixPosition(r.matrixWorld)),je.logarithmicDepthBuffer&&Ge.setValue(T,"logDepthBufFC",2/(Math.log(r.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&Ge.setValue(T,"isOrthographic",r.isOrthographicCamera===!0),J!==r&&(J=r,Gt=!0,zt=!0)}if(ve.needsLights&&(_t.state.sunShadowMap.length>0&&Ge.setValue(T,"sunShadowMap",_t.state.sunShadowMap,Ce),_t.state.directionalShadowMap.length>0&&Ge.setValue(T,"directionalShadowMap",_t.state.directionalShadowMap,Ce),_t.state.spotShadowMap.length>0&&Ge.setValue(T,"spotShadowMap",_t.state.spotShadowMap,Ce),_t.state.pointShadowMap.length>0&&Ge.setValue(T,"pointShadowMap",_t.state.pointShadowMap,Ce)),D.isSkinnedMesh){Ge.setOptional(T,D,"bindMatrix"),Ge.setOptional(T,D,"bindMatrixInverse");const tt=D.skeleton;tt&&(tt.boneTexture===null&&tt.computeBoneTexture(),Ge.setValue(T,"boneTexture",tt.boneTexture,Ce))}D.isBatchedMesh&&(Ge.setOptional(T,D,"batchingTexture"),Ge.setValue(T,"batchingTexture",D._matricesTexture,Ce),Ge.setOptional(T,D,"batchingIdTexture"),Ge.setValue(T,"batchingIdTexture",D._indirectTexture,Ce),Ge.setOptional(T,D,"batchingColorTexture"),D._colorsTexture!==null&&Ge.setValue(T,"batchingColorTexture",D._colorsTexture,Ce));const Ct=y.morphAttributes;if((Ct.position!==void 0||Ct.normal!==void 0||Ct.color!==void 0)&&W.update(D,y,mt),(Gt||ve.receiveShadow!==D.receiveShadow)&&(ve.receiveShadow=D.receiveShadow,Ge.setValue(T,"receiveShadow",D.receiveShadow)),(b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial)&&b.envMap===null&&_.environment!==null&&(pt.envMapIntensity.value=_.environmentIntensity),pt.dfgLUT!==void 0&&(pt.dfgLUT.value=Pd()),Gt){if(Ge.setValue(T,"toneMappingExposure",I.toneMappingExposure),ve.needsLights&&ur(pt,zt),le&&b.fog===!0&&te.refreshFogUniforms(pt,le),te.refreshMaterialUniforms(pt,b,me,Re,E.state.transmissionRenderTarget[r.id]),ve.needsLights&&ve.numLightProbeGrids>0){const tt=x;let dt=0;for(const It of E.state.lightProbeGridArray)It.texture!==null&&(tt.textures[dt]=It.texture,tt.min[dt]=It.boundingBox.min,tt.max[dt]=It.boundingBox.max,tt.resolution[dt]=It.resolution,dt++);for(const It in tt)tt[It].length=dt;pt.probesSH.value=tt.textures,pt.probesMin.value=tt.min,pt.probesMax.value=tt.max,pt.probesResolution.value=tt.resolution}An.upload(T,si(ve),pt,Ce)}if(b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(An.upload(T,si(ve),pt,Ce),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&Ge.setValue(T,"center",D.center),Ge.setValue(T,"modelViewMatrix",D.modelViewMatrix),Ge.setValue(T,"normalMatrix",D.normalMatrix),Ge.setValue(T,"modelMatrix",D.matrixWorld),b.uniformsGroups!==void 0){const tt=b.uniformsGroups;for(let dt=0,It=tt.length;dt<It;dt++){const fi=tt[dt];Me.update(fi,mt),Me.bind(fi,mt)}}return mt}function ur(r,_){r.ambientLightColor.needsUpdate=_,r.lightProbe.needsUpdate=_,r.sunLights.needsUpdate=_,r.sunLightShadows.needsUpdate=_,r.directionalLights.needsUpdate=_,r.directionalLightShadows.needsUpdate=_,r.pointLights.needsUpdate=_,r.pointLightShadows.needsUpdate=_,r.spotLights.needsUpdate=_,r.spotLightShadows.needsUpdate=_,r.rectAreaLights.needsUpdate=_,r.hemisphereLights.needsUpdate=_}function pr(r){return r.isMeshLambertMaterial||r.isMeshToonMaterial||r.isMeshPhongMaterial||r.isMeshStandardMaterial||r.isShadowMaterial||r.isShaderMaterial&&r.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(r,_,y){const b=Te.get(r);b.__autoAllocateDepthBuffer=r.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1&&(b.__useRenderToTexture=!1),Te.get(r.texture).__webglTexture=_,Te.get(r.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:y,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(r,_){const y=Te.get(r);y.__webglFramebuffer=_,y.__useDefaultFramebuffer=_===void 0},this.setRenderTarget=function(r,_=0,y=0){fe=r,q=_,V=y;let b=null,D=!1,le=!1;if(r){const oe=Te.get(r);if(oe.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(T.FRAMEBUFFER,oe.__webglFramebuffer),ie.copy(r.viewport),Ae.copy(r.scissor),Ie=r.scissorTest,ce.viewport(ie),ce.scissor(Ae),ce.setScissorTest(Ie),Y=-1;return}else if(oe.__webglFramebuffer===void 0)Ce.setupRenderTarget(r);else if(oe.__hasExternalTextures)Ce.rebindTextures(r,Te.get(r.texture).__webglTexture,Te.get(r.depthTexture).__webglTexture);else if(r.depthBuffer){const Pe=r.depthTexture;if(oe.__boundDepthTexture!==Pe){if(Pe!==null&&Te.has(Pe)&&(r.width!==Pe.image.width||r.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(r)}}const pe=r.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(le=!0);const Ee=Te.get(r).__webglFramebuffer;r.isWebGLCubeRenderTarget?(Array.isArray(Ee[_])?b=Ee[_][y]:b=Ee[_],D=!0):r.samples>0&&Ce.useMultisampledRTT(r)===!1?b=Te.get(r).__webglMultisampledFramebuffer:Array.isArray(Ee)?b=Ee[y]:b=Ee,ie.copy(r.viewport),Ae.copy(r.scissor),Ie=r.scissorTest}else ie.copy(be).multiplyScalar(me).floor(),Ae.copy(qe).multiplyScalar(me).floor(),Ie=ze;if(y!==0&&(b=Z),ce.bindFramebuffer(T.FRAMEBUFFER,b)&&ce.drawBuffers(r,b),ce.viewport(ie),ce.scissor(Ae),ce.setScissorTest(Ie),D){const oe=Te.get(r.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+_,oe.__webglTexture,y)}else if(le){const oe=_;for(let pe=0;pe<r.textures.length;pe++){const Ee=Te.get(r.textures[pe]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+pe,Ee.__webglTexture,y,oe)}}else if(r!==null&&y!==0){const oe=Te.get(r.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,oe.__webglTexture,y)}Y=-1};function ci(r){const _=Te.get(r);return(_.__readFormat!==r.format||_.__readType!==r.type)&&(_.__readFormat=r.format,_.__readType=r.type,_.__formatReadable=je.textureFormatReadable(r.format),_.__typeReadable=je.textureTypeReadable(r.type)),_}this.readRenderTargetPixels=function(r,_,y,b,D,le,_e,oe=0){if(!(r&&r.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Te.get(r).__webglFramebuffer;if(r.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e],Array.isArray(pe)&&(pe=pe[0])),pe){ce.bindFramebuffer(T.FRAMEBUFFER,pe);try{const Ee=r.textures[oe],Pe=Ee.format,Oe=Ee.type;r.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+oe);const ge=ci(Ee);if(ge.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}_>=0&&_<=r.width-b&&y>=0&&y<=r.height-D&&T.readPixels(_,y,b,D,ee.convert(Pe),ee.convert(Oe),le)}finally{const Ee=fe!==null?Te.get(fe).__webglFramebuffer:null;ce.bindFramebuffer(T.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(r,_,y,b,D,le,_e,oe=0){if(!(r&&r.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Te.get(r).__webglFramebuffer;if(r.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e],Array.isArray(pe)&&(pe=pe[0])),pe)if(_>=0&&_<=r.width-b&&y>=0&&y<=r.height-D){ce.bindFramebuffer(T.FRAMEBUFFER,pe);const Ee=r.textures[oe],Pe=Ee.format,Oe=Ee.type;r.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+oe);const ge=ci(Ee);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Fe=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Fe),T.bufferData(T.PIXEL_PACK_BUFFER,le.byteLength,T.STREAM_READ),T.readPixels(_,y,b,D,ee.convert(Pe),ee.convert(Oe),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);const it=fe!==null?Te.get(fe).__webglFramebuffer:null;ce.bindFramebuffer(T.FRAMEBUFFER,it);const Ye=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await vr(T,Ye,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Fe),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,le),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(Fe),T.deleteSync(Ye),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(r,_=null,y=0){const b=Math.pow(2,-y),D=Math.floor(r.image.width*b),le=Math.floor(r.image.height*b),_e=_!==null?_.x:0,oe=_!==null?_.y:0;Ce.setTexture2D(r,0),T.copyTexSubImage2D(T.TEXTURE_2D,y,0,0,_e,oe,D,le),ce.unbindTexture()},this.copyTextureToTexture=function(r,_,y=null,b=null,D=0,le=0){let _e,oe,pe,Ee,Pe,Oe,ge,Fe,it;const Ye=r.isCompressedTexture?r.mipmaps[le]:r.image;if(y!==null)_e=y.max.x-y.min.x,oe=y.max.y-y.min.y,pe=y.isBox3?y.max.z-y.min.z:1,Ee=y.min.x,Pe=y.min.y,Oe=y.isBox3?y.min.z:0;else{const Ge=Math.pow(2,-D);_e=Math.floor(Ye.width*Ge),oe=Math.floor(Ye.height*Ge),r.isDataArrayTexture?pe=Ye.depth:r.isData3DTexture?pe=Math.floor(Ye.depth*Ge):pe=1,Ee=0,Pe=0,Oe=0}b!==null?(ge=b.x,Fe=b.y,it=b.z):(ge=0,Fe=0,it=0);const Xe=ee.convert(_.format),ht=ee.convert(_.type);let ve;_.isData3DTexture?(Ce.setTexture3D(_,0),ve=T.TEXTURE_3D):_.isDataArrayTexture||_.isCompressedArrayTexture?(Ce.setTexture2DArray(_,0),ve=T.TEXTURE_2D_ARRAY):(Ce.setTexture2D(_,0),ve=T.TEXTURE_2D),ce.activeTexture(T.TEXTURE0),ce.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,_.flipY),ce.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),ce.pixelStorei(T.UNPACK_ALIGNMENT,_.unpackAlignment);const _t=ce.getParameter(T.UNPACK_ROW_LENGTH),He=ce.getParameter(T.UNPACK_IMAGE_HEIGHT),kt=ce.getParameter(T.UNPACK_SKIP_PIXELS),mt=ce.getParameter(T.UNPACK_SKIP_ROWS),gn=ce.getParameter(T.UNPACK_SKIP_IMAGES);ce.pixelStorei(T.UNPACK_ROW_LENGTH,Ye.width),ce.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ye.height),ce.pixelStorei(T.UNPACK_SKIP_PIXELS,Ee),ce.pixelStorei(T.UNPACK_SKIP_ROWS,Pe),ce.pixelStorei(T.UNPACK_SKIP_IMAGES,Oe);const Gt=r.isDataArrayTexture||r.isData3DTexture,zt=_.isDataArrayTexture||_.isData3DTexture;if(r.isDepthTexture){const Ge=Te.get(r),pt=Te.get(_),Ct=Te.get(Ge.__renderTarget),tt=Te.get(pt.__renderTarget);ce.bindFramebuffer(T.READ_FRAMEBUFFER,Ct.__webglFramebuffer),ce.bindFramebuffer(T.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let dt=0;dt<pe;dt++)Gt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Te.get(r).__webglTexture,D,Oe+dt),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Te.get(_).__webglTexture,le,it+dt)),T.blitFramebuffer(Ee,Pe,Ee+_e,Pe+oe,ge,Fe,ge+_e,Fe+oe,T.DEPTH_BUFFER_BIT,T.NEAREST);ce.bindFramebuffer(T.READ_FRAMEBUFFER,null),ce.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(D!==0||r.isRenderTargetTexture||Te.has(r)){const Ge=Te.get(r),pt=Te.get(_);ce.bindFramebuffer(T.READ_FRAMEBUFFER,A),ce.bindFramebuffer(T.DRAW_FRAMEBUFFER,j);for(let Ct=0;Ct<pe;Ct++)Gt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ge.__webglTexture,D,Oe+Ct):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ge.__webglTexture,D),zt?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,pt.__webglTexture,le,it+Ct):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,pt.__webglTexture,le),D!==0?T.blitFramebuffer(Ee,Pe,Ee+_e,Pe+oe,ge,Fe,ge+_e,Fe+oe,T.COLOR_BUFFER_BIT,T.NEAREST):zt?T.copyTexSubImage3D(ve,le,ge,Fe,it+Ct,Ee,Pe,_e,oe):T.copyTexSubImage2D(ve,le,ge,Fe,Ee,Pe,_e,oe);ce.bindFramebuffer(T.READ_FRAMEBUFFER,null),ce.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else zt?r.isDataTexture||r.isData3DTexture?T.texSubImage3D(ve,le,ge,Fe,it,_e,oe,pe,Xe,ht,Ye.data):_.isCompressedArrayTexture?T.compressedTexSubImage3D(ve,le,ge,Fe,it,_e,oe,pe,Xe,Ye.data):T.texSubImage3D(ve,le,ge,Fe,it,_e,oe,pe,Xe,ht,Ye):r.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,le,ge,Fe,_e,oe,Xe,ht,Ye.data):r.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,le,ge,Fe,Ye.width,Ye.height,Xe,Ye.data):T.texSubImage2D(T.TEXTURE_2D,le,ge,Fe,_e,oe,Xe,ht,Ye);ce.pixelStorei(T.UNPACK_ROW_LENGTH,_t),ce.pixelStorei(T.UNPACK_IMAGE_HEIGHT,He),ce.pixelStorei(T.UNPACK_SKIP_PIXELS,kt),ce.pixelStorei(T.UNPACK_SKIP_ROWS,mt),ce.pixelStorei(T.UNPACK_SKIP_IMAGES,gn),le===0&&_.generateMipmaps===!0&&_.mipmapsAutoUpdate===!0&&T.generateMipmap(ve),ce.unbindTexture()},this.initRenderTarget=function(r){Te.get(r).__webglFramebuffer===void 0&&Ce.setupRenderTarget(r)},this.initTexture=function(r){r.isCubeTexture?Ce.setTextureCube(r,0):r.isData3DTexture?Ce.setTexture3D(r,0):r.isDataArrayTexture||r.isCompressedArrayTexture?Ce.setTexture2DArray(r,0):Ce.setTexture2D(r,0),ce.unbindTexture()},this.resetState=function(){q=0,V=0,fe=null,ce.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(n),t.unpackColorSpace=nt._getUnpackColorSpace()}}const Ma={type:"change"},Jn={type:"start"},lr={type:"end"},Mn=new Io,xa=new Pa,Ld=Math.cos(70*yo.DEG2RAD),ot=new Ue,St=2*Math.PI,Ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kn=1e-6;class zd extends No{constructor(n,t=null){super(n,t),this.state=Ve.NONE,this.target=new Ue,this.cursor=new Ue,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Jt.ROTATE,MIDDLE:Jt.DOLLY,RIGHT:Jt.PAN},this.touches={ONE:jt.ROTATE,TWO:jt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new Ue,this._lastQuaternion=new Qi,this._lastTargetPosition=new Ue,this._quat=new Qi().setFromUnitVectors(n.up,new Ue(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ji,this._sphericalDelta=new Ji,this._scale=1,this._panOffset=new Ue,this._rotateStart=new Ze,this._rotateEnd=new Ze,this._rotateDelta=new Ze,this._panStart=new Ze,this._panEnd=new Ze,this._panDelta=new Ze,this._dollyStart=new Ze,this._dollyEnd=new Ze,this._dollyDelta=new Ze,this._dollyDirection=new Ue,this._mouse=new Ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wd.bind(this),this._onPointerDown=Dd.bind(this),this._onPointerUp=Ud.bind(this),this._onContextMenu=Gd.bind(this),this._onMouseWheel=yd.bind(this),this._onKeyDown=Od.bind(this),this._onTouchStart=Fd.bind(this),this._onTouchMove=Bd.bind(this),this._onMouseDown=Nd.bind(this),this._onMouseMove=Id.bind(this),this._interceptControlDown=Hd.bind(this),this._interceptControlUp=Vd.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(n){this._cursorStyle=n,n==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(n){super.connect(n),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ve.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ma),this.update(),this.state=Ve.NONE}pan(n,t){this._pan(n,t),this.update()}dollyIn(n){this._dollyIn(n),this.update()}dollyOut(n){this._dollyOut(n),this.update()}rotateLeft(n){this._rotateLeft(n),this.update()}rotateUp(n){this._rotateUp(n),this.update()}update(n=null){const t=this.object.position;ot.copy(t).sub(this.target),ot.applyQuaternion(this._quat),this._spherical.setFromVector3(ot),this.autoRotate&&this.state===Ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(n)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(i)&&isFinite(l)&&(i<-Math.PI?i+=St:i>Math.PI&&(i-=St),l<-Math.PI?l+=St:l>Math.PI&&(l-=St),i<=l?this._spherical.theta=Math.max(i,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+l)/2?Math.max(i,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const f=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=f!=this._spherical.radius}if(ot.setFromSpherical(this._spherical),ot.applyQuaternion(this._quatInverse),t.copy(this.target).add(ot),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let f=null;if(this.object.isPerspectiveCamera){const m=ot.length();f=this._clampDistance(m*this._scale);const L=m-f;this.object.position.addScaledVector(this._dollyDirection,L),this.object.updateMatrixWorld(),s=!!L}else if(this.object.isOrthographicCamera){const m=new Ue(this._mouse.x,this._mouse.y,0);m.unproject(this.object);const L=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=L!==this.object.zoom;const R=new Ue(this._mouse.x,this._mouse.y,0);R.unproject(this.object),this.object.position.sub(R).add(m),this.object.updateMatrixWorld(),f=ot.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;f!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(f).add(this.object.position):(Mn.origin.copy(this.object.position),Mn.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Mn.direction))<Ld?this.object.lookAt(this.target):(xa.setFromNormalAndCoplanarPoint(this.object.up,this.target),Mn.intersectPlane(xa,this.target))))}else if(this.object.isOrthographicCamera){const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),f!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>kn||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kn||this._lastTargetPosition.distanceToSquared(this.target)>kn?(this.dispatchEvent(Ma),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(n){return n!==null?St/60*this.autoRotateSpeed*n:St/60/60*this.autoRotateSpeed}_getZoomScale(n){const t=Math.abs(n*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,t){ot.setFromMatrixColumn(t,0),ot.multiplyScalar(-n),this._panOffset.add(ot)}_panUp(n,t){this.screenSpacePanning===!0?ot.setFromMatrixColumn(t,1):(ot.setFromMatrixColumn(t,0),ot.crossVectors(this.object.up,ot)),ot.multiplyScalar(n),this._panOffset.add(ot)}_pan(n,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;ot.copy(l).sub(this.target);let s=ot.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(n,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),l=n-i.left,s=t-i.top,f=i.width,m=i.height;this._mouse.x=l/f*2-1,this._mouse.y=-(s/m)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientY),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(St*this._rotateDelta.x/t.clientHeight),this._rotateUp(St*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0?this._dollyIn(this._getZoomScale(n.deltaY)):n.deltaY>0&&this._dollyOut(this._getZoomScale(n.deltaY)),this.update()}_handleKeyDown(n){let t=!1;switch(n.code){case this.keys.UP:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(St*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(-St*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(St*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(-St*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(n.preventDefault(),this.update())}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),l=.5*(n.pageY+t.y);this._rotateStart.set(i,l)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),l=.5*(n.pageY+t.y);this._panStart.set(i,l)}}_handleTouchStartDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,l=n.pageY-t.y,s=Math.sqrt(i*i+l*l);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enablePan&&this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enableRotate&&this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{const i=this._getSecondPointerPosition(n),l=.5*(n.pageX+i.x),s=.5*(n.pageY+i.y);this._rotateEnd.set(l,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(St*this._rotateDelta.x/t.clientHeight),this._rotateUp(St*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),l=.5*(n.pageY+t.y);this._panEnd.set(i,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,l=n.pageY-t.y,s=Math.sqrt(i*i+l*l);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const f=(n.pageX+t.x)*.5,m=(n.pageY+t.y)*.5;this._updateZoomParameters(f,m)}_handleTouchMoveDollyPan(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enablePan&&this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enableRotate&&this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(n){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId)return!0;return!1}_trackPointer(n){let t=this._pointerPositions[n.pointerId];t===void 0&&(t=new Ze,this._pointerPositions[n.pointerId]=t),t.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){const t=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(n){const t=n.deltaMode,i={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return n.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Dd(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function wd(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function Ud(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lr),this.state=Ve.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const n=this._pointers[0],t=this._pointerPositions[n];this._onTouchStart({pointerId:n,pageX:t.x,pageY:t.y});break}}function Nd(e){let n;switch(e.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case Jt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Ve.DOLLY;break;case Jt.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ve.ROTATE}break;case Jt.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ve.PAN}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(Jn)}function Id(e){switch(this.state){case Ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function yd(e){this.enabled===!1||this.enableZoom===!1||this.state!==Ve.NONE||(e.preventDefault(),this.dispatchEvent(Jn),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(lr))}function Od(e){this.enabled!==!1&&this._handleKeyDown(e)}function Fd(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case jt.ROTATE:if(this.enableRotate===!1){this.state=Ve.NONE;break}this._handleTouchStartRotate(e),this.state=Ve.TOUCH_ROTATE;break;case jt.PAN:if(this.enablePan===!1){this.state=Ve.NONE;break}this._handleTouchStartPan(e),this.state=Ve.TOUCH_PAN;break;default:this.state=Ve.NONE}break;case 2:switch(this.touches.TWO){case jt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Ve.TOUCH_DOLLY_PAN;break;case jt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Ve.TOUCH_DOLLY_ROTATE;break;default:this.state=Ve.NONE}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(Jn)}function Bd(e){switch(this._trackPointer(e),this.state){case Ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Ve.NONE}}function Gd(e){this.enabled!==!1&&e.preventDefault()}function Hd(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Vd(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Xd(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),l=new Set(Object.keys(e[0].morphAttributes)),s={},f={},m=e[0].morphTargetsRelative,L=new $n;L.morphTargetsRelative=m;let R=0;for(let w=0;w<e.length;++w){const U=e[w];let g=0,S=0;if(t!==(U.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const M in U.attributes){if(!i.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+'. All geometries must have compatible attributes; make sure "'+M+'" attribute exists among all geometries, or in none of them.'),null;s[M]===void 0&&(s[M]=[]),s[M].push(U.attributes[M]),g++}if(g!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+". Make sure all geometries have the same number of attributes."),null;if(m!==U.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const M in U.morphAttributes){if(!l.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+".  .morphAttributes must be consistent throughout all geometries."),null;if(U.morphAttributes[M].length!==e[0].morphAttributes[M].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+'. All geometries must have the same number of morph targets for the "'+M+'" morph attribute.'),null;f[M]===void 0&&(f[M]=[]),f[M].push(U.morphAttributes[M]),S++}if(S!==l.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+". Make sure all geometries have the same number of morph attributes."),null;if(n){let M;if(t)M=U.index.count;else if(U.attributes.position!==void 0)M=U.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+". The geometry must have either an index or a position attribute"),null;L.addGroup(R,M,w),R+=M}}if(t){let w=0;const U=[];for(let g=0;g<e.length;++g){const S=e[g].index;for(let M=0;M<S.count;++M)U.push(S.getX(M)+w);w+=e[g].attributes.position.count}L.setIndex(U)}for(const w in s){const U=Ta(s[w]);if(!U)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+w+" attribute."),null;L.setAttribute(w,U)}for(const w in f){const U=f[w][0].length;if(U!==0){L.morphAttributes=L.morphAttributes||{},L.morphAttributes[w]=[];for(let g=0;g<U;++g){const S=[];for(let F=0;F<f[w].length;++F)S.push(f[w][F][g]);const M=Ta(S);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+w+" morphAttribute."),null;L.morphAttributes[w].push(M)}}}return L}function Ta(e){let n,t,i,l=-1,s=0;for(let R=0;R<e.length;++R){const w=e[R];if(n===void 0&&(n=w.array.constructor),n!==w.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=w.itemSize),t!==w.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=w.normalized),i!==w.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(l===-1&&(l=w.gpuType),l!==w.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=w.count*t}const f=new n(s),m=new La(f,t,i);let L=0;for(let R=0;R<e.length;++R){const w=e[R];if(w.isInterleavedBufferAttribute){const U=L/t;for(let g=0,S=w.count;g<S;g++)for(let M=0;M<t;M++){const F=w.getComponent(g,M);m.setComponent(g+U,M,F)}}else f.set(w.array,L);L+=w.count*t}return l!==void 0&&(m.gpuType=l),m}export{zd as O,ue as U,kd as W,Xd as m};
