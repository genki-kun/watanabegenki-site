var __=Object.defineProperty;var y_=(i,e)=>{for(var t in e)__(i,t,{get:e[t],enumerable:!0})};function Z0(i){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=0,n=0,r=null,s=0,a=u=>Math.max(-18,Math.min(18,u));function o(){let u=t*Math.PI/180,d=Math.abs(Math.cos(u));i.style.setProperty("--yaw",t+"deg"),i.style.setProperty("--pitch",n+"deg"),i.style.setProperty("--shadow-width",.08+.92*d),i.style.setProperty("--shade",.28*(1-d)+.07*Math.sin(u)**2+.04*Math.abs(n)/18)}function l(){if(s&&cancelAnimationFrame(s),s=0,r){let u=r.id;r=null,i.classList.remove("turning"),i.hasPointerCapture(u)&&i.releasePointerCapture(u)}}function c(u,d){l();let p=t,f=n,g=performance.now();function m(v){let x=e.matches?1:Math.min(1,Math.max(0,(v-g)/420));t=u+(p-u)*(1-x)**3,n=d+(f-d)*(1-x)**3,o(),s=x<1?requestAnimationFrame(m):0}m(g)}function h(){c(360*Math.round(t/360),0)}return i.onpointerdown=u=>{r||u.button!==0||!u.isPrimary||(u.preventDefault(),l(),i.setPointerCapture(u.pointerId),r={id:u.pointerId,x:u.clientX,y:u.clientY,yaw:t,pitch:n,width:i.offsetWidth,time:u.timeStamp,velocity:0,moved:!1},i.classList.toggle("turning",!0))},i.onpointermove=u=>{if(!r||u.pointerId!==r.id)return;let d=u.clientX-r.x,p=u.clientY-r.y;if(!r.moved&&Math.hypot(d,p)<4)return;r.moved=!0;let f=r.yaw+d*260/r.width,g=Math.max(8,u.timeStamp-r.time);r.velocity=g>85?0:.6*r.velocity+.4*(f-t)/g,r.time=u.timeStamp,t=f,n=a(r.pitch-p*70/r.width),o()},i.onpointerup=u=>{if(!r||u.pointerId!==r.id)return;if(!r.moved){h();return}let d=e.matches||u.timeStamp-r.time>85?0:r.velocity,p=t+Math.max(-56,Math.min(56,d*91)),f=Math.round(p/180)*180;Math.abs(p-f)<13&&(p=f),c(p,Math.abs(n)<4?0:n)},i.onlostpointercapture=i.onpointercancel=u=>{r?.id===u.pointerId&&l()},i.onkeydown=u=>{let d=u.key;if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," "].includes(d)){if(u.stopPropagation(),u.preventDefault(),d==="Enter"||d===" "){h();return}l(),d==="ArrowLeft"||d==="ArrowRight"?t+=d==="ArrowLeft"?-15:15:n=a(n+(d==="ArrowUp"?5:-5)),o()}},{stop:l,reset(){l(),t=n=0,o()}}}var Re={};y_(Re,{ACESFilmicToneMapping:()=>N1,AddEquation:()=>zr,AddOperation:()=>L1,AdditiveAnimationBlendMode:()=>bm,AdditiveBlending:()=>L_,AgXToneMapping:()=>z1,AlphaFormat:()=>py,AlwaysCompare:()=>Ky,AlwaysDepth:()=>Q_,AlwaysStencilFunc:()=>Gy,AmbientLight:()=>Eu,AnimationAction:()=>Ou,AnimationClip:()=>ks,AnimationLoader:()=>wf,AnimationMixer:()=>kf,AnimationObjectGroup:()=>Bf,AnimationUtils:()=>gS,ArcCurve:()=>Wh,ArrayCamera:()=>Lh,ArrowHelper:()=>lm,AttachedBindMode:()=>bp,Audio:()=>Du,AudioAnalyser:()=>Ff,AudioContext:()=>Fl,AudioListener:()=>Of,AudioLoader:()=>Df,AxesHelper:()=>cm,BackSide:()=>bn,BasicDepthPacking:()=>Ty,BasicShadowMap:()=>R_,BatchedMesh:()=>Bh,Bone:()=>_l,BooleanKeyframeTrack:()=>Ji,Box2:()=>Zf,Box3:()=>ln,Box3Helper:()=>am,BoxGeometry:()=>Ls,BoxHelper:()=>sm,BufferAttribute:()=>tt,BufferGeometry:()=>He,BufferGeometryLoader:()=>Iu,ByteType:()=>hy,Cache:()=>tr,Camera:()=>Fa,CameraHelper:()=>rm,CanvasTexture:()=>Ds,CapsuleGeometry:()=>Jh,CatmullRomCurve3:()=>Xh,CineonToneMapping:()=>D1,CircleGeometry:()=>Kh,ClampToEdgeWrapping:()=>Ui,Clock:()=>Uu,Color:()=>ge,ColorKeyframeTrack:()=>Dl,ColorManagement:()=>dt,CompressedArrayTexture:()=>xf,CompressedCubeTexture:()=>_f,CompressedTexture:()=>Ha,CompressedTextureLoader:()=>Tf,ConeGeometry:()=>$h,ConstantAlphaFactor:()=>J_,ConstantColorFactor:()=>Y_,CubeCamera:()=>Ch,CubeReflectionMapping:()=>sr,CubeRefractionMapping:()=>Br,CubeTexture:()=>Is,CubeTextureLoader:()=>Ef,CubeUVReflectionMapping:()=>Xa,CubicBezierCurve:()=>Ml,CubicBezierCurve3:()=>jh,CubicInterpolant:()=>_u,CullFaceBack:()=>T_,CullFaceFront:()=>E_,CullFaceFrontBack:()=>A_,CullFaceNone:()=>w_,Curve:()=>Bn,CurvePath:()=>Zh,CustomBlending:()=>D_,CustomToneMapping:()=>O1,CylinderGeometry:()=>Wa,Cylindrical:()=>Yf,Data3DTexture:()=>hl,DataArrayTexture:()=>Na,DataTexture:()=>Li,DataTextureLoader:()=>Af,DataUtils:()=>MM,DecrementStencilOp:()=>Iy,DecrementWrapStencilOp:()=>Dy,DefaultLoadingManager:()=>sv,DepthFormat:()=>As,DepthStencilFormat:()=>Ua,DepthTexture:()=>fl,DetachedBindMode:()=>B1,DirectionalLight:()=>Tu,DirectionalLightHelper:()=>im,DiscreteInterpolant:()=>yu,DisplayP3ColorSpace:()=>Fu,DodecahedronGeometry:()=>Qh,DoubleSide:()=>Bl,DstAlphaFactor:()=>G_,DstColorFactor:()=>X_,DynamicCopyUsage:()=>rM,DynamicDrawUsage:()=>$y,DynamicReadUsage:()=>tM,EdgesGeometry:()=>eu,EllipseCurve:()=>Ga,EqualCompare:()=>jy,EqualDepth:()=>ny,EqualStencilFunc:()=>Fy,EquirectangularReflectionMapping:()=>Ko,EquirectangularRefractionMapping:()=>$o,Euler:()=>Fn,EventDispatcher:()=>vi,ExtrudeGeometry:()=>tu,FileLoader:()=>xi,Float16BufferAttribute:()=>sf,Float32BufferAttribute:()=>ye,FloatType:()=>$n,Fog:()=>Uh,FogExp2:()=>Ih,FramebufferTexture:()=>vf,FrontSide:()=>rr,Frustum:()=>ar,GLBufferAttribute:()=>Wf,GLSL1:()=>aM,GLSL3:()=>Zp,GreaterCompare:()=>Yy,GreaterDepth:()=>ry,GreaterEqualCompare:()=>Jy,GreaterEqualDepth:()=>iy,GreaterEqualStencilFunc:()=>Hy,GreaterStencilFunc:()=>ky,GridHelper:()=>tm,Group:()=>Pi,HalfFloatType:()=>Vl,HemisphereLight:()=>bu,HemisphereLightHelper:()=>em,IcosahedronGeometry:()=>nu,ImageBitmapLoader:()=>Uf,ImageLoader:()=>Vs,ImageUtils:()=>Ah,IncrementStencilOp:()=>Ly,IncrementWrapStencilOp:()=>Uy,InstancedBufferAttribute:()=>Gr,InstancedBufferGeometry:()=>Lu,InstancedInterleavedBuffer:()=>Gf,InstancedMesh:()=>Fh,Int16BufferAttribute:()=>nf,Int32BufferAttribute:()=>rf,Int8BufferAttribute:()=>Qp,IntType:()=>mm,InterleavedBuffer:()=>Va,InterleavedBufferAttribute:()=>Us,Interpolant:()=>zs,InterpolateDiscrete:()=>tl,InterpolateLinear:()=>nl,InterpolateSmooth:()=>wh,InvertStencilOp:()=>Ny,KeepStencilOp:()=>Ms,KeyframeTrack:()=>On,LOD:()=>Nh,LatheGeometry:()=>El,Layers:()=>Oa,LessCompare:()=>Xy,LessDepth:()=>ey,LessEqualCompare:()=>qy,LessEqualDepth:()=>ty,LessEqualStencilFunc:()=>By,LessStencilFunc:()=>zy,Light:()=>Ni,LightProbe:()=>Cu,Line:()=>Di,Line3:()=>Jf,LineBasicMaterial:()=>cn,LineCurve:()=>bl,LineCurve3:()=>qh,LineDashedMaterial:()=>xu,LineLoop:()=>Hh,LineSegments:()=>ti,LinearDisplayP3ColorSpace:()=>Hl,LinearFilter:()=>qt,LinearInterpolant:()=>Ul,LinearMipMapLinearFilter:()=>cy,LinearMipMapNearestFilter:()=>ly,LinearMipmapLinearFilter:()=>$i,LinearMipmapNearestFilter:()=>jo,LinearSRGBColorSpace:()=>or,LinearToneMapping:()=>I1,LinearTransfer:()=>rl,Loader:()=>vn,LoaderUtils:()=>zl,LoadingManager:()=>Nl,LoopOnce:()=>_y,LoopPingPong:()=>My,LoopRepeat:()=>yy,LuminanceAlphaFormat:()=>gy,LuminanceFormat:()=>my,MOUSE:()=>b_,Material:()=>rn,MaterialLoader:()=>Pu,MathUtils:()=>oM,Matrix3:()=>ze,Matrix4:()=>Ae,MaxEquation:()=>F_,Mesh:()=>vt,MeshBasicMaterial:()=>ei,MeshDepthMaterial:()=>ml,MeshDistanceMaterial:()=>gl,MeshLambertMaterial:()=>gu,MeshMatcapMaterial:()=>vu,MeshNormalMaterial:()=>mu,MeshPhongMaterial:()=>pu,MeshPhysicalMaterial:()=>du,MeshStandardMaterial:()=>Il,MeshToonMaterial:()=>fu,MinEquation:()=>z_,MirroredRepeatWrapping:()=>el,MixOperation:()=>P1,MultiplyBlending:()=>U_,MultiplyOperation:()=>kl,NearestFilter:()=>Bt,NearestMipMapLinearFilter:()=>oy,NearestMipMapNearestFilter:()=>ay,NearestMipmapLinearFilter:()=>Ra,NearestMipmapNearestFilter:()=>pm,NeutralToneMapping:()=>F1,NeverCompare:()=>Wy,NeverDepth:()=>$_,NeverStencilFunc:()=>Oy,NoBlending:()=>C_,NoColorSpace:()=>Ss,NoToneMapping:()=>nr,NormalAnimationBlendMode:()=>k1,NormalBlending:()=>P_,NotEqualCompare:()=>Zy,NotEqualDepth:()=>sy,NotEqualStencilFunc:()=>Vy,NumberKeyframeTrack:()=>Fs,Object3D:()=>ot,ObjectLoader:()=>If,ObjectSpaceNormalMap:()=>Ry,OctahedronGeometry:()=>Pl,OneFactor:()=>k_,OneMinusConstantAlphaFactor:()=>K_,OneMinusConstantColorFactor:()=>Z_,OneMinusDstAlphaFactor:()=>W_,OneMinusDstColorFactor:()=>j_,OneMinusSrcAlphaFactor:()=>Eh,OneMinusSrcColorFactor:()=>H_,OrthographicCamera:()=>Ba,P3Primaries:()=>al,PCFShadowMap:()=>dm,PCFSoftShadowMap:()=>C1,PMREMGenerator:()=>pl,Path:()=>Ns,PerspectiveCamera:()=>Dt,Plane:()=>Ci,PlaneGeometry:()=>Hr,PlaneHelper:()=>om,PointLight:()=>wu,PointLightHelper:()=>Qf,Points:()=>Gh,PointsMaterial:()=>yl,PolarGridHelper:()=>nm,PolyhedronGeometry:()=>Wr,PositionalAudio:()=>zf,PropertyBinding:()=>ut,PropertyMixer:()=>Nu,QuadraticBezierCurve:()=>Sl,QuadraticBezierCurve3:()=>wl,Quaternion:()=>gn,QuaternionKeyframeTrack:()=>Fr,QuaternionLinearInterpolant:()=>Mu,RED_GREEN_RGTC2_Format:()=>qp,RED_RGTC1_Format:()=>xy,REVISION:()=>M_,RGBADepthPacking:()=>Ey,RGBAFormat:()=>Qn,RGBAIntegerFormat:()=>Mm,RGBA_ASTC_10x10_Format:()=>Vp,RGBA_ASTC_10x5_Format:()=>Fp,RGBA_ASTC_10x6_Format:()=>Bp,RGBA_ASTC_10x8_Format:()=>kp,RGBA_ASTC_12x10_Format:()=>Hp,RGBA_ASTC_12x12_Format:()=>Gp,RGBA_ASTC_4x4_Format:()=>Pp,RGBA_ASTC_5x4_Format:()=>Lp,RGBA_ASTC_5x5_Format:()=>Ip,RGBA_ASTC_6x5_Format:()=>Up,RGBA_ASTC_6x6_Format:()=>Dp,RGBA_ASTC_8x5_Format:()=>Np,RGBA_ASTC_8x6_Format:()=>Op,RGBA_ASTC_8x8_Format:()=>zp,RGBA_BPTC_Format:()=>Sh,RGBA_ETC2_EAC_Format:()=>Cp,RGBA_PVRTC_2BPPV1_Format:()=>Ep,RGBA_PVRTC_4BPPV1_Format:()=>Tp,RGBA_S3TC_DXT1_Format:()=>yh,RGBA_S3TC_DXT3_Format:()=>Mh,RGBA_S3TC_DXT5_Format:()=>bh,RGBFormat:()=>fy,RGB_BPTC_SIGNED_Format:()=>Wp,RGB_BPTC_UNSIGNED_Format:()=>Xp,RGB_ETC1_Format:()=>Ap,RGB_ETC2_Format:()=>Rp,RGB_PVRTC_2BPPV1_Format:()=>wp,RGB_PVRTC_4BPPV1_Format:()=>Sp,RGB_S3TC_DXT1_Format:()=>_h,RGFormat:()=>vy,RGIntegerFormat:()=>ym,RawShaderMaterial:()=>uu,Ray:()=>Vr,Raycaster:()=>Xf,Rec709Primaries:()=>sl,RectAreaLight:()=>Au,RedFormat:()=>xm,RedIntegerFormat:()=>_m,ReinhardToneMapping:()=>U1,RenderTarget:()=>Rh,RepeatWrapping:()=>Qo,ReplaceStencilOp:()=>Py,ReverseSubtractEquation:()=>O_,RingGeometry:()=>iu,SIGNED_RED_GREEN_RGTC2_Format:()=>Yp,SIGNED_RED_RGTC1_Format:()=>jp,SRGBColorSpace:()=>Cn,SRGBTransfer:()=>gt,Scene:()=>ka,ShaderChunk:()=>je,ShaderLib:()=>gi,ShaderMaterial:()=>Sn,ShadowMaterial:()=>hu,Shape:()=>ir,ShapeGeometry:()=>ru,ShapePath:()=>hm,ShapeUtils:()=>Ii,ShortType:()=>uy,Skeleton:()=>zh,SkeletonHelper:()=>$f,SkinnedMesh:()=>Oh,Source:()=>Qi,Sphere:()=>nn,SphereGeometry:()=>Ll,Spherical:()=>qf,SphericalHarmonics3:()=>Ru,SplineCurve:()=>Tl,SpotLight:()=>Su,SpotLightHelper:()=>Kf,Sprite:()=>Dh,SpriteMaterial:()=>xl,SrcAlphaFactor:()=>Th,SrcAlphaSaturateFactor:()=>q_,SrcColorFactor:()=>V_,StaticCopyUsage:()=>iM,StaticDrawUsage:()=>ol,StaticReadUsage:()=>eM,StereoCamera:()=>Nf,StreamCopyUsage:()=>sM,StreamDrawUsage:()=>Qy,StreamReadUsage:()=>nM,StringKeyframeTrack:()=>Ki,SubtractEquation:()=>N_,SubtractiveBlending:()=>I_,TOUCH:()=>S_,TangentSpaceNormalMap:()=>Ay,TetrahedronGeometry:()=>su,Texture:()=>kt,TextureLoader:()=>Rf,TorusGeometry:()=>au,TorusKnotGeometry:()=>ou,Triangle:()=>er,TriangleFanDrawMode:()=>wy,TriangleStripDrawMode:()=>Sy,TrianglesDrawMode:()=>by,TubeGeometry:()=>lu,UVMapping:()=>zu,Uint16BufferAttribute:()=>ul,Uint32BufferAttribute:()=>dl,Uint8BufferAttribute:()=>ef,Uint8ClampedBufferAttribute:()=>tf,Uniform:()=>Vf,UniformsGroup:()=>Hf,UniformsLib:()=>ue,UniformsUtils:()=>j1,UnsignedByteType:()=>kr,UnsignedInt248Type:()=>ja,UnsignedInt5999Type:()=>dy,UnsignedIntType:()=>Cs,UnsignedShort4444Type:()=>gm,UnsignedShort5551Type:()=>vm,UnsignedShortType:()=>fm,VSMShadowMap:()=>Ri,Vector2:()=>te,Vector3:()=>A,Vector4:()=>pt,VectorKeyframeTrack:()=>Bs,VideoTexture:()=>gf,WebGL3DRenderTarget:()=>$p,WebGLArrayRenderTarget:()=>Kp,WebGLCoordinateSystem:()=>Ps,WebGLCubeRenderTarget:()=>Ph,WebGLMultipleRenderTargets:()=>um,WebGLRenderTarget:()=>zn,WebGLRenderer:()=>vl,WebGLUtils:()=>Q1,WebGPUCoordinateSystem:()=>ll,WireframeGeometry:()=>cu,WrapAroundEnding:()=>il,ZeroCurvatureEnding:()=>ws,ZeroFactor:()=>B_,ZeroSlopeEnding:()=>Ts,ZeroStencilOp:()=>Cy,createCanvasElement:()=>H1});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var M_="164",b_={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},S_={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},w_=0,T_=1,E_=2,A_=3,R_=0,dm=1,C1=2,Ri=3,rr=0,bn=1,Bl=2,C_=0,P_=1,L_=2,I_=3,U_=4,D_=5,zr=100,N_=101,O_=102,z_=103,F_=104,B_=200,k_=201,V_=202,H_=203,Th=204,Eh=205,G_=206,W_=207,X_=208,j_=209,q_=210,Y_=211,Z_=212,J_=213,K_=214,$_=0,Q_=1,ey=2,ty=3,ny=4,iy=5,ry=6,sy=7,kl=0,P1=1,L1=2,nr=0,I1=1,U1=2,D1=3,N1=4,O1=5,z1=6,F1=7,bp="attached",B1="detached",zu=300,sr=301,Br=302,Ko=303,$o=304,Xa=306,Qo=1e3,Ui=1001,el=1002,Bt=1003,pm=1004,ay=1004,Ra=1005,oy=1005,qt=1006,jo=1007,ly=1007,$i=1008,cy=1008,kr=1009,hy=1010,uy=1011,fm=1012,mm=1013,Cs=1014,$n=1015,Vl=1016,gm=1017,vm=1018,ja=1020,dy=35902,py=1021,fy=1022,Qn=1023,my=1024,gy=1025,As=1026,Ua=1027,xm=1028,_m=1029,vy=1030,ym=1031,Mm=1033,_h=33776,yh=33777,Mh=33778,bh=33779,Sp=35840,wp=35841,Tp=35842,Ep=35843,Ap=36196,Rp=37492,Cp=37496,Pp=37808,Lp=37809,Ip=37810,Up=37811,Dp=37812,Np=37813,Op=37814,zp=37815,Fp=37816,Bp=37817,kp=37818,Vp=37819,Hp=37820,Gp=37821,Sh=36492,Wp=36494,Xp=36495,xy=36283,jp=36284,qp=36285,Yp=36286,_y=2200,yy=2201,My=2202,tl=2300,nl=2301,wh=2302,ws=2400,Ts=2401,il=2402,k1=2500,bm=2501,by=0,Sy=1,wy=2,Ty=3200,Ey=3201,Ay=0,Ry=1,Ss="",Cn="srgb",or="srgb-linear",Fu="display-p3",Hl="display-p3-linear",rl="linear",gt="srgb",sl="rec709",al="p3",Cy=0,Ms=7680,Py=7681,Ly=7682,Iy=7683,Uy=34055,Dy=34056,Ny=5386,Oy=512,zy=513,Fy=514,By=515,ky=516,Vy=517,Hy=518,Gy=519,Wy=512,Xy=513,jy=514,qy=515,Yy=516,Zy=517,Jy=518,Ky=519,ol=35044,$y=35048,Qy=35040,eM=35045,tM=35049,nM=35041,iM=35046,rM=35050,sM=35042,aM="100",Zp="300 es",Ps=2e3,ll=2001,vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],J0=1234567,Rs=Math.PI/180,Da=180/Math.PI;function Nn(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(pn[255&i]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[255&e]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[63&t|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[255&n]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function Jp(i,e){return(i%e+e)%e}function qo(i,e,t){return(1-t)*i+t*e}function Mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var oM={DEG2RAD:Rs,RAD2DEG:Da,generateUUID:Nn,clamp:Ct,euclideanModulo:Jp,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:qo,damp:function(i,e,t,n){return qo(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(Jp(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(J0=i);let e=J0+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*Rs},radToDeg:function(i){return i*Da},isPowerOfTwo:function(i){return(i&i-1)==0&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*f,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*f,o*c);break;case"ZYZ":i.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Ve,denormalize:Mn},te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],g=r[0],m=r[3],v=r[6],x=r[1],_=r[4],y=r[7],w=r[2],b=r[5],S=r[8];return s[0]=a*g+o*x+l*w,s[3]=a*m+o*_+l*b,s[6]=a*v+o*y+l*S,s[1]=c*g+h*x+u*w,s[4]=c*m+h*_+u*b,s[7]=c*v+h*y+u*S,s[2]=d*g+p*x+f*w,s[5]=d*m+p*_+f*b,s[8]=d*v+p*y+f*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+n*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(r*c-h*n)*g,e[2]=(o*n-r*a)*g,e[3]=d*g,e[4]=(h*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(zd.makeScale(e,t)),this}rotate(e){return this.premultiply(zd.makeRotation(-e)),this}translate(e,t){return this.premultiply(zd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zd=new ze;function V1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var lM={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Ca(i,e){return new lM[i](e)}function cl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function H1(){let i=cl("canvas");return i.style.display="block",i}var K0={};function G1(i){i in K0||(K0[i]=!0,console.warn(i))}var $0=new ze().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Q0=new ze().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ac={[or]:{transfer:rl,primaries:sl,toReference:i=>i,fromReference:i=>i},[Cn]:{transfer:gt,primaries:sl,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Hl]:{transfer:rl,primaries:al,toReference:i=>i.applyMatrix3(Q0),fromReference:i=>i.applyMatrix3($0)},[Fu]:{transfer:gt,primaries:al,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Q0),fromReference:i=>i.applyMatrix3($0).convertLinearToSRGB()}},cM=new Set([or,Hl]),dt={enabled:!0,_workingColorSpace:or,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!cM.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Ac[e].toReference;return(0,Ac[t].fromReference)(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ac[i].primaries},getTransfer:function(i){return i===Ss?rl:Ac[i].transfer}};function La(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Fd(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var oa,Ah=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{oa===void 0&&(oa=cl("canvas")),oa.width=e.width,oa.height=e.height;let n=oa.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=oa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*La(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*La(t[n]/255)):t[n]=La(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hM=0,Qi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hM++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Bd(r[a].image)):s.push(Bd(r[a]))}else s=Bd(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Bd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ah.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var uM=0,kt=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uM++}),this.uuid=Nn(),this.name="",this.source=new Qi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qo:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case el:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Qo:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case el:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null,kt.DEFAULT_MAPPING=zu,kt.DEFAULT_ANISOTROPY=1;var pt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],g=l[2],m=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(p+1)/2,w=(v+1)/2,b=(h+d)/4,S=(u+g)/4,C=(f+m)/4;return _>y&&_>w?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=b/n,s=S/n):y>w?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=b/r,s=C/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=S/s,r=C/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+v-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rh=class extends vi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new kt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Qi(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Rh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Na=class extends kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kp=class extends zn{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Na(null,e,t,n),this.texture.isRenderTargetTexture=!0}},hl=class extends kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$p=class extends zn{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new hl(null,e,t,n),this.texture.isRenderTargetTexture=!0}},gn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(u!==g||l!==d||c!==p||h!==f){let m=1-o,v=l*d+c*p+h*f+u*g,x=v>=0?1:-1,_=1-v*v;if(_>Number.EPSILON){let w=Math.sqrt(_),b=Math.atan2(w,v*x);m=Math.sin(m*b)/w,o=Math.sin(o*b)/w}let y=o*x;if(l=l*m+d*y,c=c*m+p*y,h=h*m+f*y,u=u*m+g*y,m===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kd.copy(this).projectOnVector(e),this.sub(kd)}reflect(e){return this.sub(kd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kd=new A,eg=new gn,ln=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(s,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rc.copy(n.boundingBox)),Rc.applyMatrix4(e.matrixWorld),this.union(Rc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),Cc.subVectors(this.max,Lo),la.subVectors(e.a,Lo),ca.subVectors(e.b,Lo),ha.subVectors(e.c,Lo),Cr.subVectors(ca,la),Pr.subVectors(ha,ca),cs.subVectors(la,ha);let t=[0,-Cr.z,Cr.y,0,-Pr.z,Pr.y,0,-cs.z,cs.y,Cr.z,0,-Cr.x,Pr.z,0,-Pr.x,cs.z,0,-cs.x,-Cr.y,Cr.x,0,-Pr.y,Pr.x,0,-cs.y,cs.x,0];return!!Vd(t,la,ca,ha,Cc)&&(t=[1,0,0,0,1,0,0,0,1],!!Vd(t,la,ca,ha,Cc)&&(Pc.crossVectors(Cr,Pr),t=[Pc.x,Pc.y,Pc.z],Vd(t,la,ca,ha,Cc)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(pi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Gi=[new A,new A,new A,new A,new A,new A,new A,new A],pi=new A,Rc=new ln,la=new A,ca=new A,ha=new A,Cr=new A,Pr=new A,cs=new A,Lo=new A,Cc=new A,Pc=new A,hs=new A;function Vd(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){hs.fromArray(i,s);let o=r.x*Math.abs(hs.x)+r.y*Math.abs(hs.y)+r.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var dM=new ln,Io=new A,Hd=new A,nn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dM.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);let t=Io.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Io,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(Hd)),this.expandByPoint(Io.copy(e.center).sub(Hd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wi=new A,Gd=new A,Lc=new A,Lr=new A,Wd=new A,Ic=new A,Xd=new A,Vr=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Gd.copy(e).add(t).multiplyScalar(.5),Lc.copy(t).sub(e).normalize(),Lr.copy(this.origin).sub(Gd);let s=.5*e.distanceTo(t),a=-this.direction.dot(Lc),o=Lr.dot(this.direction),l=-Lr.dot(Lc),c=Lr.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Gd).addScaledVector(Lc,d),p}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),r=Wi.dot(Wi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,r,s){Wd.subVectors(t,e),Ic.subVectors(n,e),Xd.crossVectors(Wd,Ic);let a,o=this.direction.dot(Xd);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Lr.subVectors(this.origin,e);let l=a*this.direction.dot(Ic.crossVectors(Lr,Ic));if(l<0)return null;let c=a*this.direction.dot(Wd.cross(Lr));if(c<0||l+c>o)return null;let h=-a*Lr.dot(Xd);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class i{constructor(e,t,n,r,s,a,o,l,c,h,u,d,p,f,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,d,p,f,g,m)}set(e,t,n,r,s,a,o,l,c,h,u,d,p,f,g,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=r,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ua.setFromMatrixColumn(e,0).length(),s=1/ua.setFromMatrixColumn(e,1).length(),a=1/ua.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d+g*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pM,e,fM)}lookAt(e,t,n){let r=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ir.crossVectors(n,Un),Ir.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ir.crossVectors(n,Un)),Ir.normalize(),Uc.crossVectors(Un,Ir),r[0]=Ir.x,r[4]=Uc.x,r[8]=Un.x,r[1]=Ir.y,r[5]=Uc.y,r[9]=Un.y,r[2]=Ir.z,r[6]=Uc.z,r[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],g=n[6],m=n[10],v=n[14],x=n[3],_=n[7],y=n[11],w=n[15],b=r[0],S=r[4],C=r[8],F=r[12],O=r[1],L=r[5],N=r[9],V=r[13],W=r[2],j=r[6],q=r[10],Q=r[14],Y=r[3],ve=r[7],_e=r[11],$=r[15];return s[0]=a*b+o*O+l*W+c*Y,s[4]=a*S+o*L+l*j+c*ve,s[8]=a*C+o*N+l*q+c*_e,s[12]=a*F+o*V+l*Q+c*$,s[1]=h*b+u*O+d*W+p*Y,s[5]=h*S+u*L+d*j+p*ve,s[9]=h*C+u*N+d*q+p*_e,s[13]=h*F+u*V+d*Q+p*$,s[2]=f*b+g*O+m*W+v*Y,s[6]=f*S+g*L+m*j+v*ve,s[10]=f*C+g*N+m*q+v*_e,s[14]=f*F+g*V+m*Q+v*$,s[3]=x*b+_*O+y*W+w*Y,s[7]=x*S+_*L+y*j+w*ve,s[11]=x*C+_*N+y*q+w*_e,s[15]=x*F+_*V+y*Q+w*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],g=e[13],m=e[14],v=e[15],x=u*m*c-g*d*c+g*l*p-o*m*p-u*l*v+o*d*v,_=f*d*c-h*m*c-f*l*p+a*m*p+h*l*v-a*d*v,y=h*g*c-f*u*c+f*o*p-a*g*p-h*o*v+a*u*v,w=f*u*l-h*g*l-f*o*d+a*g*d+h*o*m-a*u*m,b=t*x+n*_+r*y+s*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return e[0]=x*S,e[1]=(g*d*s-u*m*s-g*r*p+n*m*p+u*r*v-n*d*v)*S,e[2]=(o*m*s-g*l*s+g*r*c-n*m*c-o*r*v+n*l*v)*S,e[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*p-n*l*p)*S,e[4]=_*S,e[5]=(h*m*s-f*d*s+f*r*p-t*m*p-h*r*v+t*d*v)*S,e[6]=(f*l*s-a*m*s-f*r*c+t*m*c+a*r*v-t*l*v)*S,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*p+t*l*p)*S,e[8]=y*S,e[9]=(f*u*s-h*g*s-f*n*p+t*g*p+h*n*v-t*u*v)*S,e[10]=(a*g*s-f*o*s+f*n*c-t*g*c-a*n*v+t*o*v)*S,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*S,e[12]=w*S,e[13]=(h*g*r-f*u*r+f*n*d-t*g*d-h*n*m+t*u*m)*S,e[14]=(f*o*r-a*g*r-f*n*l+t*g*l+a*n*m-t*o*m)*S,e[15]=(a*u*r-h*o*r+h*n*l-t*u*l-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,g=a*h,m=a*u,v=o*u,x=l*c,_=l*h,y=l*u,w=n.x,b=n.y,S=n.z;return r[0]=(1-(g+v))*w,r[1]=(p+y)*w,r[2]=(f-_)*w,r[3]=0,r[4]=(p-y)*b,r[5]=(1-(d+v))*b,r[6]=(m+x)*b,r[7]=0,r[8]=(f+_)*S,r[9]=(m-x)*S,r[10]=(1-(d+g))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ua.set(r[0],r[1],r[2]).length(),a=ua.set(r[4],r[5],r[6]).length(),o=ua.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],fi.copy(this);let l=1/s,c=1/a,h=1/o;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=c,fi.elements[5]*=c,fi.elements[6]*=c,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,t.setFromRotationMatrix(fi),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),p,f;if(o===Ps)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==ll)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(a-s),d=(t+e)*c,p=(n+r)*h,f,g;if(o===Ps)f=(a+s)*u,g=-2*u;else{if(o!==ll)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,g=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ua=new A,fi=new Ae,pM=new A(0,0,0),fM=new A(1,1,1),Ir=new A,Uc=new A,Un=new A,tg=new Ae,ng=new gn,Fn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ng.setFromEuler(this),this.setFromQuaternion(ng,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},mM=0,ig=new A,da=new gn,Xi=new Ae,Dc=new A,Uo=new A,gM=new A,vM=new gn,rg=new A(1,0,0),sg=new A(0,1,0),ag=new A(0,0,1),og={type:"added"},xM={type:"removed"},pa={type:"childadded",child:null},jd={type:"childremoved",child:null},ot=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mM++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new Fn,n=new gn,r=new A(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ae},normalMatrix:{value:new ze}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return da.setFromAxisAngle(e,t),this.quaternion.multiply(da),this}rotateOnWorldAxis(e,t){return da.setFromAxisAngle(e,t),this.quaternion.premultiply(da),this}rotateX(e){return this.rotateOnAxis(rg,e)}rotateY(e){return this.rotateOnAxis(sg,e)}rotateZ(e){return this.rotateOnAxis(ag,e)}translateOnAxis(e,t){return ig.copy(e).applyQuaternion(this.quaternion),this.position.add(ig.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rg,e)}translateY(e){return this.translateOnAxis(sg,e)}translateZ(e){return this.translateOnAxis(ag,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dc.copy(e):Dc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Uo,Dc,this.up):Xi.lookAt(Dc,Uo,this.up),this.quaternion.setFromRotationMatrix(Xi),r&&(Xi.extractRotation(r.matrixWorld),da.setFromRotationMatrix(Xi),this.quaternion.premultiply(da.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(og),pa.child=e,this.dispatchEvent(pa),pa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xM),jd.child=e,this.dispatchEvent(jd),jd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(og),pa.child=e,this.dispatchEvent(pa),pa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,gM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,vM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++){let o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};ot.DEFAULT_UP=new A(0,1,0),ot.DEFAULT_MATRIX_AUTO_UPDATE=!0,ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new A,ji=new A,qd=new A,qi=new A,fa=new A,ma=new A,lg=new A,Yd=new A,Zd=new A,Jd=new A,er=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mi.subVectors(e,t),r.cross(mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){mi.subVectors(r,t),ji.subVectors(n,t),qd.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(ji),l=mi.dot(qd),c=ji.dot(ji),h=ji.dot(qd),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,qi)!==null&&qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static isFrontFacing(e,t,n,r){return mi.subVectors(n,t),ji.subVectors(e,t),mi.cross(ji).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),.5*mi.cross(ji).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;fa.subVectors(r,n),ma.subVectors(s,n),Yd.subVectors(e,n);let l=fa.dot(Yd),c=ma.dot(Yd);if(l<=0&&c<=0)return t.copy(n);Zd.subVectors(e,r);let h=fa.dot(Zd),u=ma.dot(Zd);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(fa,a);Jd.subVectors(e,s);let p=fa.dot(Jd),f=ma.dot(Jd);if(f>=0&&p<=f)return t.copy(s);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(ma,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return lg.subVectors(s,r),o=(u-h)/(u-h+(p-f)),t.copy(r).addScaledVector(lg,o);let v=1/(m+g+d);return a=g*v,o=d*v,t.copy(n).addScaledVector(fa,a).addScaledVector(ma,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},W1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ur={h:0,s:0,l:0},Nc={h:0,s:0,l:0};function Kd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=dt.workingColorSpace){if(e=Jp(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Kd(a,s,e+1/3),this.g=Kd(a,s,e),this.b=Kd(a,s,e-1/3)}return dt.toWorkingColorSpace(this,r),this}setStyle(e,t=Cn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=W1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}copyLinearToSRGB(e){return this.r=Fd(e.r),this.g=Fd(e.g),this.b=Fd(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return dt.fromWorkingColorSpace(fn.copy(this),e),65536*Math.round(Ct(255*fn.r,0,255))+256*Math.round(Ct(255*fn.g,0,255))+Math.round(Ct(255*fn.b,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(fn.copy(this),t);let n=fn.r,r=fn.g,s=fn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Cn){dt.fromWorkingColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,r=fn.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Ur),this.setHSL(Ur.h+e,Ur.s+t,Ur.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ur),e.getHSL(Nc);let n=qo(Ur.h,Nc.h,t),r=qo(Ur.s,Nc.s,t),s=qo(Ur.l,Nc.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ge;ge.NAMES=W1;var _M=0,rn=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_M++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=1,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Th,this.blendDst=Eh,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==rr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Th&&(n.blendSrc=this.blendSrc),this.blendDst!==Eh&&(n.blendDst=this.blendDst),this.blendEquation!==zr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ei=class extends rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zi=yM();function yM(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Rn(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ct(i,-65504,65504),Zi.floatView[0]=i;let e=Zi.uint32View[0],t=e>>23&511;return Zi.baseTable[t]+((8388607&e)>>Zi.shiftTable[t])}function Xo(i){let e=i>>10;return Zi.uint32View[0]=Zi.mantissaTable[Zi.offsetTable[e]+(1023&i)]+Zi.exponentTable[e],Zi.floatView[0]}var MM={toHalfFloat:Rn,fromHalfFloat:Xo},Ft=new A,Oc=new te,tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ol,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return G1("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oc.fromBufferAttribute(this,t),Oc.applyMatrix3(e),this.setXY(t,Oc.x,Oc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ve(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array),r=Ve(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array),r=Ve(r,this.array),s=Ve(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ol&&(e.usage=this.usage),e}},Qp=class extends tt{constructor(e,t,n){super(new Int8Array(e),t,n)}},ef=class extends tt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},tf=class extends tt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},nf=class extends tt{constructor(e,t,n){super(new Int16Array(e),t,n)}},ul=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},rf=class extends tt{constructor(e,t,n){super(new Int32Array(e),t,n)}},dl=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},sf=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Xo(this.array[e*this.itemSize]);return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize]=Rn(t),this}getY(e){let t=Xo(this.array[e*this.itemSize+1]);return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+1]=Rn(t),this}getZ(e){let t=Xo(this.array[e*this.itemSize+2]);return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+2]=Rn(t),this}getW(e){let t=Xo(this.array[e*this.itemSize+3]);return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+3]=Rn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array)),this.array[e+0]=Rn(t),this.array[e+1]=Rn(n),this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array),r=Ve(r,this.array)),this.array[e+0]=Rn(t),this.array[e+1]=Rn(n),this.array[e+2]=Rn(r),this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array),r=Ve(r,this.array),s=Ve(s,this.array)),this.array[e+0]=Rn(t),this.array[e+1]=Rn(n),this.array[e+2]=Rn(r),this.array[e+3]=Rn(s),this}},ye=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},bM=0,Kn=new Ae,$d=new ot,ga=new A,Dn=new ln,Do=new ln,tn=new A,He=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bM++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(V1(e)?dl:ul)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return $d.lookAt(e),$d.updateMatrix(),this.applyMatrix4($d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ga).negate(),this.translate(ga.x,ga.y,ga.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ye(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Do.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Dn.min,Do.min),Dn.expandByPoint(tn),tn.addVectors(Dn.max,Do.max),Dn.expandByPoint(tn)):(Dn.expandByPoint(Do.min),Dn.expandByPoint(Do.max))}Dn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(tn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)tn.fromBufferAttribute(o,c),l&&(ga.fromBufferAttribute(e,c),tn.add(ga)),r=Math.max(r,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new A,l[C]=new A;let c=new A,h=new A,u=new A,d=new te,p=new te,f=new te,g=new A,m=new A;function v(C,F,O){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,O),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,F),f.fromBufferAttribute(s,O),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let L=1/(p.x*f.y-f.x*p.y);isFinite(L)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(L),o[C].add(g),o[F].add(g),o[O].add(g),l[C].add(m),l[F].add(m),l[O].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,F=x.length;C<F;++C){let O=x[C],L=O.start;for(let N=L,V=L+O.count;N<V;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new A,y=new A,w=new A,b=new A;function S(C){w.fromBufferAttribute(r,C),b.copy(w);let F=o[C];_.copy(F),_.sub(w.multiplyScalar(w.dot(F))).normalize(),y.crossVectors(b,F);let O=y.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,O)}for(let C=0,F=x.length;C<F;++C){let O=x[C],L=O.start;for(let N=L,V=L+O.count;N<V;N+=3)S(e.getX(N+0)),S(e.getX(N+1)),S(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new A,s=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let v=0;v<h;v++)d[f++]=c[p++]}return new tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cg=new Ae,us=new Vr,zc=new nn,hg=new A,va=new A,xa=new A,_a=new A,Qd=new A,Fc=new A,Bc=new te,kc=new te,Vc=new te,ug=new A,dg=new A,pg=new A,Hc=new A,Gc=new A,vt=class extends ot{constructor(e=new He,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Fc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Qd.fromBufferAttribute(u,e),a?Fc.addScaledVector(Qd,h):Fc.addScaledVector(Qd.sub(t),h))}t.add(Fc)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(s),us.copy(e.ray).recast(e.near),zc.containsPoint(us.origin)===!1&&(us.intersectSphere(zc,hg)===null||us.origin.distanceToSquared(hg)>(e.far-e.near)**2))return;cg.copy(s).invert(),us.copy(e.ray).applyMatrix4(cg),n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,us)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=a[m.materialIndex];for(let x=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));x<_;x+=3)r=Wc(this,v,e,n,c,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)r=Wc(this,a,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=a[m.materialIndex];for(let x=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<_;x+=3)r=Wc(this,v,e,n,c,h,u,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)r=Wc(this,a,e,n,c,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function Wc(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,va),i.getVertexPosition(l,xa),i.getVertexPosition(c,_a);let h=(function(u,d,p,f,g,m,v,x){let _;if(_=d.side===bn?f.intersectTriangle(v,m,g,!0,x):f.intersectTriangle(g,m,v,d.side===rr,x),_===null)return null;Gc.copy(x),Gc.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(Gc);return y<p.near||y>p.far?null:{distance:y,point:Gc.clone(),object:u}})(i,e,t,n,va,xa,_a,Hc);if(h){r&&(Bc.fromBufferAttribute(r,o),kc.fromBufferAttribute(r,l),Vc.fromBufferAttribute(r,c),h.uv=er.getInterpolation(Hc,va,xa,_a,Bc,kc,Vc,new te)),s&&(Bc.fromBufferAttribute(s,o),kc.fromBufferAttribute(s,l),Vc.fromBufferAttribute(s,c),h.uv1=er.getInterpolation(Hc,va,xa,_a,Bc,kc,Vc,new te)),a&&(ug.fromBufferAttribute(a,o),dg.fromBufferAttribute(a,l),pg.fromBufferAttribute(a,c),h.normal=er.getInterpolation(Hc,va,xa,_a,ug,dg,pg,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new A,materialIndex:0};er.getNormal(va,xa,_a,u.normal),h.face=u}return h}var Ls=class i extends He{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(g,m,v,x,_,y,w,b,S,C,F){let O=y/S,L=w/C,N=y/2,V=w/2,W=b/2,j=S+1,q=C+1,Q=0,Y=0,ve=new A;for(let _e=0;_e<q;_e++){let $=_e*L-V;for(let re=0;re<j;re++){let oe=re*O-N;ve[g]=oe*x,ve[m]=$*_,ve[v]=W,c.push(ve.x,ve.y,ve.z),ve[g]=0,ve[m]=0,ve[v]=b>0?1:-1,h.push(ve.x,ve.y,ve.z),u.push(re/S),u.push(1-_e/C),Q+=1}}for(let _e=0;_e<C;_e++)for(let $=0;$<S;$++){let re=d+$+j*_e,oe=d+$+j*(_e+1),T=d+($+1)+j*(_e+1),E=d+($+1)+j*_e;l.push(re,oe,E),l.push(oe,T,E),Y+=6}o.addGroup(p,Y,F),p+=Y,d+=Q}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,r,a,2),f("x","z","y",1,-1,e,n,-t,r,a,3),f("x","y","z",1,-1,e,t,n,r,s,4),f("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function za(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=za(i[t]);for(let r in n)e[r]=n[r]}return e}function X1(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var j1={clone:za,merge:yn},Sn=class extends rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=za(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fa=class extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Ps}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Dr=new A,fg=new te,mg=new te,Dt=class extends Fa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Da*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Rs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Da*Math.atan(Math.tan(.5*Rs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z)}getViewSize(e,t){return this.getViewBounds(e,fg,mg),t.subVectors(mg,fg)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Rs*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ya=-90,Ch=class extends ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Dt(ya,1,e,t);r.layers=this.layers,this.add(r);let s=new Dt(ya,1,e,t);s.layers=this.layers,this.add(s);let a=new Dt(ya,1,e,t);a.layers=this.layers,this.add(a);let o=new Dt(ya,1,e,t);o.layers=this.layers,this.add(o);let l=new Dt(ya,1,e,t);l.layers=this.layers,this.add(l);let c=new Dt(ya,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ps)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==ll)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Is=class extends kt{constructor(e,t,n,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:sr,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ph=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Is(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ls(5,5,5),s=new Sn({name:"CubemapFromEquirect",uniforms:za(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:0});s.uniforms.tEquirect.value=t;let a=new vt(r,s),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=qt),new Ch(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},ep=new A,SM=new A,wM=new ze,Ci=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ep.subVectors(n,t).cross(SM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ep),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wM.getNormalMatrix(e),r=this.coplanarPoint(ep).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new nn,Xc=new A,ar=class{constructor(e=new Ci,t=new Ci,n=new Ci,r=new Ci,s=new Ci,a=new Ci){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],f=r[9],g=r[10],m=r[11],v=r[12],x=r[13],_=r[14],y=r[15];if(n[0].setComponents(l-s,d-c,m-p,y-v).normalize(),n[1].setComponents(l+s,d+c,m+p,y+v).normalize(),n[2].setComponents(l+a,d+h,m+f,y+x).normalize(),n[3].setComponents(l-a,d-h,m-f,y-x).normalize(),n[4].setComponents(l-o,d-u,m-g,y-_).normalize(),t===Ps)n[5].setComponents(l+o,d+u,m+g,y+_).normalize();else{if(t!==ll)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,g,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Xc.x=r.normal.x>0?e.max.x:e.min.x,Xc.y=r.normal.y>0?e.max.y:e.min.y,Xc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function q1(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function TM(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}t.isInterleavedBufferAttribute&&(t=t.data);let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a._updateRange,h=a.updateRanges;if(i.bindBuffer(o,s),c.count===-1&&h.length===0&&i.bufferSubData(o,0,l),h.length!==0){for(let u=0,d=h.length;u<d;u++){let p=h[u];i.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}c.count!==-1&&(i.bufferSubData(o,c.offset*l.BYTES_PER_ELEMENT,l,c.offset,c.count),c.count=-1),a.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var Hr=class i extends He{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],g=[],m=[];for(let v=0;v<h;v++){let x=v*d-a;for(let _=0;_<c;_++){let y=_*u-s;f.push(y,-x,0),g.push(0,0,1),m.push(_/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let x=0;x<o;x++){let _=x+c*v,y=x+c*(v+1),w=x+1+c*(v+1),b=x+1+c*v;p.push(_,y,b),p.push(y,w,b)}this.setIndex(p),this.setAttribute("position",new ye(f,3)),this.setAttribute("normal",new ye(g,3)),this.setAttribute("uv",new ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},je={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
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
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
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
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return shadow;
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,sprite_vert:`uniform float rotation;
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
}`},ue={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},gi={basic:{uniforms:yn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:yn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ge(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:yn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:yn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:yn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ge(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:yn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:yn([ue.points,ue.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:yn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:yn([ue.common,ue.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:yn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:yn([ue.sprite,ue.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:yn([ue.common,ue.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:yn([ue.lights,ue.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};gi.physical={uniforms:yn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var jc={r:0,b:0,g:0},ps=new Fn,EM=new Ae;function AM(i,e,t,n,r,s,a){let o=new ge(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function g(m,v){m.getRGB(jc,X1(i)),n.buffers.color.setClear(jc.r,jc.g,jc.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let v=!1,x=f(m);x===null?g(o,h):x&&x.isColor&&(g(x,1),v=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil)},addToRenderList:function(m,v){let x=f(v);x&&(x.isCubeTexture||x.mapping===Xa)?(c===void 0&&(c=new vt(new Ls(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:za(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,y,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),ps.copy(v.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(EM.makeRotationFromEuler(ps)),c.material.toneMapped=dt.getTransfer(x.colorSpace)!==gt,u===x&&d===x.version&&p===i.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new vt(new Hr(2,2),new Sn({name:"BackgroundMaterial",uniforms:za(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=dt.getTransfer(x.colorSpace)!==gt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function RM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(v){return i.bindVertexArray(v)}function l(v){return i.deleteVertexArray(v)}function c(v){let x=[],_=[],y=[];for(let w=0;w<t;w++)x[w]=0,_[w]=0,y[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:_,attributeDivisors:y,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let x=0,_=v.length;x<_;x++)v[x]=0}function u(v){d(v,0)}function d(v,x){let _=s.newAttributes,y=s.enabledAttributes,w=s.attributeDivisors;_[v]=1,y[v]===0&&(i.enableVertexAttribArray(v),y[v]=1),w[v]!==x&&(i.vertexAttribDivisor(v,x),w[v]=x)}function p(){let v=s.newAttributes,x=s.enabledAttributes;for(let _=0,y=x.length;_<y;_++)x[_]!==v[_]&&(i.disableVertexAttribArray(_),x[_]=0)}function f(v,x,_,y,w,b,S){S===!0?i.vertexAttribIPointer(v,x,_,w,b):i.vertexAttribPointer(v,x,_,y,w,b)}function g(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(v,x,_,y,w){let b=!1,S=(function(C,F,O){let L=O.wireframe===!0,N=n[C.id];N===void 0&&(N={},n[C.id]=N);let V=N[F.id];V===void 0&&(V={},N[F.id]=V);let W=V[L];return W===void 0&&(W=c(i.createVertexArray()),V[L]=W),W})(y,_,x);s!==S&&(s=S,o(s.object)),b=(function(C,F,O,L){let N=s.attributes,V=F.attributes,W=0,j=O.getAttributes();for(let q in j)if(j[q].location>=0){let Q=N[q],Y=V[q];if(Y===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),Q===void 0||Q.attribute!==Y||Y&&Q.data!==Y.data)return!0;W++}return s.attributesNum!==W||s.index!==L})(v,y,_,w),b&&(function(C,F,O,L){let N={},V=F.attributes,W=0,j=O.getAttributes();for(let q in j)if(j[q].location>=0){let Q=V[q];Q===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor));let Y={};Y.attribute=Q,Q&&Q.data&&(Y.data=Q.data),N[q]=Y,W++}s.attributes=N,s.attributesNum=W,s.index=L})(v,y,_,w),w!==null&&e.update(w,i.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,(function(C,F,O,L){h();let N=L.attributes,V=O.getAttributes(),W=F.defaultAttributeValues;for(let j in V){let q=V[j];if(q.location>=0){let Q=N[j];if(Q===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let Y=Q.normalized,ve=Q.itemSize,_e=e.get(Q);if(_e===void 0)continue;let $=_e.buffer,re=_e.type,oe=_e.bytesPerElement,T=re===i.INT||re===i.UNSIGNED_INT||Q.gpuType===mm;if(Q.isInterleavedBufferAttribute){let E=Q.data,z=E.stride,X=Q.offset;if(E.isInstancedInterleavedBuffer){for(let U=0;U<q.locationSize;U++)d(q.location+U,E.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=E.meshPerAttribute*E.count)}else for(let U=0;U<q.locationSize;U++)u(q.location+U);i.bindBuffer(i.ARRAY_BUFFER,$);for(let U=0;U<q.locationSize;U++)f(q.location+U,ve/q.locationSize,re,Y,z*oe,(X+ve/q.locationSize*U)*oe,T)}else{if(Q.isInstancedBufferAttribute){for(let E=0;E<q.locationSize;E++)d(q.location+E,Q.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let E=0;E<q.locationSize;E++)u(q.location+E);i.bindBuffer(i.ARRAY_BUFFER,$);for(let E=0;E<q.locationSize;E++)f(q.location+E,ve/q.locationSize,re,Y,ve*oe,ve/q.locationSize*E*oe,T)}}else if(W!==void 0){let Y=W[j];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(q.location,Y);break;case 3:i.vertexAttrib3fv(q.location,Y);break;case 4:i.vertexAttrib4fv(q.location,Y);break;default:i.vertexAttrib1fv(q.location,Y)}}}}p()})(v,x,_,y),w!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let v in n){let x=n[v];for(let _ in x){let y=x[_];for(let w in y)l(y[w].object),delete y[w];delete x[_]}delete n[v]}},releaseStatesOfGeometry:function(v){if(n[v.id]===void 0)return;let x=n[v.id];for(let _ in x){let y=x[_];for(let w in y)l(y[w].object),delete y[w];delete x[_]}delete n[v.id]},releaseStatesOfProgram:function(v){for(let x in n){let _=n[x];if(_[v.id]===void 0)continue;let y=_[v.id];for(let w in y)l(y[w].object),delete y[w];delete _[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function CM(i,e,t){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let c=0;c<o;c++)this.render(s[c],a[c]);else{l.multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let h=0;h<o;h++)c+=a[h];t.update(c,n,1)}},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u];for(let u=0;u<l.length;u++)t.update(h,n,l[u])}}}function PM(i,e,t,n){let r;function s(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(u){return u===Qn||n.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let d=u===Vl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==kr&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==$n&&!d)},precision:a,logarithmicDepthBuffer:l,maxTextures:c,maxVertexTextures:h,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:h>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function LM(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Ci,o=new ze,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=d+4*f,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,_=d;x!==f;++x,_+=4)a.copy(h[x]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!r||p===null||p.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let v=s?0:n,x=4*v,_=m.clippingState||null;l.value=_,_=c(p,u,x,d);for(let y=0;y!==x;++y)_[y]=t[y];m.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function IM(i){let e=new WeakMap;function t(r,s){return s===Ko?r.mapping=sr:s===$o&&(r.mapping=Br),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===Ko||s===$o){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Ph(a.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var Ba=class extends Fa{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gg=[.125,.215,.35,.446,.526,.582],No=20,tp=new Ba,vg=new ge,np=null,ip=0,rp=0,sp=!1,bs=(1+Math.sqrt(5))/2,Ma=1/bs,xg=[new A(-bs,Ma,0),new A(bs,Ma,0),new A(-Ma,0,bs),new A(Ma,0,bs),new A(0,bs,-Ma),new A(0,bs,Ma),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],pl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){np=this._renderer.getRenderTarget(),ip=this._renderer.getActiveCubeFace(),rp=this._renderer.getActiveMipmapLevel(),sp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(np,ip,rp),this._renderer.xr.enabled=sp,e.scissorTest=!1,qc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sr||e.mapping===Br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),np=this._renderer.getRenderTarget(),ip=this._renderer.getActiveCubeFace(),rp=this._renderer.getActiveMipmapLevel(),sp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Vl,format:Qn,colorSpace:or,depthBuffer:!1},r=_g(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_g(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+gg.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=gg[d-a+4-1]:d===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,v=1+g,x=[m,m,v,m,v,v,m,m,v,v,m,v],_=6,y=6,w=3,b=2,S=1,C=new Float32Array(w*y*_),F=new Float32Array(b*y*_),O=new Float32Array(S*y*_);for(let N=0;N<_;N++){let V=N%3*2/3-1,W=N>2?0:-1,j=[V,W,0,V+2/3,W,0,V+2/3,W+1,0,V,W,0,V+2/3,W+1,0,V,W+1,0];C.set(j,w*y*N),F.set(x,b*y*N);let q=[N,N,N,N,N,N];O.set(q,S*y*N)}let L=new He;L.setAttribute("position",new tt(C,w)),L.setAttribute("uv",new tt(F,b)),L.setAttribute("faceIndex",new tt(O,S)),o.push(L),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(No),h=new A(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:No,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Sm(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,tp)}_sceneToCubeUV(e,t,n,r){let s=new Dt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(vg),l.toneMapping=nr,l.autoClear=!1;let u=new ei({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),d=new vt(new Ls,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(vg),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(s.up.set(0,a[g],0),s.lookAt(o[g],0,0)):m===1?(s.up.set(0,0,a[g]),s.lookAt(0,o[g],0)):(s.up.set(0,a[g],0),s.lookAt(0,0,o[g]));let v=this._cubeSize;qc(r,m*v,g>2?v:0,v,v),l.setRenderTarget(r),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===sr||e.mapping===Br;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yg());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new vt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;qc(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,tp)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=xg[(r-s-1)%xg.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new vt(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):No;g>No&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],v=0;for(let y=0;y<No;++y){let w=y/f,b=Math.exp(-w*w/2);m.push(b),y===0?v+=b:y<g&&(v+=2*b)}for(let y=0;y<m.length;y++)m[y]=m[y]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;let _=this._sizeLods[r];qc(t,3*_*(r>x-4?r-x+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,tp)}};function _g(i,e,t){let n=new zn(i,e,t);return n.texture.mapping=Xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function yg(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sm(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Mg(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Sm(){return`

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
	`}function UM(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===Ko||s===$o,o=s===sr||s===Br;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new pl(i)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new pl(i)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",n),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function DM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function NM(i,e,t,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let m=0,v=g.length;m<v;m+=3){let x=g[m+0],_=g[m+1],y=g[m+2];c.push(x,_,_,y,y,x)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,v=g.length/3-1;m<v;m+=3){let x=m+0,_=m+1,y=m+2;c.push(x,_,_,y,y,x)}}}let p=new(V1(c)?dl:ul)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],i.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function OM(i,e,t){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let u=0;u<c;u++)this.render(o[u]/s,l[u]);else{h.multiDrawElementsWEBGL(n,l,0,r,o,0,c);let u=0;for(let d=0;d<c;d++)u+=l[d];t.update(u,n,1)}},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p];for(let p=0;p<h.length;p++)t.update(d,n,h[p])}}}function zM(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function FM(i,e,t){let n=new WeakMap,r=new pt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let C=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),f===!0&&(x=3);let _=a.attributes.position.count*x,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*y*4*h),b=new Na(w,_,y,h);b.type=$n,b.needsUpdate=!0;let S=4*x;for(let F=0;F<h;F++){let O=g[F],L=m[F],N=v[F],V=_*y*4*F;for(let W=0;W<O.count;W++){let j=W*S;d===!0&&(r.fromBufferAttribute(O,W),w[V+j+0]=r.x,w[V+j+1]=r.y,w[V+j+2]=r.z,w[V+j+3]=0),p===!0&&(r.fromBufferAttribute(L,W),w[V+j+4]=r.x,w[V+j+5]=r.y,w[V+j+6]=r.z,w[V+j+7]=0),f===!0&&(r.fromBufferAttribute(N,W),w[V+j+8]=r.x,w[V+j+9]=r.y,w[V+j+10]=r.z,w[V+j+11]=N.itemSize===4?r.w:1)}}u={count:h,texture:b,size:new te(_,y)},n.set(a,u),a.addEventListener("dispose",C)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function BM(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var fl=class extends kt{constructor(e,t,n,r,s,a,o,l,c,h){if((h=h!==void 0?h:As)!==As&&h!==Ua)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===As&&(n=Cs),n===void 0&&h===Ua&&(n=ja),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Bt,this.minFilter=l!==void 0?l:Bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Y1=new kt,Z1=new fl(1,1);Z1.compareFunction=515;var J1=new Na,K1=new hl,$1=new Is,bg=[],Sg=[],wg=new Float32Array(16),Tg=new Float32Array(9),Eg=new Float32Array(4);function qa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=bg[r];if(s===void 0&&(s=new Float32Array(r),bg[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bu(i,e){let t=Sg[e];t===void 0&&(t=new Int32Array(e),Sg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function VM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function HM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function GM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function WM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Eg.set(n),i.uniformMatrix2fv(this.addr,!1,Eg),Zt(t,n)}}function XM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Tg.set(n),i.uniformMatrix3fv(this.addr,!1,Tg),Zt(t,n)}}function jM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;wg.set(n),i.uniformMatrix4fv(this.addr,!1,wg),Zt(t,n)}}function qM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function YM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function ZM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function JM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function KM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $M(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function QM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function eb(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function tb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s=this.type===i.SAMPLER_2D_SHADOW?Z1:Y1;t.setTexture2D(e||s,r)}function nb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||K1,r)}function ib(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||$1,r)}function rb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||J1,r)}function sb(i,e){i.uniform1fv(this.addr,e)}function ab(i,e){let t=qa(e,this.size,2);i.uniform2fv(this.addr,t)}function ob(i,e){let t=qa(e,this.size,3);i.uniform3fv(this.addr,t)}function lb(i,e){let t=qa(e,this.size,4);i.uniform4fv(this.addr,t)}function cb(i,e){let t=qa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hb(i,e){let t=qa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ub(i,e){let t=qa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function db(i,e){i.uniform1iv(this.addr,e)}function pb(i,e){i.uniform2iv(this.addr,e)}function fb(i,e){i.uniform3iv(this.addr,e)}function mb(i,e){i.uniform4iv(this.addr,e)}function gb(i,e){i.uniform1uiv(this.addr,e)}function vb(i,e){i.uniform2uiv(this.addr,e)}function xb(i,e){i.uniform3uiv(this.addr,e)}function _b(i,e){i.uniform4uiv(this.addr,e)}function yb(i,e,t){let n=this.cache,r=e.length,s=Bu(t,r);Yt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Y1,s[a])}function Mb(i,e,t){let n=this.cache,r=e.length,s=Bu(t,r);Yt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||K1,s[a])}function bb(i,e,t){let n=this.cache,r=e.length,s=Bu(t,r);Yt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||$1,s[a])}function Sb(i,e,t){let n=this.cache,r=e.length,s=Bu(t,r);Yt(n,s)||(i.uniform1iv(this.addr,s),Zt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||J1,s[a])}var af=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return kM;case 35664:return VM;case 35665:return HM;case 35666:return GM;case 35674:return WM;case 35675:return XM;case 35676:return jM;case 5124:case 35670:return qM;case 35667:case 35671:return YM;case 35668:case 35672:return ZM;case 35669:case 35673:return JM;case 5125:return KM;case 36294:return $M;case 36295:return QM;case 36296:return eb;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return rb}})(t.type)}},of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return sb;case 35664:return ab;case 35665:return ob;case 35666:return lb;case 35674:return cb;case 35675:return hb;case 35676:return ub;case 5124:case 35670:return db;case 35667:case 35671:return pb;case 35668:case 35672:return fb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return vb;case 36295:return xb;case 36296:return _b;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return Mb;case 35680:case 36300:case 36308:case 36293:return bb;case 36289:case 36303:case 36311:case 36292:return Sb}})(t.type)}},lf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},ap=/(\w+)(\])?(\[|\.)?/g;function Ag(i,e){i.seq.push(e),i.map[e.id]=e}function wb(i,e,t){let n=i.name,r=n.length;for(ap.lastIndex=0;;){let s=ap.exec(n),a=ap.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Ag(t,c===void 0?new af(o,i,e):new of(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new lf(o),Ag(t,h)),t=h}}}var Ia=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);wb(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Rg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Tb=37297,Eb=0;function Cg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(i.getShaderSource(e),a)}return r}function Ab(i,e){let t=(function(n){let r=dt.getPrimaries(dt.workingColorSpace),s=dt.getPrimaries(n),a;switch(r===s?a="":r===al&&s===sl?a="LinearDisplayP3ToLinearSRGB":r===sl&&s===al&&(a="LinearSRGBToLinearDisplayP3"),n){case or:case Hl:return[a,"LinearTransferOETF"];case Cn:case Fu:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Rb(i,e){let t;switch(e){case I1:t="Linear";break;case U1:t="Reinhard";break;case D1:t="OptimizedCineon";break;case N1:t="ACESFilmic";break;case z1:t="AgX";break;case F1:t="Neutral";break;case O1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Oo(i){return i!==""}function Pg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cb=/^[ \t]*#include +<([\w\d./]+)>/gm;function cf(i){return i.replace(Cb,Lb)}var Pb=new Map;function Lb(i,e){let t=je[e];if(t===void 0){let n=Pb.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return cf(t)}var Ib=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ig(i){return i.replace(Ib,Ub)}function Ub(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ug(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Db(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(L){let N="SHADOWMAP_TYPE_BASIC";return L.shadowMapType===dm?N="SHADOWMAP_TYPE_PCF":L.shadowMapType===C1?N="SHADOWMAP_TYPE_PCF_SOFT":L.shadowMapType===Ri&&(N="SHADOWMAP_TYPE_VSM"),N})(t),c=(function(L){let N="ENVMAP_TYPE_CUBE";if(L.envMap)switch(L.envMapMode){case sr:case Br:N="ENVMAP_TYPE_CUBE";break;case Xa:N="ENVMAP_TYPE_CUBE_UV"}return N})(t),h=(function(L){let N="ENVMAP_MODE_REFLECTION";return L.envMap&&L.envMapMode===Br&&(N="ENVMAP_MODE_REFRACTION"),N})(t),u=(function(L){let N="ENVMAP_BLENDING_NONE";if(L.envMap)switch(L.combine){case kl:N="ENVMAP_BLENDING_MULTIPLY";break;case P1:N="ENVMAP_BLENDING_MIX";break;case L1:N="ENVMAP_BLENDING_ADD"}return N})(t),d=(function(L){let N=L.envMapCubeUVHeight;if(N===null)return null;let V=Math.log2(N)-2,W=1/N;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:W,maxMip:V}})(t),p=(function(L){return[L.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",L.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)})(t),f=(function(L){let N=[];for(let V in L){let W=L[V];W!==!1&&N.push("#define "+V+" "+W)}return N.join(`
`)})(s),g=r.createProgram(),m,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oo).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oo).join(`
`),v.length>0&&(v+=`
`)):(m=[Ug(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),v=[Ug(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==nr?"#define TONE_MAPPING":"",t.toneMapping!==nr?je.tonemapping_pars_fragment:"",t.toneMapping!==nr?Rb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Ab("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oo).join(`
`)),a=cf(a),a=Pg(a,t),a=Lg(a,t),o=cf(o),o=Pg(o,t),o=Lg(o,t),a=Ig(a),o=Ig(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===Zp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let _=x+m+a,y=x+v+o,w=Rg(r,r.VERTEX_SHADER,_),b=Rg(r,r.FRAGMENT_SHADER,y);function S(L){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(g).trim(),V=r.getShaderInfoLog(w).trim(),W=r.getShaderInfoLog(b).trim(),j=!0,q=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,w,b);else{let Q=Cg(r,w,"vertex"),Y=Cg(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+Q+`
`+Y)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):V!==""&&W!==""||(q=!1);q&&(L.diagnostics={runnable:j,programLog:N,vertexShader:{log:V,prefix:m},fragmentShader:{log:W,prefix:v}})}r.deleteShader(w),r.deleteShader(b),C=new Ia(r,g),F=(function(N,V){let W={},j=N.getProgramParameter(V,N.ACTIVE_ATTRIBUTES);for(let q=0;q<j;q++){let Q=N.getActiveAttrib(V,q),Y=Q.name,ve=1;Q.type===N.FLOAT_MAT2&&(ve=2),Q.type===N.FLOAT_MAT3&&(ve=3),Q.type===N.FLOAT_MAT4&&(ve=4),W[Y]={type:Q.type,location:N.getAttribLocation(V,Y),locationSize:ve}}return W})(r,g)}let C,F;r.attachShader(g,w),r.attachShader(g,b),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g),this.getUniforms=function(){return C===void 0&&S(this),C},this.getAttributes=function(){return F===void 0&&S(this),F};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(g,Tb)),O},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Eb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=b,this}var Nb=0,hf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uf(e),t.set(e,n)),n}},uf=class{constructor(e){this.id=Nb++,this.code=e,this.usedTimes=0}};function Ob(i,e,t,n,r,s,a){let o=new Oa,l=new hf,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,x,_,y){let w=_.fog,b=y.geometry,S=m.isMeshStandardMaterial?_.environment:null,C=(m.isMeshStandardMaterial?t:e).get(m.envMap||S),F=C&&C.mapping===Xa?C.image.height:null,O=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let L=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,N=L!==void 0?L.length:0,V,W,j,q,Q=0;if(b.morphAttributes.position!==void 0&&(Q=1),b.morphAttributes.normal!==void 0&&(Q=2),b.morphAttributes.color!==void 0&&(Q=3),O){let as=gi[O];V=as.vertexShader,W=as.fragmentShader}else V=m.vertexShader,W=m.fragmentShader,l.update(m),j=l.getVertexShaderID(m),q=l.getFragmentShaderID(m);let Y=i.getRenderTarget(),ve=y.isInstancedMesh===!0,_e=y.isBatchedMesh===!0,$=!!m.map,re=!!m.matcap,oe=!!C,T=!!m.aoMap,E=!!m.lightMap,z=!!m.bumpMap,X=!!m.normalMap,U=!!m.displacementMap,P=!!m.emissiveMap,B=!!m.metalnessMap,M=!!m.roughnessMap,I=m.anisotropy>0,D=m.clearcoat>0,k=m.dispersion>0,G=m.iridescence>0,se=m.sheen>0,ne=m.transmission>0,ie=I&&!!m.anisotropyMap,Le=D&&!!m.clearcoatMap,ce=D&&!!m.clearcoatNormalMap,Me=D&&!!m.clearcoatRoughnessMap,De=G&&!!m.iridescenceMap,Ze=G&&!!m.iridescenceThicknessMap,Se=se&&!!m.sheenColorMap,Ne=se&&!!m.sheenRoughnessMap,Ye=!!m.specularMap,yt=!!m.specularColorMap,Te=!!m.specularIntensityMap,Ke=ne&&!!m.transmissionMap,qe=ne&&!!m.thicknessMap,It=!!m.gradientMap,jt=!!m.alphaMap,en=m.alphaTest>0,Z=!!m.alphaHash,qn=!!m.extensions,ci=nr;m.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(ci=i.toneMapping));let Tt={shaderID:O,shaderType:m.type,shaderName:m.name,vertexShader:V,fragmentShader:W,defines:m.defines,customVertexShaderID:j,customFragmentShaderID:q,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:_e,instancing:ve,instancingColor:ve&&y.instanceColor!==null,instancingMorph:ve&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:or,alphaToCoverage:!!m.alphaToCoverage,map:$,matcap:re,envMap:oe,envMapMode:oe&&C.mapping,envMapCubeUVHeight:F,aoMap:T,lightMap:E,bumpMap:z,normalMap:X,displacementMap:d&&U,emissiveMap:P,normalMapObjectSpace:X&&m.normalMapType===1,normalMapTangentSpace:X&&m.normalMapType===0,metalnessMap:B,roughnessMap:M,anisotropy:I,anisotropyMap:ie,clearcoat:D,clearcoatMap:Le,clearcoatNormalMap:ce,clearcoatRoughnessMap:Me,dispersion:k,iridescence:G,iridescenceMap:De,iridescenceThicknessMap:Ze,sheen:se,sheenColorMap:Se,sheenRoughnessMap:Ne,specularMap:Ye,specularColorMap:yt,specularIntensityMap:Te,transmission:ne,transmissionMap:Ke,thicknessMap:qe,gradientMap:It,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:jt,alphaTest:en,alphaHash:Z,combine:m.combine,mapUv:$&&g(m.map.channel),aoMapUv:T&&g(m.aoMap.channel),lightMapUv:E&&g(m.lightMap.channel),bumpMapUv:z&&g(m.bumpMap.channel),normalMapUv:X&&g(m.normalMap.channel),displacementMapUv:U&&g(m.displacementMap.channel),emissiveMapUv:P&&g(m.emissiveMap.channel),metalnessMapUv:B&&g(m.metalnessMap.channel),roughnessMapUv:M&&g(m.roughnessMap.channel),anisotropyMapUv:ie&&g(m.anisotropyMap.channel),clearcoatMapUv:Le&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:ce&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&g(m.sheenRoughnessMap.channel),specularMapUv:Ye&&g(m.specularMap.channel),specularColorMapUv:yt&&g(m.specularColorMap.channel),specularIntensityMapUv:Te&&g(m.specularIntensityMap.channel),transmissionMapUv:Ke&&g(m.transmissionMap.channel),thicknessMapUv:qe&&g(m.thicknessMap.channel),alphaMapUv:jt&&g(m.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(X||I),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!b.attributes.uv&&($||jt),fog:!!w,useFog:m.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:y.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:Q,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:ci,useLegacyLights:i._useLegacyLights,decodeVideoTexture:$&&m.map.isVideoTexture===!0&&dt.getTransfer(m.map.colorSpace)===gt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===bn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:qn&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:qn&&m.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)v.push(x),v.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)})(v,m),(function(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.skinning&&o.enable(4),_.morphTargets&&o.enable(5),_.morphNormals&&o.enable(6),_.morphColors&&o.enable(7),_.premultipliedAlpha&&o.enable(8),_.shadowMapEnabled&&o.enable(9),_.useLegacyLights&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.alphaToCoverage&&o.enable(20),x.push(o.mask)})(v,m),v.push(i.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],x;if(v){let _=gi[v];x=j1.clone(_.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,v){let x;for(let _=0,y=h.length;_<y;_++){let w=h[_];if(w.cacheKey===v){x=w,++x.usedTimes;break}}return x===void 0&&(x=new Db(i,v,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function zb(){let i=new WeakMap;return{get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function Fb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ng(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,l,c,h,u){let d=i[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},i[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=i.length;a<o;a++){let l=i[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Fb),n.length>1&&n.sort(o||Dg),r.length>1&&r.sort(o||Dg)}}}function Bb(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Ng,i.set(e,[r])):t>=n.length?(r=new Ng,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function kb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new ge};break;case"SpotLight":t={position:new A,direction:new A,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new A,halfWidth:new A,halfHeight:new A}}return i[e.id]=t,t}}}var Vb=0;function Hb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gb(i){let e=new kb,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":c={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new A);let r=new A,s=new Ae,a=new Ae;return{setup:function(o,l){let c=0,h=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,p=0,f=0,g=0,m=0,v=0,x=0,_=0,y=0,w=0,b=0;o.sort(Hb);let S=l===!0?Math.PI:1;for(let F=0,O=o.length;F<O;F++){let L=o[F],N=L.color,V=L.intensity,W=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)c+=N.r*V*S,h+=N.g*V*S,u+=N.b*V*S;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],V);b++}else if(L.isDirectionalLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity*S),L.castShadow){let Q=L.shadow,Y=t.get(L);Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=L.shadow.matrix,v++}n.directional[d]=q,d++}else if(L.isSpotLight){let q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(N).multiplyScalar(V*S),q.distance=W,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[f]=q;let Q=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,Q.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[f]=Q.matrix,L.castShadow){let Y=t.get(L);Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.spotShadow[f]=Y,n.spotShadowMap[f]=j,_++}f++}else if(L.isRectAreaLight){let q=e.get(L);q.color.copy(N).multiplyScalar(V),q.halfWidth.set(.5*L.width,0,0),q.halfHeight.set(0,.5*L.height,0),n.rectArea[g]=q,g++}else if(L.isPointLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity*S),q.distance=L.distance,q.decay=L.decay,L.castShadow){let Q=L.shadow,Y=t.get(L);Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,Y.shadowCameraNear=Q.camera.near,Y.shadowCameraFar=Q.camera.far,n.pointShadow[p]=Y,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=L.shadow.matrix,x++}n.point[p]=q,p++}else if(L.isHemisphereLight){let q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(V*S),q.groundColor.copy(L.groundColor).multiplyScalar(V*S),n.hemi[m]=q,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=u;let C=n.hash;C.directionalLength===d&&C.pointLength===p&&C.spotLength===f&&C.rectAreaLength===g&&C.hemiLength===m&&C.numDirectionalShadows===v&&C.numPointShadows===x&&C.numSpotShadows===_&&C.numSpotMaps===y&&C.numLightProbes===b||(n.directional.length=d,n.spot.length=f,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+y-w,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,C.directionalLength=d,C.pointLength=p,C.spotLength=f,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=v,C.numPointShadows=x,C.numSpotShadows=_,C.numSpotMaps=y,C.numLightProbes=b,n.version=Vb++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let v=o[g];if(v.isDirectionalLight){let x=n.directional[c];x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),c++}else if(v.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),u++}else if(v.isRectAreaLight){let x=n.rectArea[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),a.identity(),s.copy(v.matrixWorld),s.premultiply(f),a.extractRotation(s),x.halfWidth.set(.5*v.width,0,0),x.halfHeight.set(0,.5*v.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(f),p++}}},state:n}}function Og(i){let e=new Gb(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(s){e.setup(t,s)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Wb(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new Og(i),e.set(t,[s])):n>=r.length?(s=new Og(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}var ml=class extends rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gl=class extends rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xb(i,e,t){let n=new ar,r=new te,s=new te,a=new pt,o=new ml({depthPacking:3201}),l=new gl,c={},h=t.maxTextureSize,u={[rr]:bn,[bn]:rr,2:2},d=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new He;f.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new vt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dm;let v=this.type;function x(b,S){let C=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new zn(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(S,null,C,d,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(S,null,C,p,g,null)}function _(b,S,C,F){let O=null,L=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)O=L;else if(O=C.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let N=O.uuid,V=S.uuid,W=c[N];W===void 0&&(W={},c[N]=W);let j=W[V];j===void 0&&(j=O.clone(),W[V]=j,S.addEventListener("dispose",w)),O=j}return O.visible=S.visible,O.wireframe=S.wireframe,O.side=F===Ri?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:u[S.side],O.alphaMap=S.alphaMap,O.alphaTest=S.alphaTest,O.map=S.map,O.clipShadows=S.clipShadows,O.clippingPlanes=S.clippingPlanes,O.clipIntersection=S.clipIntersection,O.displacementMap=S.displacementMap,O.displacementScale=S.displacementScale,O.displacementBias=S.displacementBias,O.wireframeLinewidth=S.wireframeLinewidth,O.linewidth=S.linewidth,C.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(i.properties.get(O).light=C),O}function y(b,S,C,F,O){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===Ri)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let N=e.update(b),V=b.material;if(Array.isArray(V)){let W=N.groups;for(let j=0,q=W.length;j<q;j++){let Q=W[j],Y=V[Q.materialIndex];if(Y&&Y.visible){let ve=_(b,Y,F,O);b.onBeforeShadow(i,b,S,C,N,ve,Q),i.renderBufferDirect(C,null,N,ve,b,Q),b.onAfterShadow(i,b,S,C,N,ve,Q)}}}else if(V.visible){let W=_(b,V,F,O);b.onBeforeShadow(i,b,S,C,N,W,null),i.renderBufferDirect(C,null,N,W,b,null),b.onAfterShadow(i,b,S,C,N,W,null)}}let L=b.children;for(let N=0,V=L.length;N<V;N++)y(L[N],S,C,F,O)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let C=c[S],F=b.target.uuid;F in C&&(C[F].dispose(),delete C[F])}}this.render=function(b,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let F=i.getRenderTarget(),O=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(0),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let V=v!==Ri&&this.type===Ri,W=v===Ri&&this.type!==Ri;for(let j=0,q=b.length;j<q;j++){let Q=b[j],Y=Q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let ve=Y.getFrameExtents();if(r.multiply(ve),s.copy(Y.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ve.x),r.x=s.x*ve.x,Y.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ve.y),r.y=s.y*ve.y,Y.mapSize.y=s.y)),Y.map===null||V===!0||W===!0){let $=this.type!==Ri?{minFilter:Bt,magFilter:Bt}:{};Y.map!==null&&Y.map.dispose(),Y.map=new zn(r.x,r.y,$),Y.map.texture.name=Q.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let _e=Y.getViewportCount();for(let $=0;$<_e;$++){let re=Y.getViewport($);a.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),N.viewport(a),Y.updateMatrices(Q,$),n=Y.getFrustum(),y(S,C,Y.camera,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===Ri&&x(Y,C),Y.needsUpdate=!1}v=this.type,m.needsUpdate=!1,i.setRenderTarget(F,O,L)}}function jb(i){let e=new function(){let M=!1,I=new pt,D=null,k=new pt(0,0,0,0);return{setMask:function(G){D===G||M||(i.colorMask(G,G,G,G),D=G)},setLocked:function(G){M=G},setClear:function(G,se,ne,ie,Le){Le===!0&&(G*=ie,se*=ie,ne*=ie),I.set(G,se,ne,ie),k.equals(I)===!1&&(i.clearColor(G,se,ne,ie),k.copy(I))},reset:function(){M=!1,D=null,k.set(-1,0,0,0)}}},t=new function(){let M=!1,I=null,D=null,k=null;return{setTest:function(G){G?oe(i.DEPTH_TEST):T(i.DEPTH_TEST)},setMask:function(G){I===G||M||(i.depthMask(G),I=G)},setFunc:function(G){if(D!==G){switch(G){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}D=G}},setLocked:function(G){M=G},setClear:function(G){k!==G&&(i.clearDepth(G),k=G)},reset:function(){M=!1,I=null,D=null,k=null}}},n=new function(){let M=!1,I=null,D=null,k=null,G=null,se=null,ne=null,ie=null,Le=null;return{setTest:function(ce){M||(ce?oe(i.STENCIL_TEST):T(i.STENCIL_TEST))},setMask:function(ce){I===ce||M||(i.stencilMask(ce),I=ce)},setFunc:function(ce,Me,De){D===ce&&k===Me&&G===De||(i.stencilFunc(ce,Me,De),D=ce,k=Me,G=De)},setOp:function(ce,Me,De){se===ce&&ne===Me&&ie===De||(i.stencilOp(ce,Me,De),se=ce,ne=Me,ie=De)},setLocked:function(ce){M=ce},setClear:function(ce){Le!==ce&&(i.clearStencil(ce),Le=ce)},reset:function(){M=!1,I=null,D=null,k=null,G=null,se=null,ne=null,ie=null,Le=null}}},r=new WeakMap,s=new WeakMap,a={},o={},l=new WeakMap,c=[],h=null,u=!1,d=null,p=null,f=null,g=null,m=null,v=null,x=null,_=new ge(0,0,0),y=0,w=!1,b=null,S=null,C=null,F=null,O=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=V>=1):W.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=V>=2);let j=null,q={},Q=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),ve=new pt().fromArray(Q),_e=new pt().fromArray(Y);function $(M,I,D,k){let G=new Uint8Array(4),se=i.createTexture();i.bindTexture(M,se),i.texParameteri(M,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(M,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<D;ne++)M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?i.texImage3D(I,0,i.RGBA,1,1,k,0,i.RGBA,i.UNSIGNED_BYTE,G):i.texImage2D(I+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,G);return se}let re={};function oe(M){a[M]!==!0&&(i.enable(M),a[M]=!0)}function T(M){a[M]!==!1&&(i.disable(M),a[M]=!1)}re[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),e.setClear(0,0,0,1),t.setClear(1),n.setClear(0),oe(i.DEPTH_TEST),t.setFunc(3),U(!1),P(1),oe(i.CULL_FACE),X(0);let E={[zr]:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};E[103]=i.MIN,E[104]=i.MAX;let z={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,[Th]:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,[Eh]:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function X(M,I,D,k,G,se,ne,ie,Le,ce){if(M!==0){if(u===!1&&(oe(i.BLEND),u=!0),M===5)G=G||I,se=se||D,ne=ne||k,I===p&&G===m||(i.blendEquationSeparate(E[I],E[G]),p=I,m=G),D===f&&k===g&&se===v&&ne===x||(i.blendFuncSeparate(z[D],z[k],z[se],z[ne]),f=D,g=k,v=se,x=ne),ie.equals(_)!==!1&&Le===y||(i.blendColor(ie.r,ie.g,ie.b,Le),_.copy(ie),y=Le),d=M,w=!1;else if(M!==d||ce!==w){if(p===zr&&m===zr||(i.blendEquation(i.FUNC_ADD),p=zr,m=zr),ce)switch(M){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}f=null,g=null,v=null,x=null,_.set(0,0,0),y=0,d=M,w=ce}}else u===!0&&(T(i.BLEND),u=!1)}function U(M){b!==M&&(M?i.frontFace(i.CW):i.frontFace(i.CCW),b=M)}function P(M){M!==0?(oe(i.CULL_FACE),M!==S&&(M===1?i.cullFace(i.BACK):M===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):T(i.CULL_FACE),S=M}function B(M,I,D){M?(oe(i.POLYGON_OFFSET_FILL),F===I&&O===D||(i.polygonOffset(I,D),F=I,O=D)):T(i.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:t,stencil:n},enable:oe,disable:T,bindFramebuffer:function(M,I){return o[M]!==I&&(i.bindFramebuffer(M,I),o[M]=I,M===i.DRAW_FRAMEBUFFER&&(o[i.FRAMEBUFFER]=I),M===i.FRAMEBUFFER&&(o[i.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(M,I){let D=c,k=!1;if(M){D=l.get(I),D===void 0&&(D=[],l.set(I,D));let G=M.textures;if(D.length!==G.length||D[0]!==i.COLOR_ATTACHMENT0){for(let se=0,ne=G.length;se<ne;se++)D[se]=i.COLOR_ATTACHMENT0+se;D.length=G.length,k=!0}}else D[0]!==i.BACK&&(D[0]=i.BACK,k=!0);k&&i.drawBuffers(D)},useProgram:function(M){return h!==M&&(i.useProgram(M),h=M,!0)},setBlending:X,setMaterial:function(M,I){M.side===2?T(i.CULL_FACE):oe(i.CULL_FACE);let D=M.side===bn;I&&(D=!D),U(D),M.blending===1&&M.transparent===!1?X(0):X(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),t.setFunc(M.depthFunc),t.setTest(M.depthTest),t.setMask(M.depthWrite),e.setMask(M.colorWrite);let k=M.stencilWrite;n.setTest(k),k&&(n.setMask(M.stencilWriteMask),n.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),n.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),B(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):T(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:U,setCullFace:P,setLineWidth:function(M){M!==C&&(N&&i.lineWidth(M),C=M)},setPolygonOffset:B,setScissorTest:function(M){M?oe(i.SCISSOR_TEST):T(i.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=i.TEXTURE0+L-1),j!==M&&(i.activeTexture(M),j=M)},bindTexture:function(M,I,D){D===void 0&&(D=j===null?i.TEXTURE0+L-1:j);let k=q[D];k===void 0&&(k={type:void 0,texture:void 0},q[D]=k),k.type===M&&k.texture===I||(j!==D&&(i.activeTexture(D),j=D),i.bindTexture(M,I||re[M]),k.type=M,k.texture=I)},unbindTexture:function(){let M=q[j];M!==void 0&&M.type!==void 0&&(i.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,I){let D=s.get(I);D===void 0&&(D=new WeakMap,s.set(I,D));let k=D.get(M);k===void 0&&(k=i.getUniformBlockIndex(I,M.name),D.set(M,k))},uniformBlockBinding:function(M,I){let D=s.get(I).get(M);r.get(I)!==D&&(i.uniformBlockBinding(I,D,M.__bindingPointIndex),r.set(I,D))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){ve.equals(M)===!1&&(i.scissor(M.x,M.y,M.z,M.w),ve.copy(M))},viewport:function(M){_e.equals(M)===!1&&(i.viewport(M.x,M.y,M.z,M.w),_e.copy(M))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),a={},j=null,q={},o={},l=new WeakMap,c=[],h=null,u=!1,d=null,p=null,f=null,g=null,m=null,v=null,x=null,_=new ge(0,0,0),y=0,w=!1,b=null,S=null,C=null,F=null,O=null,ve.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),e.reset(),t.reset(),n.reset()}}}function qb(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,E){return p?new OffscreenCanvas(T,E):cl("canvas")}function g(T,E,z){let X=1,U=oe(T);if((U.width>z||U.height>z)&&(X=z/Math.max(U.width,U.height)),X<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let P=Math.floor(X*U.width),B=Math.floor(X*U.height);u===void 0&&(u=f(P,B));let M=E?f(P,B):u;return M.width=P,M.height=B,M.getContext("2d").drawImage(T,0,0,P,B),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+P+"x"+B+")."),M}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),T}return T}function m(T){return T.generateMipmaps&&T.minFilter!==Bt&&T.minFilter!==qt}function v(T){i.generateMipmap(T)}function x(T,E,z,X,U=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let P=E;if(E===i.RED&&(z===i.FLOAT&&(P=i.R32F),z===i.HALF_FLOAT&&(P=i.R16F),z===i.UNSIGNED_BYTE&&(P=i.R8)),E===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(P=i.R8UI),z===i.UNSIGNED_SHORT&&(P=i.R16UI),z===i.UNSIGNED_INT&&(P=i.R32UI),z===i.BYTE&&(P=i.R8I),z===i.SHORT&&(P=i.R16I),z===i.INT&&(P=i.R32I)),E===i.RG&&(z===i.FLOAT&&(P=i.RG32F),z===i.HALF_FLOAT&&(P=i.RG16F),z===i.UNSIGNED_BYTE&&(P=i.RG8)),E===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(P=i.RG8UI),z===i.UNSIGNED_SHORT&&(P=i.RG16UI),z===i.UNSIGNED_INT&&(P=i.RG32UI),z===i.BYTE&&(P=i.RG8I),z===i.SHORT&&(P=i.RG16I),z===i.INT&&(P=i.RG32I)),E===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(P=i.RGB9_E5),E===i.RGBA){let B=U?rl:dt.getTransfer(X);z===i.FLOAT&&(P=i.RGBA32F),z===i.HALF_FLOAT&&(P=i.RGBA16F),z===i.UNSIGNED_BYTE&&(P=B===gt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(P=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(P=i.RGB5_A1)}return P!==i.R16F&&P!==i.R32F&&P!==i.RG16F&&P!==i.RG32F&&P!==i.RGBA16F&&P!==i.RGBA32F||e.get("EXT_color_buffer_float"),P}function _(T,E){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Bt&&T.minFilter!==qt?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function y(T){let E=T.target;E.removeEventListener("dispose",y),(function(z){let X=n.get(z);if(X.__webglInit===void 0)return;let U=z.source,P=d.get(U);if(P){let B=P[X.__cacheKey];B.usedTimes--,B.usedTimes===0&&b(z),Object.keys(P).length===0&&d.delete(U)}n.remove(z)})(E),E.isVideoTexture&&h.delete(E)}function w(T){let E=T.target;E.removeEventListener("dispose",w),(function(z){let X=n.get(z);if(z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(X.__webglFramebuffer[P]))for(let B=0;B<X.__webglFramebuffer[P].length;B++)i.deleteFramebuffer(X.__webglFramebuffer[P][B]);else i.deleteFramebuffer(X.__webglFramebuffer[P]);X.__webglDepthbuffer&&i.deleteRenderbuffer(X.__webglDepthbuffer[P])}else{if(Array.isArray(X.__webglFramebuffer))for(let P=0;P<X.__webglFramebuffer.length;P++)i.deleteFramebuffer(X.__webglFramebuffer[P]);else i.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&i.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&i.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let P=0;P<X.__webglColorRenderbuffer.length;P++)X.__webglColorRenderbuffer[P]&&i.deleteRenderbuffer(X.__webglColorRenderbuffer[P]);X.__webglDepthRenderbuffer&&i.deleteRenderbuffer(X.__webglDepthRenderbuffer)}let U=z.textures;for(let P=0,B=U.length;P<B;P++){let M=n.get(U[P]);M.__webglTexture&&(i.deleteTexture(M.__webglTexture),a.memory.textures--),n.remove(U[P])}n.remove(z)})(E)}function b(T){let E=n.get(T);i.deleteTexture(E.__webglTexture);let z=T.source;delete d.get(z)[E.__cacheKey],a.memory.textures--}let S=0;function C(T,E){let z=n.get(T);if(T.isVideoTexture&&(function(X){let U=a.render.frame;h.get(X)!==U&&(h.set(X,U),X.update())})(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let X=T.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(X.complete!==!1)return void W(z,T,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+E)}let F={[Qo]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[el]:i.MIRRORED_REPEAT},O={[Bt]:i.NEAREST,[pm]:i.NEAREST_MIPMAP_NEAREST,[Ra]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[jo]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},L={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function N(T,E){if(E.type!==$n||e.has("OES_texture_float_linear")!==!1||E.magFilter!==qt&&E.magFilter!==jo&&E.magFilter!==Ra&&E.magFilter!==$i&&E.minFilter!==qt&&E.minFilter!==jo&&E.minFilter!==Ra&&E.minFilter!==$i||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,F[E.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,F[E.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,F[E.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,O[E.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,O[E.minFilter]),E.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,L[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Bt||E.minFilter!==Ra&&E.minFilter!==$i||E.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function V(T,E){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",y));let X=E.source,U=d.get(X);U===void 0&&(U={},d.set(X,U));let P=(function(B){let M=[];return M.push(B.wrapS),M.push(B.wrapT),M.push(B.wrapR||0),M.push(B.magFilter),M.push(B.minFilter),M.push(B.anisotropy),M.push(B.internalFormat),M.push(B.format),M.push(B.type),M.push(B.generateMipmaps),M.push(B.premultiplyAlpha),M.push(B.flipY),M.push(B.unpackAlignment),M.push(B.colorSpace),M.join()})(E);if(P!==T.__cacheKey){U[P]===void 0&&(U[P]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),U[P].usedTimes++;let B=U[T.__cacheKey];B!==void 0&&(U[T.__cacheKey].usedTimes--,B.usedTimes===0&&b(E)),T.__cacheKey=P,T.__webglTexture=U[P].texture}return z}function W(T,E,z){let X=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(X=i.TEXTURE_3D);let U=V(T,E),P=E.source;t.bindTexture(X,T.__webglTexture,i.TEXTURE0+z);let B=n.get(P);if(P.version!==B.__version||U===!0){t.activeTexture(i.TEXTURE0+z);let M=dt.getPrimaries(dt.workingColorSpace),I=E.colorSpace===Ss?null:dt.getPrimaries(E.colorSpace),D=E.colorSpace===Ss||M===I?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let k=g(E.image,!1,r.maxTextureSize);k=re(E,k);let G=s.convert(E.format,E.colorSpace),se=s.convert(E.type),ne,ie=x(E.internalFormat,G,se,E.colorSpace,E.isVideoTexture);N(X,E);let Le=E.mipmaps,ce=E.isVideoTexture!==!0,Me=B.__version===void 0||U===!0,De=P.dataReady,Ze=_(E,k);if(E.isDepthTexture)ie=i.DEPTH_COMPONENT16,E.type===$n?ie=i.DEPTH_COMPONENT32F:E.type===Cs?ie=i.DEPTH_COMPONENT24:E.type===ja&&(ie=i.DEPTH24_STENCIL8),Me&&(ce?t.texStorage2D(i.TEXTURE_2D,1,ie,k.width,k.height):t.texImage2D(i.TEXTURE_2D,0,ie,k.width,k.height,0,G,se,null));else if(E.isDataTexture)if(Le.length>0){ce&&Me&&t.texStorage2D(i.TEXTURE_2D,Ze,ie,Le[0].width,Le[0].height);for(let Se=0,Ne=Le.length;Se<Ne;Se++)ne=Le[Se],ce?De&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,ne.width,ne.height,G,se,ne.data):t.texImage2D(i.TEXTURE_2D,Se,ie,ne.width,ne.height,0,G,se,ne.data);E.generateMipmaps=!1}else ce?(Me&&t.texStorage2D(i.TEXTURE_2D,Ze,ie,k.width,k.height),De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,k.width,k.height,G,se,k.data)):t.texImage2D(i.TEXTURE_2D,0,ie,k.width,k.height,0,G,se,k.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ce&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,ie,Le[0].width,Le[0].height,k.depth);for(let Se=0,Ne=Le.length;Se<Ne;Se++)ne=Le[Se],E.format!==Qn?G!==null?ce?De&&t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,ne.width,ne.height,k.depth,G,ne.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,ie,ne.width,ne.height,k.depth,0,ne.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,ne.width,ne.height,k.depth,G,se,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,ie,ne.width,ne.height,k.depth,0,G,se,ne.data)}else{ce&&Me&&t.texStorage2D(i.TEXTURE_2D,Ze,ie,Le[0].width,Le[0].height);for(let Se=0,Ne=Le.length;Se<Ne;Se++)ne=Le[Se],E.format!==Qn?G!==null?ce?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,ne.width,ne.height,G,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,ie,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?De&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,ne.width,ne.height,G,se,ne.data):t.texImage2D(i.TEXTURE_2D,Se,ie,ne.width,ne.height,0,G,se,ne.data)}else if(E.isDataArrayTexture)ce?(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,ie,k.width,k.height,k.depth),De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,G,se,k.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,k.width,k.height,k.depth,0,G,se,k.data);else if(E.isData3DTexture)ce?(Me&&t.texStorage3D(i.TEXTURE_3D,Ze,ie,k.width,k.height,k.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,G,se,k.data)):t.texImage3D(i.TEXTURE_3D,0,ie,k.width,k.height,k.depth,0,G,se,k.data);else if(E.isFramebufferTexture){if(Me)if(ce)t.texStorage2D(i.TEXTURE_2D,Ze,ie,k.width,k.height);else{let Se=k.width,Ne=k.height;for(let Ye=0;Ye<Ze;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,ie,Se,Ne,0,G,se,null),Se>>=1,Ne>>=1}}else if(Le.length>0){if(ce&&Me){let Se=oe(Le[0]);t.texStorage2D(i.TEXTURE_2D,Ze,ie,Se.width,Se.height)}for(let Se=0,Ne=Le.length;Se<Ne;Se++)ne=Le[Se],ce?De&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,G,se,ne):t.texImage2D(i.TEXTURE_2D,Se,ie,G,se,ne);E.generateMipmaps=!1}else if(ce){if(Me){let Se=oe(k);t.texStorage2D(i.TEXTURE_2D,Ze,ie,Se.width,Se.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,G,se,k)}else t.texImage2D(i.TEXTURE_2D,0,ie,G,se,k);m(E)&&v(X),B.__version=P.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function j(T,E,z,X,U,P){let B=s.convert(z.format,z.colorSpace),M=s.convert(z.type),I=x(z.internalFormat,B,M,z.colorSpace);if(!n.get(E).__hasExternalTextures){let D=Math.max(1,E.width>>P),k=Math.max(1,E.height>>P);U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?t.texImage3D(U,P,I,D,k,E.depth,0,B,M,null):t.texImage2D(U,P,I,D,k,0,B,M,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),$(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,U,n.get(z).__webglTexture,0,_e(E)):(U===i.TEXTURE_2D||U>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,U,n.get(z).__webglTexture,P),t.bindFramebuffer(i.FRAMEBUFFER,null)}function q(T,E,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),E.depthBuffer&&!E.stencilBuffer){let X=i.DEPTH_COMPONENT24;if(z||$(E)){let U=E.depthTexture;U&&U.isDepthTexture&&(U.type===$n?X=i.DEPTH_COMPONENT32F:U.type===Cs&&(X=i.DEPTH_COMPONENT24));let P=_e(E);$(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P,X,E.width,E.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,P,X,E.width,E.height)}else i.renderbufferStorage(i.RENDERBUFFER,X,E.width,E.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(E.depthBuffer&&E.stencilBuffer){let X=_e(E);z&&$(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,X,i.DEPTH24_STENCIL8,E.width,E.height):$(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X,i.DEPTH24_STENCIL8,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let X=E.textures;for(let U=0;U<X.length;U++){let P=X[U],B=s.convert(P.format,P.colorSpace),M=s.convert(P.type),I=x(P.internalFormat,B,M,P.colorSpace),D=_e(E);z&&$(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,D,I,E.width,E.height):$(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D,I,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,I,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(T){let E=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!E.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");(function(X,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,X),!U.depthTexture||!U.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(U.depthTexture).__webglTexture&&U.depthTexture.image.width===U.width&&U.depthTexture.image.height===U.height||(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),C(U.depthTexture,0);let P=n.get(U.depthTexture).__webglTexture,B=_e(U);if(U.depthTexture.format===As)$(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,P,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,P,0);else{if(U.depthTexture.format!==Ua)throw new Error("Unknown depthTexture format");$(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,P,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,P,0)}})(E.__webglFramebuffer,T)}else if(z){E.__webglDepthbuffer=[];for(let X=0;X<6;X++)t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[X]),E.__webglDepthbuffer[X]=i.createRenderbuffer(),q(E.__webglDepthbuffer[X],T,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=i.createRenderbuffer(),q(E.__webglDepthbuffer,T,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}let Y=[],ve=[];function _e(T){return Math.min(r.maxSamples,T.samples)}function $(T){let E=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function re(T,E){let z=T.colorSpace,X=T.format,U=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==or&&z!==Ss&&(dt.getTransfer(z)===gt?X===Qn&&U===kr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),E}function oe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=S;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),S+=1,T},this.resetTextureUnits=function(){S=0},this.setTexture2D=C,this.setTexture2DArray=function(T,E){let z=n.get(T);T.version>0&&z.__version!==T.version?W(z,T,E):t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+E)},this.setTexture3D=function(T,E){let z=n.get(T);T.version>0&&z.__version!==T.version?W(z,T,E):t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=function(T,E){let z=n.get(T);T.version>0&&z.__version!==T.version?(function(X,U,P){if(U.image.length!==6)return;let B=V(X,U),M=U.source;t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+P);let I=n.get(M);if(M.version!==I.__version||B===!0){t.activeTexture(i.TEXTURE0+P);let D=dt.getPrimaries(dt.workingColorSpace),k=U.colorSpace===Ss?null:dt.getPrimaries(U.colorSpace),G=U.colorSpace===Ss||D===k?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let se=U.isCompressedTexture||U.image[0].isCompressedTexture,ne=U.image[0]&&U.image[0].isDataTexture,ie=[];for(let Te=0;Te<6;Te++)ie[Te]=se||ne?ne?U.image[Te].image:U.image[Te]:g(U.image[Te],!0,r.maxCubemapSize),ie[Te]=re(U,ie[Te]);let Le=ie[0],ce=s.convert(U.format,U.colorSpace),Me=s.convert(U.type),De=x(U.internalFormat,ce,Me,U.colorSpace),Ze=U.isVideoTexture!==!0,Se=I.__version===void 0||B===!0,Ne=M.dataReady,Ye,yt=_(U,Le);if(N(i.TEXTURE_CUBE_MAP,U),se){Ze&&Se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,yt,De,Le.width,Le.height);for(let Te=0;Te<6;Te++){Ye=ie[Te].mipmaps;for(let Ke=0;Ke<Ye.length;Ke++){let qe=Ye[Ke];U.format!==Qn?ce!==null?Ze?Ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke,0,0,qe.width,qe.height,ce,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke,De,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke,0,0,qe.width,qe.height,ce,Me,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke,De,qe.width,qe.height,0,ce,Me,qe.data)}}}else{if(Ye=U.mipmaps,Ze&&Se){Ye.length>0&&yt++;let Te=oe(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,yt,De,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(ne){Ze?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ie[Te].width,ie[Te].height,ce,Me,ie[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,De,ie[Te].width,ie[Te].height,0,ce,Me,ie[Te].data);for(let Ke=0;Ke<Ye.length;Ke++){let qe=Ye[Ke].image[Te].image;Ze?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke+1,0,0,qe.width,qe.height,ce,Me,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke+1,De,qe.width,qe.height,0,ce,Me,qe.data)}}else{Ze?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ce,Me,ie[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,De,ce,Me,ie[Te]);for(let Ke=0;Ke<Ye.length;Ke++){let qe=Ye[Ke];Ze?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke+1,0,0,ce,Me,qe.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ke+1,De,ce,Me,qe.image[Te])}}}m(U)&&v(i.TEXTURE_CUBE_MAP),I.__version=M.version,U.onUpdate&&U.onUpdate(U)}X.__version=U.version})(z,T,E):t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+E)},this.rebindTextures=function(T,E,z){let X=n.get(T);E!==void 0&&j(X.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Q(T)},this.setupRenderTarget=function(T){let E=T.texture,z=n.get(T),X=n.get(E);T.addEventListener("dispose",w);let U=T.textures,P=T.isWebGLCubeRenderTarget===!0,B=U.length>1;if(B||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=E.version,a.memory.textures++),P){z.__webglFramebuffer=[];for(let M=0;M<6;M++)if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer[M]=[];for(let I=0;I<E.mipmaps.length;I++)z.__webglFramebuffer[M][I]=i.createFramebuffer()}else z.__webglFramebuffer[M]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer=[];for(let M=0;M<E.mipmaps.length;M++)z.__webglFramebuffer[M]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(B)for(let M=0,I=U.length;M<I;M++){let D=n.get(U[M]);D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&$(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let M=0;M<U.length;M++){let I=U[M];z.__webglColorRenderbuffer[M]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[M]);let D=s.convert(I.format,I.colorSpace),k=s.convert(I.type),G=x(I.internalFormat,D,k,I.colorSpace,T.isXRRenderTarget===!0),se=_e(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,G,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+M,i.RENDERBUFFER,z.__webglColorRenderbuffer[M])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),q(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(P){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),N(i.TEXTURE_CUBE_MAP,E);for(let M=0;M<6;M++)if(E.mipmaps&&E.mipmaps.length>0)for(let I=0;I<E.mipmaps.length;I++)j(z.__webglFramebuffer[M][I],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+M,I);else j(z.__webglFramebuffer[M],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+M,0);m(E)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(B){for(let M=0,I=U.length;M<I;M++){let D=U[M],k=n.get(D);t.bindTexture(i.TEXTURE_2D,k.__webglTexture),N(i.TEXTURE_2D,D),j(z.__webglFramebuffer,T,D,i.COLOR_ATTACHMENT0+M,i.TEXTURE_2D,0),m(D)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let M=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(M=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(M,X.__webglTexture),N(M,E),E.mipmaps&&E.mipmaps.length>0)for(let I=0;I<E.mipmaps.length;I++)j(z.__webglFramebuffer[I],T,E,i.COLOR_ATTACHMENT0,M,I);else j(z.__webglFramebuffer,T,E,i.COLOR_ATTACHMENT0,M,0);m(E)&&v(M),t.unbindTexture()}T.depthBuffer&&Q(T)},this.updateRenderTargetMipmap=function(T){let E=T.textures;for(let z=0,X=E.length;z<X;z++){let U=E[z];if(m(U)){let P=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,B=n.get(U).__webglTexture;t.bindTexture(P,B),v(P),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if($(T)===!1){let E=T.textures,z=T.width,X=T.height,U=i.COLOR_BUFFER_BIT,P=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=n.get(T),M=E.length>1;if(M)for(let I=0;I<E.length;I++)t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let I=0;I<E.length;I++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(U|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(U|=i.STENCIL_BUFFER_BIT)),M){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,B.__webglColorRenderbuffer[I]);let D=n.get(E[I]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,z,X,0,0,z,X,U,i.NEAREST),l===!0&&(Y.length=0,ve.length=0,Y.push(i.COLOR_ATTACHMENT0+I),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Y.push(P),ve.push(P),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ve)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),M)for(let I=0;I<E.length;I++){t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,B.__webglColorRenderbuffer[I]);let D=n.get(E[I]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let E=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=j,this.useMultisampledRTT=$}function Q1(i,e){return{convert:function(t,n=""){let r,s=dt.getTransfer(n);if(t===kr)return i.UNSIGNED_BYTE;if(t===gm)return i.UNSIGNED_SHORT_4_4_4_4;if(t===vm)return i.UNSIGNED_SHORT_5_5_5_1;if(t===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===1010)return i.BYTE;if(t===1011)return i.SHORT;if(t===fm)return i.UNSIGNED_SHORT;if(t===mm)return i.INT;if(t===Cs)return i.UNSIGNED_INT;if(t===$n)return i.FLOAT;if(t===Vl)return i.HALF_FLOAT;if(t===1021)return i.ALPHA;if(t===1022)return i.RGB;if(t===Qn)return i.RGBA;if(t===1024)return i.LUMINANCE;if(t===1025)return i.LUMINANCE_ALPHA;if(t===As)return i.DEPTH_COMPONENT;if(t===Ua)return i.DEPTH_STENCIL;if(t===xm)return i.RED;if(t===_m)return i.RED_INTEGER;if(t===1030)return i.RG;if(t===ym)return i.RG_INTEGER;if(t===Mm)return i.RGBA_INTEGER;if(t===_h||t===yh||t===Mh||t===bh)if(s===gt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===_h)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===yh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Mh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===bh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===_h)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===yh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Mh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===bh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Sp||t===wp||t===Tp||t===Ep){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Sp)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===wp)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Tp)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Ep)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Ap||t===Rp||t===Cp){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Ap||t===Rp)return s===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Cp)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Pp||t===Lp||t===Ip||t===Up||t===Dp||t===Np||t===Op||t===zp||t===Fp||t===Bp||t===kp||t===Vp||t===Hp||t===Gp){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Pp)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Lp)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Ip)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Up)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Dp)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Np)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Op)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===zp)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Fp)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Bp)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===kp)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Vp)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Hp)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Gp)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Sh||t===Wp||t===Xp){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Sh)return s===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Wp)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Xp)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===36283||t===jp||t===qp||t===Yp){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Sh)return r.COMPRESSED_RED_RGTC1_EXT;if(t===jp)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===qp)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Yp)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ja?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var Lh=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Pi=class extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yb={type:"move"},Yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),v=this._getHandJoint(c,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new kt;e.properties.get(r).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}render(e,t){if(this.texture!==null){if(this.mesh===null){let n=t.cameras[0].viewport,r=new Sn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new vt(new Hr(20,20),r)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},pf=class extends vi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,g=new df,m=t.getContextAttributes(),v=null,x=null,_=[],y=[],w=new te,b=null,S=new Dt;S.layers.enable(1),S.viewport=new pt;let C=new Dt;C.layers.enable(2),C.viewport=new pt;let F=[S,C],O=new Lh;O.layers.enable(1),O.layers.enable(2);let L=null,N=null;function V($){let re=y.indexOf($.inputSource);if(re===-1)return;let oe=_[re];oe!==void 0&&(oe.update($.inputSource,$.frame,c||a),oe.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",j);for(let $=0;$<_.length;$++){let re=y[$];re!==null&&(y[$]=null,_[$].disconnect(re))}L=null,N=null,g.reset(),e.setRenderTarget(v),p=null,d=null,u=null,r=null,x=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}function j($){for(let re=0;re<$.removed.length;re++){let oe=$.removed[re],T=y.indexOf(oe);T>=0&&(y[T]=null,_[T].disconnect(oe))}for(let re=0;re<$.added.length;re++){let oe=$.added[re],T=y.indexOf(oe);if(T===-1){for(let z=0;z<_.length;z++){if(z>=y.length){y.push(oe),T=z;break}if(y[z]===null){y[z]=oe,T=z;break}}if(T===-1)break}let E=_[T];E&&E.connect(oe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let re=_[$];return re===void 0&&(re=new Yo,_[$]=re),re.getTargetRaySpace()},this.getControllerGrip=function($){let re=_[$];return re===void 0&&(re=new Yo,_[$]=re),re.getGripSpace()},this.getHand=function($){let re=_[$];return re===void 0&&(re=new Yo,_[$]=re),re.getHandSpace()},this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",W),r.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(w),r.renderState.layers===void 0){let re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new zn(p.framebufferWidth,p.framebufferHeight,{format:Qn,type:kr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,oe=null,T=null;m.depth&&(T=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?Ua:As,oe=m.stencil?ja:Cs);let E={colorFormat:t.RGBA8,depthFormat:T,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(E),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new zn(d.textureWidth,d.textureHeight,{format:Qn,type:kr,depthTexture:new fl(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),_e.setContext(r),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let q=new A,Q=new A;function Y($,re){re===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(re.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;g.texture!==null&&($.near=g.depthNear,$.far=g.depthFar),O.near=C.near=S.near=$.near,O.far=C.far=S.far=$.far,L===O.near&&N===O.far||(r.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,N=O.far,S.near=L,S.far=N,C.near=L,C.far=N,S.updateProjectionMatrix(),C.updateProjectionMatrix(),$.updateProjectionMatrix());let re=$.parent,oe=O.cameras;Y(O,re);for(let T=0;T<oe.length;T++)Y(oe[T],re);oe.length===2?(function(T,E,z){q.setFromMatrixPosition(E.matrixWorld),Q.setFromMatrixPosition(z.matrixWorld);let X=q.distanceTo(Q),U=E.projectionMatrix.elements,P=z.projectionMatrix.elements,B=U[14]/(U[10]-1),M=U[14]/(U[10]+1),I=(U[9]+1)/U[5],D=(U[9]-1)/U[5],k=(U[8]-1)/U[0],G=(P[8]+1)/P[0],se=B*k,ne=B*G,ie=X/(-k+G),Le=ie*-k;E.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(Le),T.translateZ(ie),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert();let ce=B+ie,Me=M+ie,De=se-Le,Ze=ne+(X-Le),Se=I*M/Me*ce,Ne=D*M/Me*ce;T.projectionMatrix.makePerspective(De,Ze,Se,Ne,ce,Me),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()})(O,S,C):O.projectionMatrix.copy(S.projectionMatrix),(function(T,E,z){z===null?T.matrix.copy(E.matrixWorld):(T.matrix.copy(z.matrixWorld),T.matrix.invert(),T.matrix.multiply(E.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(E.projectionMatrix),T.projectionMatrixInverse.copy(E.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*Da*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})($,O,re)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null};let ve=null,_e=new q1;_e.setAnimationLoop((function($,re){if(h=re.getViewerPose(c||a),f=re,h!==null){let oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let T=!1;oe.length!==O.cameras.length&&(O.cameras.length=0,T=!0);for(let z=0;z<oe.length;z++){let X=oe[z],U=null;if(p!==null)U=p.getViewport(X);else{let B=u.getViewSubImage(d,X);U=B.viewport,z===0&&(e.setRenderTargetTextures(x,B.colorTexture,d.ignoreDepthValues?void 0:B.depthStencilTexture),e.setRenderTarget(x))}let P=F[z];P===void 0&&(P=new Dt,P.layers.enable(z),P.viewport=new pt,F[z]=P),P.matrix.fromArray(X.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(X.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(U.x,U.y,U.width,U.height),z===0&&(O.matrix.copy(P.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),T===!0&&O.cameras.push(P)}let E=r.enabledFeatures;if(E&&E.includes("depth-sensing")){let z=u.getDepthInformation(oe[0]);z&&z.isValid&&z.texture&&g.init(e,z,r.renderState)}}for(let oe=0;oe<_.length;oe++){let T=y[oe],E=_[oe];T!==null&&E!==void 0&&E.update(T,re,c||a)}g.render(e,O),ve&&ve($,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),f=null})),this.setAnimationLoop=function($){ve=$},this.dispose=function(){}}},fs=new Fn,Zb=new Ae;function Jb(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===bn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===bn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;if(o&&(r.envMap.value=o,fs.copy(l),fs.x*=-1,fs.y*=-1,fs.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),r.envMapRotation.value.setFromMatrix4(Zb.makeRotationFromEuler(fs)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap){r.lightMap.value=s.lightMap;let c=i._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=s.lightMapIntensity*c,t(s.lightMap,r.lightMapTransform)}s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,X1(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===bn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Kb(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=f[m];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return f[m]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(m){let v=m.uniforms,x=0,_=16;for(let w=0,b=v.length;w<b;w++){let S=Array.isArray(v[w])?v[w]:[v[w]];for(let C=0,F=S.length;C<F;C++){let O=S[C],L=Array.isArray(O.value)?O.value:[O.value];for(let N=0,V=L.length;N<V;N++){let W=c(L[N]),j=x%_;j!==0&&_-j<W.boundary&&(x+=_-j),O.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=W.storage}}}let y=x%_;y>0&&(x+=_-y),m.__size=x,m.__cache={}})(u),p=(function(m){let v=(function(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let x=i.createBuffer(),_=m.__size,y=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,_,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x})(u),r[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let g=e.render.frame;s[u.id]!==g&&((function(m){let v=r[m.id],x=m.uniforms,_=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let y=0,w=x.length;y<w;y++){let b=Array.isArray(x[y])?x[y]:[x[y]];for(let S=0,C=b.length;S<C;S++){let F=b[S];if(l(F,y,S,_)===!0){let O=F.__offset,L=Array.isArray(F.value)?F.value:[F.value],N=0;for(let V=0;V<L.length;V++){let W=L[V],j=c(W);typeof W=="number"||typeof W=="boolean"?(F.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,O+N,F.__data)):W.isMatrix3?(F.__data[0]=W.elements[0],F.__data[1]=W.elements[1],F.__data[2]=W.elements[2],F.__data[3]=0,F.__data[4]=W.elements[3],F.__data[5]=W.elements[4],F.__data[6]=W.elements[5],F.__data[7]=0,F.__data[8]=W.elements[6],F.__data[9]=W.elements[7],F.__data[10]=W.elements[8],F.__data[11]=0):(W.toArray(F.__data,N),N+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var vl=class{constructor(e={}){let{canvas:t=H1(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),f=new Int32Array(4),g=null,m=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Cn,this._useLegacyLights=!1,this.toneMapping=nr,this.toneMappingExposure=1;let _=this,y=!1,w=0,b=0,S=null,C=-1,F=null,O=new pt,L=new pt,N=null,V=new ge(0),W=0,j=t.width,q=t.height,Q=1,Y=null,ve=null,_e=new pt(0,0,j,q),$=new pt(0,0,j,q),re=!1,oe=new ar,T=!1,E=!1,z=new Ae,X=new A,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function P(){return S===null?Q:1}let B,M,I,D,k,G,se,ne,ie,Le,ce,Me,De,Ze,Se,Ne,Ye,yt,Te,Ke,qe,It,jt,en,Z=n;function qn(R,H){return t.getContext(R,H)}try{let R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r164"),t.addEventListener("webglcontextlost",as,!1),t.addEventListener("webglcontextrestored",U0,!1),t.addEventListener("webglcontextcreationerror",D0,!1),Z===null){let H="webgl2";if(Z=qn(H,R),Z===null)throw qn(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}function ci(){B=new DM(Z),B.init(),It=new Q1(Z,B),M=new PM(Z,B,e,It),I=new jb(Z),D=new zM(Z),k=new zb,G=new qb(Z,B,I,k,M,It,D),se=new IM(_),ne=new UM(_),ie=new TM(Z),jt=new RM(Z,ie),Le=new NM(Z,ie,D,jt),ce=new BM(Z,Le,ie,D),Te=new FM(Z,M,G),Ne=new LM(k),Me=new Ob(_,se,ne,B,M,jt,Ne),De=new Jb(_,k),Ze=new Bb,Se=new Wb(B),yt=new AM(_,se,ne,I,ce,d,l),Ye=new Xb(_,ce,M),en=new Kb(Z,D,M,I),Ke=new CM(Z,B,D),qe=new OM(Z,B,D),D.programs=Me.programs,_.capabilities=M,_.extensions=B,_.properties=k,_.renderLists=Ze,_.shadowMap=Ye,_.state=I,_.info=D}ci();let Tt=new pf(_,Z);function as(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function U0(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let R=D.autoReset,H=Ye.enabled,J=Ye.autoUpdate,ee=Ye.needsUpdate,K=Ye.type;ci(),D.autoReset=R,Ye.enabled=H,Ye.autoUpdate=J,Ye.needsUpdate=ee,Ye.type=K}function D0(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function N0(R){let H=R.target;H.removeEventListener("dispose",N0),(function(J){(function(ee){let K=k.get(ee).programs;K!==void 0&&(K.forEach((function(he){Me.releaseProgram(he)})),ee.isShaderMaterial&&Me.releaseShaderCache(ee))})(J),k.remove(J)})(H)}function O0(R,H,J){R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=bn,R.needsUpdate=!0,Tc(R,H,J),R.side=rr,R.needsUpdate=!0,Tc(R,H,J),R.side=2):Tc(R,H,J)}this.xr=Tt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let R=B.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=B.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(j,q,!1))},this.getSize=function(R){return R.set(j,q)},this.setSize=function(R,H,J=!0){Tt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(j=R,q=H,t.width=Math.floor(R*Q),t.height=Math.floor(H*Q),J===!0&&(t.style.width=R+"px",t.style.height=H+"px"),this.setViewport(0,0,R,H))},this.getDrawingBufferSize=function(R){return R.set(j*Q,q*Q).floor()},this.setDrawingBufferSize=function(R,H,J){j=R,q=H,Q=J,t.width=Math.floor(R*J),t.height=Math.floor(H*J),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(_e)},this.setViewport=function(R,H,J,ee){R.isVector4?_e.set(R.x,R.y,R.z,R.w):_e.set(R,H,J,ee),I.viewport(O.copy(_e).multiplyScalar(Q).round())},this.getScissor=function(R){return R.copy($)},this.setScissor=function(R,H,J,ee){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,H,J,ee),I.scissor(L.copy($).multiplyScalar(Q).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){I.setScissorTest(re=R)},this.setOpaqueSort=function(R){Y=R},this.setTransparentSort=function(R){ve=R},this.getClearColor=function(R){return R.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor.apply(yt,arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha.apply(yt,arguments)},this.clear=function(R=!0,H=!0,J=!0){let ee=0;if(R){let K=!1;if(S!==null){let he=S.texture.format;K=he===Mm||he===ym||he===_m}if(K){let he=S.texture.type,Pe=he===kr||he===Cs||he===fm||he===ja||he===gm||he===vm,Ee=yt.getClearColor(),ke=yt.getClearAlpha(),Je=Ee.r,it=Ee.g,Qe=Ee.b;Pe?(p[0]=Je,p[1]=it,p[2]=Qe,p[3]=ke,Z.clearBufferuiv(Z.COLOR,0,p)):(f[0]=Je,f[1]=it,f[2]=Qe,f[3]=ke,Z.clearBufferiv(Z.COLOR,0,f))}else ee|=Z.COLOR_BUFFER_BIT}H&&(ee|=Z.DEPTH_BUFFER_BIT),J&&(ee|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",as,!1),t.removeEventListener("webglcontextrestored",U0,!1),t.removeEventListener("webglcontextcreationerror",D0,!1),Ze.dispose(),Se.dispose(),k.dispose(),se.dispose(),ne.dispose(),ce.dispose(),jt.dispose(),en.dispose(),Me.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",z0),Tt.removeEventListener("sessionend",F0),os.stop()},this.renderBufferDirect=function(R,H,J,ee,K,he){H===null&&(H=U);let Pe=K.isMesh&&K.matrixWorld.determinant()<0,Ee=(function(zt,Hi,hi,$e,at){Hi.isScene!==!0&&(Hi=U),G.resetTextureUnits();let Ud=Hi.fog,c_=$e.isMeshStandardMaterial?Hi.environment:null,h_=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:or,Ec=($e.isMeshStandardMaterial?ne:se).get($e.envMap||c_),u_=$e.vertexColors===!0&&!!hi.attributes.color&&hi.attributes.color.itemSize===4,d_=!!hi.attributes.tangent&&(!!$e.normalMap||$e.anisotropy>0),p_=!!hi.morphAttributes.position,f_=!!hi.morphAttributes.normal,m_=!!hi.morphAttributes.color,X0=nr;$e.toneMapped&&(S!==null&&S.isXRRenderTarget!==!0||(X0=_.toneMapping));let j0=hi.morphAttributes.position||hi.morphAttributes.normal||hi.morphAttributes.color,g_=j0!==void 0?j0.length:0,et=k.get($e),v_=m.state.lights;if(T===!0&&(E===!0||zt!==F)){let Jn=zt===F&&$e.id===C;Ne.setState($e,zt,Jn)}let ui=!1;$e.version===et.__version?et.needsLights&&et.lightsStateVersion!==v_.state.version||et.outputColorSpace!==h_||at.isBatchedMesh&&et.batching===!1?ui=!0:at.isBatchedMesh||et.batching!==!0?at.isInstancedMesh&&et.instancing===!1?ui=!0:at.isInstancedMesh||et.instancing!==!0?at.isSkinnedMesh&&et.skinning===!1?ui=!0:at.isSkinnedMesh||et.skinning!==!0?at.isInstancedMesh&&et.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&et.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&et.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&et.instancingMorph===!1&&at.morphTexture!==null||et.envMap!==Ec||$e.fog===!0&&et.fog!==Ud?ui=!0:et.numClippingPlanes===void 0||et.numClippingPlanes===Ne.numPlanes&&et.numIntersection===Ne.numIntersection?(et.vertexAlphas!==u_||et.vertexTangents!==d_||et.morphTargets!==p_||et.morphNormals!==f_||et.morphColors!==m_||et.toneMapping!==X0||et.morphTargetsCount!==g_)&&(ui=!0):ui=!0:ui=!0:ui=!0:ui=!0:(ui=!0,et.__version=$e.version);let ls=et.currentProgram;ui===!0&&(ls=Tc($e,Hi,at));let q0=!1,Po=!1,Dd=!1,dn=ls.getUniforms(),Rr=et.uniforms;if(I.useProgram(ls.program)&&(q0=!0,Po=!0,Dd=!0),$e.id!==C&&(C=$e.id,Po=!0),q0||F!==zt){dn.setValue(Z,"projectionMatrix",zt.projectionMatrix),dn.setValue(Z,"viewMatrix",zt.matrixWorldInverse);let Jn=dn.map.cameraPosition;Jn!==void 0&&Jn.setValue(Z,X.setFromMatrixPosition(zt.matrixWorld)),M.logarithmicDepthBuffer&&dn.setValue(Z,"logDepthBufFC",2/(Math.log(zt.far+1)/Math.LN2)),($e.isMeshPhongMaterial||$e.isMeshToonMaterial||$e.isMeshLambertMaterial||$e.isMeshBasicMaterial||$e.isMeshStandardMaterial||$e.isShaderMaterial)&&dn.setValue(Z,"isOrthographic",zt.isOrthographicCamera===!0),F!==zt&&(F=zt,Po=!0,Dd=!0)}if(at.isSkinnedMesh){dn.setOptional(Z,at,"bindMatrix"),dn.setOptional(Z,at,"bindMatrixInverse");let Jn=at.skeleton;Jn&&(Jn.boneTexture===null&&Jn.computeBoneTexture(),dn.setValue(Z,"boneTexture",Jn.boneTexture,G))}at.isBatchedMesh&&(dn.setOptional(Z,at,"batchingTexture"),dn.setValue(Z,"batchingTexture",at._matricesTexture,G));let Nd=hi.morphAttributes;Nd.position===void 0&&Nd.normal===void 0&&Nd.color===void 0||Te.update(at,hi,ls),(Po||et.receiveShadow!==at.receiveShadow)&&(et.receiveShadow=at.receiveShadow,dn.setValue(Z,"receiveShadow",at.receiveShadow)),$e.isMeshGouraudMaterial&&$e.envMap!==null&&(Rr.envMap.value=Ec,Rr.flipEnvMap.value=Ec.isCubeTexture&&Ec.isRenderTargetTexture===!1?-1:1),$e.isMeshStandardMaterial&&$e.envMap===null&&Hi.environment!==null&&(Rr.envMapIntensity.value=Hi.environmentIntensity),Po&&(dn.setValue(Z,"toneMappingExposure",_.toneMappingExposure),et.needsLights&&(di=Dd,(Ai=Rr).ambientLightColor.needsUpdate=di,Ai.lightProbe.needsUpdate=di,Ai.directionalLights.needsUpdate=di,Ai.directionalLightShadows.needsUpdate=di,Ai.pointLights.needsUpdate=di,Ai.pointLightShadows.needsUpdate=di,Ai.spotLights.needsUpdate=di,Ai.spotLightShadows.needsUpdate=di,Ai.rectAreaLights.needsUpdate=di,Ai.hemisphereLights.needsUpdate=di),Ud&&$e.fog===!0&&De.refreshFogUniforms(Rr,Ud),De.refreshMaterialUniforms(Rr,$e,Q,q,m.state.transmissionRenderTarget[zt.id]),Ia.upload(Z,G0(et),Rr,G));var Ai,di;if($e.isShaderMaterial&&$e.uniformsNeedUpdate===!0&&(Ia.upload(Z,G0(et),Rr,G),$e.uniformsNeedUpdate=!1),$e.isSpriteMaterial&&dn.setValue(Z,"center",at.center),dn.setValue(Z,"modelViewMatrix",at.modelViewMatrix),dn.setValue(Z,"normalMatrix",at.normalMatrix),dn.setValue(Z,"modelMatrix",at.matrixWorld),$e.isShaderMaterial||$e.isRawShaderMaterial){let Jn=$e.uniformsGroups;for(let Od=0,x_=Jn.length;Od<x_;Od++){let Y0=Jn[Od];en.update(Y0,ls),en.bind(Y0,ls)}}return ls})(R,H,J,ee,K);I.setMaterial(ee,Pe);let ke=J.index,Je=1;if(ee.wireframe===!0){if(ke=Le.getWireframeAttribute(J),ke===void 0)return;Je=2}let it=J.drawRange,Qe=J.attributes.position,Mt=it.start*Je,Yn=(it.start+it.count)*Je;he!==null&&(Mt=Math.max(Mt,he.start*Je),Yn=Math.min(Yn,(he.start+he.count)*Je)),ke!==null?(Mt=Math.max(Mt,0),Yn=Math.min(Yn,ke.count)):Qe!=null&&(Mt=Math.max(Mt,0),Yn=Math.min(Yn,Qe.count));let Vi=Yn-Mt;if(Vi<0||Vi===1/0)return;let Zn;jt.setup(K,ee,Ee,J,ke);let At=Ke;if(ke!==null&&(Zn=ie.get(ke),At=qe,At.setIndex(Zn)),K.isMesh)ee.wireframe===!0?(I.setLineWidth(ee.wireframeLinewidth*P()),At.setMode(Z.LINES)):At.setMode(Z.TRIANGLES);else if(K.isLine){let zt=ee.linewidth;zt===void 0&&(zt=1),I.setLineWidth(zt*P()),K.isLineSegments?At.setMode(Z.LINES):K.isLineLoop?At.setMode(Z.LINE_LOOP):At.setMode(Z.LINE_STRIP)}else K.isPoints?At.setMode(Z.POINTS):K.isSprite&&At.setMode(Z.TRIANGLES);if(K.isBatchedMesh)K._multiDrawInstances!==null?At.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances):At.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else if(K.isInstancedMesh)At.renderInstances(Mt,Vi,K.count);else if(J.isInstancedBufferGeometry){let zt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Hi=Math.min(J.instanceCount,zt);At.renderInstances(Mt,Vi,Hi)}else At.render(Mt,Vi)},this.compile=function(R,H,J=null){J===null&&(J=R),m=Se.get(J),m.init(H),x.push(m),J.traverseVisible((function(K){K.isLight&&K.layers.test(H.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))})),R!==J&&R.traverseVisible((function(K){K.isLight&&K.layers.test(H.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))})),m.setupLights(_._useLegacyLights);let ee=new Set;return R.traverse((function(K){let he=K.material;if(he)if(Array.isArray(he))for(let Pe=0;Pe<he.length;Pe++){let Ee=he[Pe];O0(Ee,J,K),ee.add(Ee)}else O0(he,J,K),ee.add(he)})),x.pop(),m=null,ee},this.compileAsync=function(R,H,J=null){let ee=this.compile(R,H,J);return new Promise((K=>{function he(){ee.forEach((function(Pe){k.get(Pe).currentProgram.isReady()&&ee.delete(Pe)})),ee.size!==0?setTimeout(he,10):K(R)}B.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)}))};let Id=null;function z0(){os.stop()}function F0(){os.start()}let os=new q1;function B0(R,H,J,ee){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||oe.intersectsSprite(R)){ee&&X.setFromMatrixPosition(R.matrixWorld).applyMatrix4(z);let he=ce.update(R),Pe=R.material;Pe.visible&&g.push(R,he,Pe,J,X.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||oe.intersectsObject(R))){let he=ce.update(R),Pe=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),X.copy(R.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),X.copy(he.boundingSphere.center)),X.applyMatrix4(R.matrixWorld).applyMatrix4(z)),Array.isArray(Pe)){let Ee=he.groups;for(let ke=0,Je=Ee.length;ke<Je;ke++){let it=Ee[ke],Qe=Pe[it.materialIndex];Qe&&Qe.visible&&g.push(R,he,Qe,J,X.z,it)}}else Pe.visible&&g.push(R,he,Pe,J,X.z,null)}}let K=R.children;for(let he=0,Pe=K.length;he<Pe;he++)B0(K[he],H,J,ee)}function k0(R,H,J,ee){let K=R.opaque,he=R.transmissive,Pe=R.transparent;m.setupLightsView(J),T===!0&&Ne.setGlobalState(_.clippingPlanes,J),ee&&I.viewport(O.copy(ee)),K.length>0&&wc(K,H,J),he.length>0&&wc(he,H,J),Pe.length>0&&wc(Pe,H,J),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function V0(R,H,J,ee){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ee.id]===void 0&&(m.state.transmissionRenderTarget[ee.id]=new zn(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?Vl:kr,minFilter:$i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1}));let K=m.state.transmissionRenderTarget[ee.id],he=ee.viewport||O;K.setSize(he.z,he.w);let Pe=_.getRenderTarget();_.setRenderTarget(K),_.getClearColor(V),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear();let Ee=_.toneMapping;_.toneMapping=nr;let ke=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),m.setupLightsView(ee),T===!0&&Ne.setGlobalState(_.clippingPlanes,ee),wc(R,J,ee),G.updateMultisampleRenderTarget(K),G.updateRenderTargetMipmap(K),B.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let it=0,Qe=H.length;it<Qe;it++){let Mt=H[it],Yn=Mt.object,Vi=Mt.geometry,Zn=Mt.material,At=Mt.group;if(Zn.side===2&&Yn.layers.test(ee.layers)){let zt=Zn.side;Zn.side=bn,Zn.needsUpdate=!0,H0(Yn,J,ee,Vi,Zn,At),Zn.side=zt,Zn.needsUpdate=!0,Je=!0}}Je===!0&&(G.updateMultisampleRenderTarget(K),G.updateRenderTargetMipmap(K))}_.setRenderTarget(Pe),_.setClearColor(V,W),ke!==void 0&&(ee.viewport=ke),_.toneMapping=Ee}function wc(R,H,J){let ee=H.isScene===!0?H.overrideMaterial:null;for(let K=0,he=R.length;K<he;K++){let Pe=R[K],Ee=Pe.object,ke=Pe.geometry,Je=ee===null?Pe.material:ee,it=Pe.group;Ee.layers.test(J.layers)&&H0(Ee,H,J,ke,Je,it)}}function H0(R,H,J,ee,K,he){R.onBeforeRender(_,H,J,ee,K,he),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(_,H,J,ee,R,he),K.transparent===!0&&K.side===2&&K.forceSinglePass===!1?(K.side=bn,K.needsUpdate=!0,_.renderBufferDirect(J,H,ee,K,R,he),K.side=rr,K.needsUpdate=!0,_.renderBufferDirect(J,H,ee,K,R,he),K.side=2):_.renderBufferDirect(J,H,ee,K,R,he),R.onAfterRender(_,H,J,ee,K,he)}function Tc(R,H,J){H.isScene!==!0&&(H=U);let ee=k.get(R),K=m.state.lights,he=m.state.shadowsArray,Pe=K.state.version,Ee=Me.getParameters(R,K.state,he,H,J),ke=Me.getProgramCacheKey(Ee),Je=ee.programs;ee.environment=R.isMeshStandardMaterial?H.environment:null,ee.fog=H.fog,ee.envMap=(R.isMeshStandardMaterial?ne:se).get(R.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",N0),Je=new Map,ee.programs=Je);let it=Je.get(ke);if(it!==void 0){if(ee.currentProgram===it&&ee.lightsStateVersion===Pe)return W0(R,Ee),it}else Ee.uniforms=Me.getUniforms(R),R.onBuild(J,Ee,_),R.onBeforeCompile(Ee,_),it=Me.acquireProgram(Ee,ke),Je.set(ke,it),ee.uniforms=Ee.uniforms;let Qe=ee.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(Qe.clippingPlanes=Ne.uniform),W0(R,Ee),ee.needsLights=(function(Mt){return Mt.isMeshLambertMaterial||Mt.isMeshToonMaterial||Mt.isMeshPhongMaterial||Mt.isMeshStandardMaterial||Mt.isShadowMaterial||Mt.isShaderMaterial&&Mt.lights===!0})(R),ee.lightsStateVersion=Pe,ee.needsLights&&(Qe.ambientLightColor.value=K.state.ambient,Qe.lightProbe.value=K.state.probe,Qe.directionalLights.value=K.state.directional,Qe.directionalLightShadows.value=K.state.directionalShadow,Qe.spotLights.value=K.state.spot,Qe.spotLightShadows.value=K.state.spotShadow,Qe.rectAreaLights.value=K.state.rectArea,Qe.ltc_1.value=K.state.rectAreaLTC1,Qe.ltc_2.value=K.state.rectAreaLTC2,Qe.pointLights.value=K.state.point,Qe.pointLightShadows.value=K.state.pointShadow,Qe.hemisphereLights.value=K.state.hemi,Qe.directionalShadowMap.value=K.state.directionalShadowMap,Qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Qe.spotShadowMap.value=K.state.spotShadowMap,Qe.spotLightMatrix.value=K.state.spotLightMatrix,Qe.spotLightMap.value=K.state.spotLightMap,Qe.pointShadowMap.value=K.state.pointShadowMap,Qe.pointShadowMatrix.value=K.state.pointShadowMatrix),ee.currentProgram=it,ee.uniformsList=null,it}function G0(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=Ia.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function W0(R,H){let J=k.get(R);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}os.setAnimationLoop((function(R){Id&&Id(R)})),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(R){Id=R,Tt.setAnimationLoop(R),R===null?os.stop():os.start()},Tt.addEventListener("sessionstart",z0),Tt.addEventListener("sessionend",F0),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(y===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(H),H=Tt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,H,S),m=Se.get(R,x.length),m.init(H),x.push(m),z.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),oe.setFromProjectionMatrix(z),E=this.localClippingEnabled,T=Ne.init(this.clippingPlanes,E),g=Ze.get(R,v.length),g.init(),v.push(g),B0(R,H,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Y,ve);let J=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1;J&&yt.addToRenderList(g,R),this.info.render.frame++,T===!0&&Ne.beginShadows();let ee=m.state.shadowsArray;Ye.render(ee,R,H),T===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,he=g.transmissive;if(m.setupLights(_._useLegacyLights),H.isArrayCamera){let Pe=H.cameras;if(he.length>0)for(let Ee=0,ke=Pe.length;Ee<ke;Ee++)V0(K,he,R,Pe[Ee]);J&&yt.render(R);for(let Ee=0,ke=Pe.length;Ee<ke;Ee++){let Je=Pe[Ee];k0(g,R,Je,Je.viewport)}}else he.length>0&&V0(K,he,R,H),J&&yt.render(R),k0(g,R,H);S!==null&&(G.updateMultisampleRenderTarget(S),G.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(_,R,H),jt.resetDefaultState(),C=-1,F=null,x.pop(),x.length>0?(m=x[x.length-1],T===!0&&Ne.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),g=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,H,J){k.get(R.texture).__webglTexture=H,k.get(R.depthTexture).__webglTexture=J;let ee=k.get(R);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=J===void 0,ee.__autoAllocateDepthBuffer||B.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){let J=k.get(R);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,J=0){S=R,w=H,b=J;let ee=!0,K=null,he=!1,Pe=!1;if(R){let Ee=k.get(R);Ee.__useDefaultFramebuffer!==void 0?(I.bindFramebuffer(Z.FRAMEBUFFER,null),ee=!1):Ee.__webglFramebuffer===void 0?G.setupRenderTarget(R):Ee.__hasExternalTextures&&G.rebindTextures(R,k.get(R.texture).__webglTexture,k.get(R.depthTexture).__webglTexture);let ke=R.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Pe=!0);let Je=k.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(K=Array.isArray(Je[H])?Je[H][J]:Je[H],he=!0):K=R.samples>0&&G.useMultisampledRTT(R)===!1?k.get(R).__webglMultisampledFramebuffer:Array.isArray(Je)?Je[J]:Je,O.copy(R.viewport),L.copy(R.scissor),N=R.scissorTest}else O.copy(_e).multiplyScalar(Q).floor(),L.copy($).multiplyScalar(Q).floor(),N=re;if(I.bindFramebuffer(Z.FRAMEBUFFER,K)&&ee&&I.drawBuffers(R,K),I.viewport(O),I.scissor(L),I.setScissorTest(N),he){let Ee=k.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,J)}else if(Pe){let Ee=k.get(R.texture),ke=H||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ee.__webglTexture,J||0,ke)}C=-1},this.readRenderTargetPixels=function(R,H,J,ee,K,he,Pe){if(!R||!R.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=k.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ee=Ee[Pe]),Ee){I.bindFramebuffer(Z.FRAMEBUFFER,Ee);try{let ke=R.texture,Je=ke.format,it=ke.type;if(!M.textureFormatReadable(Je))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!M.textureTypeReadable(it))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");H>=0&&H<=R.width-ee&&J>=0&&J<=R.height-K&&Z.readPixels(H,J,ee,K,It.convert(Je),It.convert(it),he)}finally{let ke=S!==null?k.get(S).__webglFramebuffer:null;I.bindFramebuffer(Z.FRAMEBUFFER,ke)}}},this.copyFramebufferToTexture=function(R,H,J=0){let ee=Math.pow(2,-J),K=Math.floor(H.image.width*ee),he=Math.floor(H.image.height*ee);G.setTexture2D(H,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,J,0,0,R.x,R.y,K,he),I.unbindTexture()},this.copyTextureToTexture=function(R,H,J,ee=0){let K=H.image.width,he=H.image.height,Pe=It.convert(J.format),Ee=It.convert(J.type);G.setTexture2D(J,0),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,J.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,J.unpackAlignment),H.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,ee,R.x,R.y,K,he,Pe,Ee,H.image.data):H.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,ee,R.x,R.y,H.mipmaps[0].width,H.mipmaps[0].height,Pe,H.mipmaps[0].data):Z.texSubImage2D(Z.TEXTURE_2D,ee,R.x,R.y,Pe,Ee,H.image),ee===0&&J.generateMipmaps&&Z.generateMipmap(Z.TEXTURE_2D),I.unbindTexture()},this.copyTextureToTexture3D=function(R,H,J,ee,K=0){let he=R.max.x-R.min.x,Pe=R.max.y-R.min.y,Ee=R.max.z-R.min.z,ke=It.convert(ee.format),Je=It.convert(ee.type),it;if(ee.isData3DTexture)G.setTexture3D(ee,0),it=Z.TEXTURE_3D;else{if(!ee.isDataArrayTexture&&!ee.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");G.setTexture2DArray(ee,0),it=Z.TEXTURE_2D_ARRAY}Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,ee.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,ee.unpackAlignment);let Qe=Z.getParameter(Z.UNPACK_ROW_LENGTH),Mt=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),Yn=Z.getParameter(Z.UNPACK_SKIP_PIXELS),Vi=Z.getParameter(Z.UNPACK_SKIP_ROWS),Zn=Z.getParameter(Z.UNPACK_SKIP_IMAGES),At=J.isCompressedTexture?J.mipmaps[K]:J.image;Z.pixelStorei(Z.UNPACK_ROW_LENGTH,At.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,At.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,R.min.x),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,R.min.y),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,R.min.z),J.isDataTexture||J.isData3DTexture?Z.texSubImage3D(it,K,H.x,H.y,H.z,he,Pe,Ee,ke,Je,At.data):ee.isCompressedArrayTexture?Z.compressedTexSubImage3D(it,K,H.x,H.y,H.z,he,Pe,Ee,ke,At.data):Z.texSubImage3D(it,K,H.x,H.y,H.z,he,Pe,Ee,ke,Je,At),Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Qe),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Mt),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Yn),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Vi),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Zn),K===0&&ee.generateMipmaps&&Z.generateMipmap(it),I.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?G.setTextureCube(R,0):R.isData3DTexture?G.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?G.setTexture2DArray(R,0):G.setTexture2D(R,0),I.unbindTexture()},this.resetState=function(){w=0,b=0,S=null,I.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ps}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Fu?"display-p3":"srgb",t.unpackColorSpace=dt.workingColorSpace===Hl?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ih=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Uh=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ge(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ka=class extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Va=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ol,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return G1("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new A,Us=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ve(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array),r=Ve(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array),r=Ve(r,this.array),s=Ve(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},xl=class extends rn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ba,zo=new A,Sa=new A,wa=new A,Ta=new te,Fo=new te,ev=new Ae,Yc=new A,Bo=new A,Zc=new A,zg=new te,op=new te,Fg=new te,Dh=class extends ot{constructor(e=new xl){if(super(),this.isSprite=!0,this.type="Sprite",ba===void 0){ba=new He;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Va(t,5);ba.setIndex([0,1,2,0,2,3]),ba.setAttribute("position",new Us(n,3,0,!1)),ba.setAttribute("uv",new Us(n,2,3,!1))}this.geometry=ba,this.material=e,this.center=new te(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sa.setFromMatrixScale(this.matrixWorld),ev.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sa.multiplyScalar(-wa.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;Jc(Yc.set(-.5,-.5,0),wa,a,Sa,r,s),Jc(Bo.set(.5,-.5,0),wa,a,Sa,r,s),Jc(Zc.set(.5,.5,0),wa,a,Sa,r,s),zg.set(0,0),op.set(1,0),Fg.set(1,1);let o=e.ray.intersectTriangle(Yc,Bo,Zc,!1,zo);if(o===null&&(Jc(Bo.set(-.5,.5,0),wa,a,Sa,r,s),op.set(0,1),o=e.ray.intersectTriangle(Yc,Zc,Bo,!1,zo),o===null))return;let l=e.ray.origin.distanceTo(zo);l<e.near||l>e.far||t.push({distance:l,point:zo.clone(),uv:er.getInterpolation(zo,Yc,Bo,Zc,zg,op,Fg,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Jc(i,e,t,n,r,s){Ta.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Fo.x=s*Ta.x-r*Ta.y,Fo.y=r*Ta.x+s*Ta.y):Fo.copy(Ta),i.copy(e),i.x+=Fo.x,i.y+=Fo.y,i.applyMatrix4(ev)}var Kc=new A,Bg=new A,Nh=class extends ot{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,r=t.length;n<r;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,s;for(s=0;s<r.length&&!(t<r[s].distance);s++);return r.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Kc.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(Kc);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Kc.setFromMatrixPosition(e.matrixWorld),Bg.setFromMatrixPosition(this.matrixWorld);let n=Kc.distanceTo(Bg)/e.zoom,r,s;for(t[0].object.visible=!0,r=1,s=t.length;r<s;r++){let a=t[r].distance;if(t[r].object.visible&&(a-=a*t[r].hysteresis),!(n>=a))break;t[r-1].object.visible=!1,t[r].object.visible=!0}for(this._currentLevel=r-1;r<s;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let r=0,s=n.length;r<s;r++){let a=n[r];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},kg=new A,Vg=new pt,Hg=new pt,$b=new A,Gg=new Ae,$c=new A,lp=new nn,Wg=new Ae,cp=new Vr,Oh=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bp,this.bindMatrix=new Ae,this.bindMatrixInverse=new Ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$c),this.boundingBox.expandByPoint($c)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$c),this.boundingSphere.expandByPoint($c)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lp.copy(this.boundingSphere),lp.applyMatrix4(r),e.ray.intersectsSphere(lp)!==!1&&(Wg.copy(r).invert(),cp.copy(e.ray).applyMatrix4(Wg),this.boundingBox!==null&&cp.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,cp)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===B1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Vg.fromBufferAttribute(r.attributes.skinIndex,e),Hg.fromBufferAttribute(r.attributes.skinWeight,e),kg.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Hg.getComponent(s);if(a!==0){let o=Vg.getComponent(s);Gg.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector($b.copy(kg).applyMatrix4(Gg),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},_l=class extends ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Li=class extends kt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xg=new Ae,Qb=new Ae,zh=class i{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ae)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ae;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Qb;Xg.multiplyMatrices(o,t[s]),Xg.toArray(n,16*s)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Li(t,e,e,Qn,$n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new _l),this.bones.push(a),this.boneInverses.push(new Ae().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},Gr=class extends tt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ea=new Ae,jg=new Ae,Qc=[],qg=new ln,eS=new Ae,ko=new vt,Vo=new nn,Fh=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,eS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ea),qg.copy(e.boundingBox).applyMatrix4(Ea),this.boundingBox.union(qg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ea),Vo.copy(e.boundingSphere).applyMatrix4(Ea),this.boundingSphere.union(Vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=r[s+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),e.ray.intersectsSphere(Vo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ea),jg.multiplyMatrices(n,Ea),ko.matrixWorld=jg,ko.raycast(e,Qc);for(let a=0,o=Qc.length;a<o;a++){let l=Qc[a];l.instanceId=s,l.object=this,t.push(l)}Qc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(r*this.count),r,this.count,xm,$n));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function tS(i,e){return i.z-e.z}function nS(i,e){return e.z-i.z}var ff=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,r=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];r.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}},Aa="batchId",Nr=new Ae,Yg=new Ae,iS=new Ae,Zg=new Ae,hp=new ar,eh=new ln,ms=new nn,Ho=new A,up=new ff,mn=new vt,th=[];function rS(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let r=i.count;for(let s=0;s<r;s++)for(let a=0;a<n;a++)e.setComponent(s+t,a,i.getComponent(s,a))}else e.array.set(i.array,t*n);e.needsUpdate=!0}var Bh=class extends vt{get maxGeometryCount(){return this._maxGeometryCount}constructor(e,t,n=2*t,r){super(new He,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawRanges=[],this._reservedRanges=[],this._visibility=[],this._active=[],this._bounds=[],this._maxGeometryCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._visibilityChanged=!0,this._matricesTexture=null,this._initMatricesTexture()}_initMatricesTexture(){let e=Math.sqrt(4*this._maxGeometryCount);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Li(t,e,e,Qn,$n);this._matricesTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxGeometryCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let o in e.attributes){let l=e.getAttribute(o),{array:c,itemSize:h,normalized:u}=l,d=new c.constructor(n*h),p=new tt(d,h,u);t.setAttribute(o,p)}if(e.getIndex()!==null){let o=n>65536?new Uint32Array(s):new Uint16Array(s);t.setIndex(new tt(o,1))}let a=r>65536?new Uint32Array(n):new Uint16Array(n);t.setAttribute(Aa,new tt(a,1)),this._geometryInitialized=!0}}_validateGeometry(e){if(e.getAttribute(Aa))throw new Error(`BatchedMesh: Geometry cannot use attribute "${Aa}"`);let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(n===Aa)continue;if(!e.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),s=t.getAttribute(n);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this._geometryCount,t=this.boundingBox,n=this._active;t.makeEmpty();for(let r=0;r<e;r++)n[r]!==!1&&(this.getMatrixAt(r,Nr),this.getBoundingBoxAt(r,eh).applyMatrix4(Nr),t.union(eh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this._geometryCount,t=this.boundingSphere,n=this._active;t.makeEmpty();for(let r=0;r<e;r++)n[r]!==!1&&(this.getMatrixAt(r,Nr),this.getBoundingSphereAt(r,ms).applyMatrix4(Nr),t.union(ms))}addGeometry(e,t=-1,n=-1){if(this._initializeGeometry(e),this._validateGeometry(e),this._geometryCount>=this._maxGeometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");let r={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1},s=null,a=this._reservedRanges,o=this._drawRanges,l=this._bounds;this._geometryCount!==0&&(s=a[a.length-1]),r.vertexCount=t===-1?e.getAttribute("position").count:t,r.vertexStart=s===null?0:s.vertexStart+s.vertexCount;let c=e.getIndex(),h=c!==null;if(h&&(r.indexCount=n===-1?c.count:n,r.indexStart=s===null?0:s.indexStart+s.indexCount),r.indexStart!==-1&&r.indexStart+r.indexCount>this._maxIndexCount||r.vertexStart+r.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let u=this._visibility,d=this._active,p=this._matricesTexture,f=this._matricesTexture.image.data;u.push(!0),d.push(!0);let g=this._geometryCount;this._geometryCount++,iS.toArray(f,16*g),p.needsUpdate=!0,a.push(r),o.push({start:h?r.indexStart:r.vertexStart,count:-1}),l.push({boxInitialized:!1,box:new ln,sphereInitialized:!1,sphere:new nn});let m=this.geometry.getAttribute(Aa);for(let v=0;v<r.vertexCount;v++)m.setX(r.vertexStart+v,g);return m.needsUpdate=!0,this.setGeometryAt(g,e),g}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,s=n.getIndex(),a=t.getIndex(),o=this._reservedRanges[e];if(r&&a.count>o.indexCount||t.attributes.position.count>o.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.vertexCount;for(let p in n.attributes){if(p===Aa)continue;let f=t.getAttribute(p),g=n.getAttribute(p);rS(f,g,l);let m=f.itemSize;for(let v=f.count,x=c;v<x;v++){let _=l+v;for(let y=0;y<m;y++)g.setComponent(_,y,0)}g.needsUpdate=!0,g.addUpdateRange(l*m,c*m)}if(r){let p=o.indexStart;for(let f=0;f<a.count;f++)s.setX(p+f,l+a.getX(f));for(let f=a.count,g=o.indexCount;f<g;f++)s.setX(p+f,l);s.needsUpdate=!0,s.addUpdateRange(p,o.indexCount)}let h=this._bounds[e];t.boundingBox!==null?(h.box.copy(t.boundingBox),h.boxInitialized=!0):h.boxInitialized=!1,t.boundingSphere!==null?(h.sphere.copy(t.boundingSphere),h.sphereInitialized=!0):h.sphereInitialized=!1;let u=this._drawRanges[e],d=t.getAttribute("position");return u.count=r?a.count:d.count,this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._active;return e>=t.length||t[e]===!1||(t[e]=!1,this._visibilityChanged=!0),this}getInstanceCountAt(e){return this._multiDrawInstances===null?null:this._multiDrawInstances[e]}setInstanceCountAt(e,t){return this._multiDrawInstances===null&&(this._multiDrawInstances=new Int32Array(this._maxGeometryCount).fill(1)),this._multiDrawInstances[e]=t,e}getBoundingBoxAt(e,t){if(this._active[e]===!1)return null;let n=this._bounds[e],r=n.box,s=this.geometry;if(n.boxInitialized===!1){r.makeEmpty();let a=s.index,o=s.attributes.position,l=this._drawRanges[e];for(let c=l.start,h=l.start+l.count;c<h;c++){let u=c;a&&(u=a.getX(u)),r.expandByPoint(Ho.fromBufferAttribute(o,u))}n.boxInitialized=!0}return t.copy(r),t}getBoundingSphereAt(e,t){if(this._active[e]===!1)return null;let n=this._bounds[e],r=n.sphere,s=this.geometry;if(n.sphereInitialized===!1){r.makeEmpty(),this.getBoundingBoxAt(e,eh),eh.getCenter(r.center);let a=s.index,o=s.attributes.position,l=this._drawRanges[e],c=0;for(let h=l.start,u=l.start+l.count;h<u;h++){let d=h;a&&(d=a.getX(d)),Ho.fromBufferAttribute(o,d),c=Math.max(c,r.center.distanceToSquared(Ho))}r.radius=Math.sqrt(c),n.sphereInitialized=!0}return t.copy(r),t}setMatrixAt(e,t){let n=this._active,r=this._matricesTexture,s=this._matricesTexture.image.data;return e>=this._geometryCount||n[e]===!1||(t.toArray(s,16*e),r.needsUpdate=!0),this}getMatrixAt(e,t){let n=this._active,r=this._matricesTexture.image.data;return e>=this._geometryCount||n[e]===!1?null:t.fromArray(r,16*e)}setVisibleAt(e,t){let n=this._visibility,r=this._active;return e>=this._geometryCount||r[e]===!1||n[e]===t||(n[e]=t,this._visibilityChanged=!0),this}getVisibleAt(e){let t=this._visibility,n=this._active;return!(e>=this._geometryCount||n[e]===!1)&&t[e]}raycast(e,t){let n=this._visibility,r=this._active,s=this._drawRanges,a=this._geometryCount,o=this.matrixWorld,l=this.geometry;mn.material=this.material,mn.geometry.index=l.index,mn.geometry.attributes=l.attributes,mn.geometry.boundingBox===null&&(mn.geometry.boundingBox=new ln),mn.geometry.boundingSphere===null&&(mn.geometry.boundingSphere=new nn);for(let c=0;c<a;c++){if(!n[c]||!r[c])continue;let h=s[c];mn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(c,mn.matrixWorld).premultiply(o),this.getBoundingBoxAt(c,mn.geometry.boundingBox),this.getBoundingSphereAt(c,mn.geometry.boundingSphere),mn.raycast(e,th);for(let u=0,d=th.length;u<d;u++){let p=th[u];p.object=this,p.batchId=c,t.push(p)}th.length=0}mn.material=null,mn.geometry.index=null,mn.geometry.attributes={},mn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._drawRanges=e._drawRanges.map((t=>({...t}))),this._reservedRanges=e._reservedRanges.map((t=>({...t}))),this._visibility=e._visibility.slice(),this._active=e._active.slice(),this._bounds=e._bounds.map((t=>({boxInitialized:t.boxInitialized,box:t.box.clone(),sphereInitialized:t.sphereInitialized,sphere:t.sphere.clone()}))),this._maxGeometryCount=e._maxGeometryCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.slice(),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this}onBeforeRender(e,t,n,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=r.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=this._active,c=this._visibility,h=this._multiDrawStarts,u=this._multiDrawCounts,d=this._drawRanges,p=this.perObjectFrustumCulled;p&&(Zg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),hp.setFromProjectionMatrix(Zg,e.coordinateSystem));let f=0;if(this.sortObjects){Yg.copy(this.matrixWorld).invert(),Ho.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Yg);for(let v=0,x=c.length;v<x;v++)if(c[v]&&l[v]){this.getMatrixAt(v,Nr),this.getBoundingSphereAt(v,ms).applyMatrix4(Nr);let _=!1;if(p&&(_=!hp.intersectsSphere(ms)),!_){let y=Ho.distanceTo(ms.center);up.push(d[v],y)}}let g=up.list,m=this.customSort;m===null?g.sort(s.transparent?nS:tS):m.call(this,g,n);for(let v=0,x=g.length;v<x;v++){let _=g[v];h[f]=_.start*o,u[f]=_.count,f++}up.reset()}else for(let g=0,m=c.length;g<m;g++)if(c[g]&&l[g]){let v=!1;if(p&&(this.getMatrixAt(g,Nr),this.getBoundingSphereAt(g,ms).applyMatrix4(Nr),v=!hp.intersectsSphere(ms)),!v){let x=d[g];h[f]=x.start*o,u[f]=x.count,f++}}this._multiDrawCount=f,this._visibilityChanged=!1}onBeforeShadow(e,t,n,r,s,a){this.onBeforeRender(e,null,r,s,a)}},cn=class extends rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},kh=new A,Vh=new A,Jg=new Ae,Go=new Vr,nh=new nn,dp=new A,Kg=new A,Di=class extends ot{constructor(e=new He,t=new cn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)kh.fromBufferAttribute(t,r-1),Vh.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=kh.distanceTo(Vh);e.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nh.copy(n.boundingSphere),nh.applyMatrix4(r),nh.radius+=s,e.ray.intersectsSphere(nh)===!1)return;Jg.copy(r).invert(),Go.copy(e.ray).applyMatrix4(Jg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let f=d,g=p-1;f<g;f+=c){let m=h.getX(f),v=h.getX(f+1),x=ih(this,e,Go,l,m,v);x&&t.push(x)}if(this.isLineLoop){let f=h.getX(p-1),g=h.getX(d),m=ih(this,e,Go,l,f,g);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,g=p-1;f<g;f+=c){let m=ih(this,e,Go,l,f,f+1);m&&t.push(m)}if(this.isLineLoop){let f=ih(this,e,Go,l,p-1,d);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ih(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(kh.fromBufferAttribute(a,r),Vh.fromBufferAttribute(a,s),t.distanceSqToSegment(kh,Vh,dp,Kg)>n)return;dp.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(dp);return o<e.near||o>e.far?void 0:{distance:o,point:Kg.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,object:i}}var $g=new A,Qg=new A,ti=class extends Di{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)$g.fromBufferAttribute(t,r),Qg.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+$g.distanceTo(Qg);e.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Hh=class extends Di{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},yl=class extends rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},e1=new Ae,mf=new Vr,rh=new nn,sh=new A,Gh=class extends ot{constructor(e=new He,t=new yl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rh.copy(n.boundingSphere),rh.applyMatrix4(r),rh.radius+=s,e.ray.intersectsSphere(rh)===!1)return;e1.copy(r).invert(),mf.copy(e.ray).applyMatrix4(e1);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);sh.fromBufferAttribute(h,p),t1(sh,p,l,r,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)sh.fromBufferAttribute(h,u),t1(sh,u,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function t1(i,e,t,n,r,s,a){let o=mf.distanceSqToPoint(i);if(o<t){let l=new A;mf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var gf=class extends kt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:qt,this.magFilter=s!==void 0?s:qt,this.generateMipmaps=!1;let h=this;"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback((function u(){h.needsUpdate=!0,e.requestVideoFrameCallback(u)}))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!("requestVideoFrameCallback"in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},vf=class extends kt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Bt,this.minFilter=Bt,this.generateMipmaps=!1,this.needsUpdate=!0}},Ha=class extends kt{constructor(e,t,n,r,s,a,o,l,c,h,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},xf=class extends Ha{constructor(e,t,n,r,s,a){super(e,t,n,s,a),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=Ui}},_f=class extends Ha{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,sr),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Ds=class extends kt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new te:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new A,r=[],s=[],a=[],o=new A,l=new Ae;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new A)}s[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Ct(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Ct(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ga=class extends Bn{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new te){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wh=class extends Ga{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wm(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,r(a,o,d,p)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}var ah=new A,pp=new wm,fp=new wm,mp=new wm,Xh=class extends Bn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new A){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(ah.subVectors(r[0],r[1]).add(r[0]),o=ah);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(ah.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=ah),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),pp.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,g,m),fp.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,g,m),mp.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(pp.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),fp.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),mp.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(pp.calc(h),fp.calc(h),mp.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new A().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function n1(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function Zo(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function Jo(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var Ml=class extends Bn{constructor(e=new te,t=new te,n=new te,r=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new te){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Jo(e,r.x,s.x,a.x,o.x),Jo(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jh=class extends Bn{constructor(e=new A,t=new A,n=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new A){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Jo(e,r.x,s.x,a.x,o.x),Jo(e,r.y,s.y,a.y,o.y),Jo(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bl=class extends Bn{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qh=class extends Bn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends Bn{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Zo(e,r.x,s.x,a.x),Zo(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends Bn{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Zo(e,r.x,s.x,a.x),Zo(e,r.y,s.y,a.y),Zo(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(n1(o,l.x,c.x,h.x,u.x),n1(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new te().fromArray(r))}return this}},Yh=Object.freeze({__proto__:null,ArcCurve:Wh,CatmullRomCurve3:Xh,CubicBezierCurve:Ml,CubicBezierCurve3:jh,EllipseCurve:Ga,LineCurve:bl,LineCurve3:qh,QuadraticBezierCurve:Sl,QuadraticBezierCurve3:wl,SplineCurve:Tl}),Zh=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Yh[r.type]().fromJSON(r))}return this}},Ns=class extends Zh{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bl(this.currentPoint.clone(),new te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Sl(this.currentPoint.clone(),new te(e,t),new te(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Ml(this.currentPoint.clone(),new te(e,t),new te(n,r),new te(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Tl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new Ga(e,t,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},El=class i extends He{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ct(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new A,d=new te,p=new A,f=new A,g=new A,m=0,v=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let x=0;x<=t;x++){let _=n+x*h*r,y=Math.sin(_),w=Math.cos(_);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*w,a.push(u.x,u.y,u.z),d.x=x/t,d.y=b/(e.length-1),o.push(d.x,d.y);let S=l[3*b+0]*y,C=l[3*b+1],F=l[3*b+0]*w;c.push(S,C,F)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,w=y,b=y+e.length,S=y+e.length+1,C=y+1;s.push(w,b,C),s.push(S,C,b)}this.setIndex(s),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(o,2)),this.setAttribute("normal",new ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Jh=class i extends El{constructor(e=1,t=1,n=4,r=8){let s=new Ns;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Kh=class i extends He{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new A,h=new te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wa=class i extends He{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,g=[],m=n/2,v=0;function x(_){let y=f,w=new te,b=new A,S=0,C=_===!0?e:t,F=_===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,m*F,0),d.push(0,F,0),p.push(.5,.5),f++;let O=f;for(let L=0;L<=r;L++){let N=L/r*l+o,V=Math.cos(N),W=Math.sin(N);b.x=C*W,b.y=m*F,b.z=C*V,u.push(b.x,b.y,b.z),d.push(0,F,0),w.x=.5*V+.5,w.y=.5*W*F+.5,p.push(w.x,w.y),f++}for(let L=0;L<r;L++){let N=y+L,V=O+L;_===!0?h.push(V,V+1,N):h.push(V+1,V,N),S+=3}c.addGroup(v,S,_===!0?1:2),v+=S}(function(){let _=new A,y=new A,w=0,b=(t-e)/n;for(let S=0;S<=s;S++){let C=[],F=S/s,O=F*(t-e)+e;for(let L=0;L<=r;L++){let N=L/r,V=N*l+o,W=Math.sin(V),j=Math.cos(V);y.x=O*W,y.y=-F*n+m,y.z=O*j,u.push(y.x,y.y,y.z),_.set(W,b,j).normalize(),d.push(_.x,_.y,_.z),p.push(N,1-F),C.push(f++)}g.push(C)}for(let S=0;S<r;S++)for(let C=0;C<s;C++){let F=g[C][S],O=g[C+1][S],L=g[C+1][S+1],N=g[C][S+1];h.push(F,O,N),h.push(O,L,N),w+=6}c.addGroup(v,w,0),v+=w})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$h=class i extends Wa{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wr=class i extends He{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(d,p,f,g){let m=g+1,v=[];for(let x=0;x<=m;x++){v[x]=[];let _=d.clone().lerp(f,x/m),y=p.clone().lerp(f,x/m),w=m-x;for(let b=0;b<=w;b++)v[x][b]=b===0&&x===m?_:_.clone().lerp(y,b/w)}for(let x=0;x<m;x++)for(let _=0;_<2*(m-x)-1;_++){let y=Math.floor(_/2);_%2==0?(l(v[x][y+1]),l(v[x+1][y]),l(v[x][y])):(l(v[x][y+1]),l(v[x+1][y+1]),l(v[x+1][y]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,g){g<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new A,f=new A,g=new A;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],g),o(p,f,g,d)})(r),(function(d){let p=new A;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let d=new A;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let g=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-m)}var p;(function(){let f=new A,g=new A,m=new A,v=new A,x=new te,_=new te,y=new te;for(let w=0,b=0;w<s.length;w+=9,b+=6){f.set(s[w+0],s[w+1],s[w+2]),g.set(s[w+3],s[w+4],s[w+5]),m.set(s[w+6],s[w+7],s[w+8]),x.set(a[b+0],a[b+1]),_.set(a[b+2],a[b+3]),y.set(a[b+4],a[b+5]),v.copy(f).add(g).add(m).divideScalar(3);let S=u(v);h(x,b+0,f,S),h(_,b+2,g,S),h(y,b+4,m,S)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],v=a[f+4],x=Math.max(g,m,v),_=Math.min(g,m,v);x>.9&&_<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(s.slice(),3)),this.setAttribute("uv",new ye(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Qh=class i extends Wr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},oh=new A,lh=new A,gp=new A,ch=new er,eu=class extends He{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Rs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:v}=ch;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),ch.getNormal(gp),u[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let _=(x+1)%3,y=u[x],w=u[_],b=ch[h[x]],S=ch[h[_]],C=`${y}_${w}`,F=`${w}_${y}`;F in d&&d[F]?(gp.dot(d[F].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(S.x,S.y,S.z)),d[F]=null):C in d||(d[C]={index0:c[x],index1:c[_],normal:gp.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];oh.fromBufferAttribute(o,g),lh.fromBufferAttribute(o,m),p.push(oh.x,oh.y,oh.z),p.push(lh.x,lh.y,lh.z)}this.setAttribute("position",new ye(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ir=class extends Ns{constructor(e){super(e),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ns().fromJSON(r))}return this}},sS=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=i1(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(n&&(s=(function(f,g,m,v){let x=[],_,y,w,b,S;for(_=0,y=g.length;_<y;_++)w=g[_]*v,b=_<y-1?g[_+1]*v:f.length,S=i1(f,w,b,v,!1),S===S.next&&(S.steiner=!0),x.push(pS(S));for(x.sort(hS),_=0;_<x.length;_++)m=uS(x[_],m);return m})(i,e,s,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let f=t;f<r;f+=t)u=i[f],d=i[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Al(s,a,t,o,l,p,0),a};function i1(i,e,t,n,r){let s,a;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(i,e,t,n)>0)for(s=e;s<t;s+=n)a=r1(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=r1(s,i[s],i[s+1],a);return a&&ku(a,a.next)&&(Cl(a),a=a.next),a}function Os(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!ku(n,n.next)&&Et(n.prev,n,n.next)!==0)n=n.next;else{if(Cl(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Al(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=yf(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(g){let m,v,x,_,y,w,b,S,C=1;do{for(v=g,g=null,y=null,w=0;v;){for(w++,x=v,b=0,m=0;m<C&&(b++,x=x.nextZ,x);m++);for(S=C;b>0||S>0&&x;)b!==0&&(S===0||!x||v.z<=x.z)?(_=v,v=v.nextZ,b--):(_=x,x=x.nextZ,S--),y?y.nextZ=_:g=_,_.prevZ=y,y=_;v=x}y.nextZ=null,C*=2}while(w>1)})(f)})(i,n,r,s);let o,l,c=i;for(;i.prev!==i.next;)if(o=i.prev,l=i.next,s?oS(i,n,r,s):aS(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Cl(i),i=l.next,c=l.next;else if((i=l)===c){a?a===1?Al(i=lS(Os(i),e,t),e,t,n,r,s,2):a===2&&cS(i,e,t,n,r,s):Al(Os(i),e,t,n,r,s,1);break}}function aS(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Pa(r,o,s,l,a,c,f.x,f.y)&&Et(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function oS(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Et(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,v=yf(p,f,e,t,n),x=yf(g,m,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=v&&y&&y.z<=x;){if(_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Pa(o,h,l,u,c,d,_.x,_.y)&&Et(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&Pa(o,h,l,u,c,d,y.x,y.y)&&Et(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=v;){if(_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Pa(o,h,l,u,c,d,_.x,_.y)&&Et(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&Pa(o,h,l,u,c,d,y.x,y.y)&&Et(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lS(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!ku(r,s)&&tv(r,n,n.next,s)&&Rl(r,s)&&Rl(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Cl(n),Cl(n.next),n=i=s),n=n.next}while(n!==i);return Os(n)}function cS(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fS(a,o)){let l=nv(a,o);return a=Os(a,a.next),l=Os(l,l.next),Al(a,e,t,n,r,s,0),void Al(l,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function hS(i,e){return i.x-e.x}function uS(i,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,g=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&Pa(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Rl(o,r)&&(f<g||f===g&&(o.x>a.x||o.x===a.x&&dS(a,o)))&&(a=o,g=f)),o=o.next;while(o!==u);return a})(i,e);if(!t)return e;let n=nv(t,i);return Os(n,n.next),Os(t,t.next)}function dS(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function yf(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function pS(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pa(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function fS(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&tv(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(Rl(i,e)&&Rl(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||ku(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ku(i,e){return i.x===e.x&&i.y===e.y}function tv(i,e,t,n){let r=uh(Et(i,e,t)),s=uh(Et(i,e,n)),a=uh(Et(t,n,i)),o=uh(Et(t,n,e));return r!==s&&a!==o||!(r!==0||!hh(i,t,e))||!(s!==0||!hh(i,n,e))||!(a!==0||!hh(t,i,n))||!(o!==0||!hh(t,e,n))}function hh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function uh(i){return i>0?1:i<0?-1:0}function Rl(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function nv(i,e){let t=new Mf(i.i,i.x,i.y),n=new Mf(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function r1(i,e,t,n){let r=new Mf(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Cl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mf(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ii=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];s1(e),a1(n,e);let a=e.length;t.forEach(s1);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,a1(n,t[l]);let o=sS(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function s1(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function a1(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var tu=class i extends He{constructor(e=new ir([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:mS,_,y,w,b,S,C=!1;v&&(_=v.getSpacedPoints(h),C=!0,d=!1,y=v.computeFrenetFrames(h,!1),w=new A,b=new A,S=new A),d||(m=0,p=0,f=0,g=0);let F=o.extractPoints(c),O=F.shape,L=F.holes;if(!Ii.isClockWise(O)){O=O.reverse();for(let P=0,B=L.length;P<B;P++){let M=L[P];Ii.isClockWise(M)&&(L[P]=M.reverse())}}let N=Ii.triangulateShape(O,L),V=O;for(let P=0,B=L.length;P<B;P++){let M=L[P];O=O.concat(M)}function W(P,B,M){return B||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(B,M)}let j=O.length,q=N.length;function Q(P,B,M){let I,D,k,G=P.x-B.x,se=P.y-B.y,ne=M.x-P.x,ie=M.y-P.y,Le=G*G+se*se,ce=G*ie-se*ne;if(Math.abs(ce)>Number.EPSILON){let Me=Math.sqrt(Le),De=Math.sqrt(ne*ne+ie*ie),Ze=B.x-se/Me,Se=B.y+G/Me,Ne=((M.x-ie/De-Ze)*ie-(M.y+ne/De-Se)*ne)/(G*ie-se*ne);I=Ze+G*Ne-P.x,D=Se+se*Ne-P.y;let Ye=I*I+D*D;if(Ye<=2)return new te(I,D);k=Math.sqrt(Ye/2)}else{let Me=!1;G>Number.EPSILON?ne>Number.EPSILON&&(Me=!0):G<-Number.EPSILON?ne<-Number.EPSILON&&(Me=!0):Math.sign(se)===Math.sign(ie)&&(Me=!0),Me?(I=-se,D=G,k=Math.sqrt(Le)):(I=G,D=se,k=Math.sqrt(Le/2))}return new te(I/k,D/k)}let Y=[];for(let P=0,B=V.length,M=B-1,I=P+1;P<B;P++,M++,I++)M===B&&(M=0),I===B&&(I=0),Y[P]=Q(V[P],V[M],V[I]);let ve=[],_e,$=Y.concat();for(let P=0,B=L.length;P<B;P++){let M=L[P];_e=[];for(let I=0,D=M.length,k=D-1,G=I+1;I<D;I++,k++,G++)k===D&&(k=0),G===D&&(G=0),_e[I]=Q(M[I],M[k],M[G]);ve.push(_e),$=$.concat(_e)}for(let P=0;P<m;P++){let B=P/m,M=p*Math.cos(B*Math.PI/2),I=f*Math.sin(B*Math.PI/2)+g;for(let D=0,k=V.length;D<k;D++){let G=W(V[D],Y[D],I);T(G.x,G.y,-M)}for(let D=0,k=L.length;D<k;D++){let G=L[D];_e=ve[D];for(let se=0,ne=G.length;se<ne;se++){let ie=W(G[se],_e[se],I);T(ie.x,ie.y,-M)}}}let re=f+g;for(let P=0;P<j;P++){let B=d?W(O[P],$[P],re):O[P];C?(b.copy(y.normals[0]).multiplyScalar(B.x),w.copy(y.binormals[0]).multiplyScalar(B.y),S.copy(_[0]).add(b).add(w),T(S.x,S.y,S.z)):T(B.x,B.y,0)}for(let P=1;P<=h;P++)for(let B=0;B<j;B++){let M=d?W(O[B],$[B],re):O[B];C?(b.copy(y.normals[P]).multiplyScalar(M.x),w.copy(y.binormals[P]).multiplyScalar(M.y),S.copy(_[P]).add(b).add(w),T(S.x,S.y,S.z)):T(M.x,M.y,u/h*P)}for(let P=m-1;P>=0;P--){let B=P/m,M=p*Math.cos(B*Math.PI/2),I=f*Math.sin(B*Math.PI/2)+g;for(let D=0,k=V.length;D<k;D++){let G=W(V[D],Y[D],I);T(G.x,G.y,u+M)}for(let D=0,k=L.length;D<k;D++){let G=L[D];_e=ve[D];for(let se=0,ne=G.length;se<ne;se++){let ie=W(G[se],_e[se],I);C?T(ie.x,ie.y+_[h-1].y,_[h-1].x+M):T(ie.x,ie.y,u+M)}}}function oe(P,B){let M=P.length;for(;--M>=0;){let I=M,D=M-1;D<0&&(D=P.length-1);for(let k=0,G=h+2*m;k<G;k++){let se=j*k,ne=j*(k+1);z(B+I+se,B+D+se,B+D+ne,B+I+ne)}}}function T(P,B,M){l.push(P),l.push(B),l.push(M)}function E(P,B,M){X(P),X(B),X(M);let I=r.length/3,D=x.generateTopUV(n,r,I-3,I-2,I-1);U(D[0]),U(D[1]),U(D[2])}function z(P,B,M,I){X(P),X(B),X(I),X(B),X(M),X(I);let D=r.length/3,k=x.generateSideWallUV(n,r,D-6,D-3,D-2,D-1);U(k[0]),U(k[1]),U(k[3]),U(k[1]),U(k[2]),U(k[3])}function X(P){r.push(l[3*P+0]),r.push(l[3*P+1]),r.push(l[3*P+2])}function U(P){s.push(P.x),s.push(P.y)}(function(){let P=r.length/3;if(d){let B=0,M=j*B;for(let I=0;I<q;I++){let D=N[I];E(D[2]+M,D[1]+M,D[0]+M)}B=h+2*m,M=j*B;for(let I=0;I<q;I++){let D=N[I];E(D[0]+M,D[1]+M,D[2]+M)}}else{for(let B=0;B<q;B++){let M=N[B];E(M[2],M[1],M[0])}for(let B=0;B<q;B++){let M=N[B];E(M[0]+j*h,M[1]+j*h,M[2]+j*h)}}n.addGroup(P,r.length/3-P,0)})(),(function(){let P=r.length/3,B=0;oe(V,B),B+=V.length;for(let M=0,I=L.length;M<I;M++){let D=L[M];oe(D,B),B+=D.length}n.addGroup(P,r.length/3-P,1)})()}this.setAttribute("position",new ye(r,3)),this.setAttribute("uv",new ye(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Yh[r.type]().fromJSON(r)),new i(n,e.options)}},mS={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new te(s,a),new te(o,l),new te(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*r],p=e[3*r+1],f=e[3*r+2],g=e[3*s],m=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new te(a,1-l),new te(c,1-u),new te(d,1-f),new te(g,1-v)]:[new te(o,1-l),new te(h,1-u),new te(p,1-f),new te(m,1-v)]}},nu=class i extends Wr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Pl=class i extends Wr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},iu=class i extends He{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new A,f=new te;for(let g=0;g<=r;g++){for(let m=0;m<=n;m++){let v=s+m/n*a;p.x=u*Math.cos(v),p.y=u*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<r;g++){let m=g*(n+1);for(let v=0;v<n;v++){let x=v+m,_=x,y=x+n+1,w=x+n+2,b=x+1;o.push(_,y,b),o.push(y,w,b)}}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ru=class i extends He{constructor(e=new ir([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Ii.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let x=f[m];Ii.isClockWise(x)===!0&&(f[m]=x.reverse())}let g=Ii.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let x=f[m];p=p.concat(x)}for(let m=0,v=p.length;m<v;m++){let x=p[m];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,v=g.length;m<v;m++){let x=g[m],_=x[0]+u,y=x[1]+u,w=x[2]+u;n.push(_,y,w),l+=3}}this.setIndex(n),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(s,3)),this.setAttribute("uv",new ye(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},Ll=class i extends He{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,d=new A,p=[],f=[],g=[],m=[];for(let v=0;v<=n;v++){let x=[],_=v/n,y=0;v===0&&a===0?y=.5/t:v===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let b=w/t;u.x=-e*Math.cos(r+b*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+b*s)*Math.sin(a+_*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(b+y,1-_),x.push(c++)}h.push(x)}for(let v=0;v<n;v++)for(let x=0;x<t;x++){let _=h[v][x+1],y=h[v][x],w=h[v+1][x],b=h[v+1][x+1];(v!==0||a>0)&&p.push(_,y,b),(v!==n-1||l<Math.PI)&&p.push(y,w,b)}this.setIndex(p),this.setAttribute("position",new ye(f,3)),this.setAttribute("normal",new ye(g,3)),this.setAttribute("uv",new ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},su=class i extends Wr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},au=class i extends He{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new A,u=new A,d=new A;for(let p=0;p<=n;p++)for(let f=0;f<=r;f++){let g=f/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=r;f++){let g=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,v=(r+1)*(p-1)+f,x=(r+1)*p+f;a.push(g,m,x),a.push(m,v,x)}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ou=class i extends He{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new A,d=new A,p=new A,f=new A,g=new A,m=new A,v=new A;for(let _=0;_<=n;++_){let y=_/n*s*Math.PI*2;x(y,s,a,e,p),x(y+.01,s,a,e,f),m.subVectors(f,p),v.addVectors(f,p),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let w=0;w<=r;++w){let b=w/r*Math.PI*2,S=-t*Math.cos(b),C=t*Math.sin(b);u.x=p.x+(S*v.x+C*g.x),u.y=p.y+(S*v.y+C*g.y),u.z=p.z+(S*v.z+C*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(_/n),h.push(w/r)}}for(let _=1;_<=n;_++)for(let y=1;y<=r;y++){let w=(r+1)*(_-1)+(y-1),b=(r+1)*_+(y-1),S=(r+1)*_+y,C=(r+1)*(_-1)+y;o.push(w,b,C),o.push(b,S,C)}function x(_,y,w,b,S){let C=Math.cos(_),F=Math.sin(_),O=w/y*_,L=Math.cos(O);S.x=b*(2+L)*.5*C,S.y=b*(2+L)*F*.5,S.z=b*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},lu=class i extends He{constructor(e=new wl(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new te,h=new A,u=[],d=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let v=a.normals[m],x=a.binormals[m];for(let _=0;_<=r;_++){let y=_/r*Math.PI*2,w=Math.sin(y),b=-Math.cos(y);l.x=b*v.x+w*x.x,l.y=b*v.y+w*x.y,l.z=b*v.z+w*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=r;v++)c.x=m/t,c.y=v/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=r;v++){let x=(r+1)*(m-1)+(v-1),_=(r+1)*m+(v-1),y=(r+1)*m+v,w=(r+1)*(m-1)+v;f.push(x,_,w),f.push(_,y,w)}})()})(),this.setIndex(f),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Yh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},cu=class extends He{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new A,s=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),v=o.getX(p+(g+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),o1(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),o1(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new ye(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function o1(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var l1=Object.freeze({__proto__:null,BoxGeometry:Ls,CapsuleGeometry:Jh,CircleGeometry:Kh,ConeGeometry:$h,CylinderGeometry:Wa,DodecahedronGeometry:Qh,EdgesGeometry:eu,ExtrudeGeometry:tu,IcosahedronGeometry:nu,LatheGeometry:El,OctahedronGeometry:Pl,PlaneGeometry:Hr,PolyhedronGeometry:Wr,RingGeometry:iu,ShapeGeometry:ru,SphereGeometry:Ll,TetrahedronGeometry:su,TorusGeometry:au,TorusKnotGeometry:ou,TubeGeometry:lu,WireframeGeometry:cu}),hu=class extends rn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},uu=class extends Sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Il=class extends rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},du=class extends Il{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},pu=class extends rn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ge(16777215),this.specular=new ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fu=class extends rn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ge(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mu=class extends rn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},gu=class extends rn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vu=class extends rn{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ge(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},xu=class extends cn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Es(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function iv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rv(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort((function(n,r){return i[n]-i[r]})),t}function bf(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function Tm(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var gS={convertArray:Es,isTypedArray:iv,getKeyframeOrder:rv,sortedArray:bf,flattenJSON:Tm,subclip:function(i,e,t,n,r=30){let s=i.clone();s.name=e;let a=[];for(let l=0;l<s.tracks.length;++l){let c=s.tracks[l],h=c.getValueSize(),u=[],d=[];for(let p=0;p<c.times.length;++p){let f=c.times[p]*r;if(!(f<t||f>=n)){u.push(c.times[p]);for(let g=0;g<h;++g)d.push(c.values[p*h+g])}}u.length!==0&&(c.times=Es(u,c.times.constructor),c.values=Es(d,c.values.constructor),a.push(c))}s.tracks=a;let o=1/0;for(let l=0;l<s.tracks.length;++l)o>s.tracks[l].times[0]&&(o=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*o);return s.resetDuration(),s},makeClipAdditive:function(i,e=0,t=i,n=30){n<=0&&(n=30);let r=t.tracks.length,s=e/n;for(let a=0;a<r;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find((function(v){return v.name===o.name&&v.ValueTypeName===l}));if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=p/3);let f=o.times.length-1,g;if(s<=o.times[0]){let v=h,x=u-h;g=o.values.slice(v,x)}else if(s>=o.times[f]){let v=f*u+h,x=v+u-h;g=o.values.slice(v,x)}else{let v=o.createInterpolant(),x=h,_=u-h;v.evaluate(s),g=v.resultBuffer.slice(x,_)}l==="quaternion"&&new gn().fromArray(g).normalize().conjugate().toArray(g);let m=c.times.length;for(let v=0;v<m;++v){let x=v*p+d;if(l==="quaternion")gn.multiplyQuaternionsFlat(c.values,x,g,0,c.values,x);else{let _=p-2*d;for(let y=0;y<_;++y)c.values[x+y]-=g[y]}}}return i.blendMode=bm,i}},zs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(e>=s)break e;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_u=class extends zs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ws,endingEnd:ws}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ts:s=e,o=2*t-n;break;case il:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ts:a=e,l=2*n-t;break;case il:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(r-t),g=f*f,m=g*f,v=-d*m+2*d*g-d*f,x=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,_=(-1-p)*m+(1.5+p)*g+.5*f,y=p*m-p*g;for(let w=0;w!==o;++w)s[w]=v*a[h+w]+x*a[c+w]+_*a[l+w]+y*a[u+w];return s}},Ul=class extends zs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},yu=class extends zs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _u(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case tl:t=this.InterpolantFactoryMethodDiscrete;break;case nl:t=this.InterpolantFactoryMethodLinear;break;case wh:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tl;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return wh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&iv(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===wh,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};On.prototype.TimeBufferType=Float32Array,On.prototype.ValueBufferType=Float32Array,On.prototype.DefaultInterpolation=nl;var Ji=class extends On{};Ji.prototype.ValueTypeName="bool",Ji.prototype.ValueBufferType=Array,Ji.prototype.DefaultInterpolation=tl,Ji.prototype.InterpolantFactoryMethodLinear=void 0,Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends On{};Dl.prototype.ValueTypeName="color";var Fs=class extends On{};Fs.prototype.ValueTypeName="number";var Mu=class extends zs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)gn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Fr=class extends On{InterpolantFactoryMethodLinear(e){return new Mu(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion",Fr.prototype.DefaultInterpolation=nl,Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends On{};Ki.prototype.ValueTypeName="string",Ki.prototype.ValueBufferType=Array,Ki.prototype.DefaultInterpolation=tl,Ki.prototype.InterpolantFactoryMethodLinear=void 0,Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends On{};Bs.prototype.ValueTypeName="vector";var ks=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Nn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(vS(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(On.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=rv(l);l=bf(l,1,h),c=bf(c,1,h),r||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new Fs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=r[u];d||(r[u]=d=[]),d.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,f){if(d.length!==0){let g=[],m=[];Tm(d,g,m,p),g.length!==0&&f.push(new h(u,g,m))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let f=0;f<u[p].morphTargets.length;f++)d[u[p].morphTargets[f]]=-1;for(let f in d){let g=[],m=[];for(let v=0;v!==u[p].morphTargets.length;++v){let x=u[p];g.push(x.time),m.push(x.morphTarget===f?1:0)}r.push(new Fs(".morphTargetInfluence["+f+"]",g,m))}l=d.length*a}else{let d=".bones["+t[h].name+"]";n(Bs,d+".position",u,"pos",r),n(Fr,d+".quaternion",u,"rot",r),n(Bs,d+".scale",u,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function vS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fs;case"vector":case"vector2":case"vector3":case"vector4":return Bs;case"color":return Dl;case"quaternion":return Fr;case"bool":case"boolean":return Ji;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(i.type);if(i.times===void 0){let t=[],n=[];Tm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var tr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Nl=class{constructor(e,t,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},sv=new Nl,vn=class{constructor(e){this.manager=e!==void 0?e:sv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(r,s){n.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};vn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi={},Sf=class extends Error{constructor(e,t){super(e),this.response=t}},xi=class extends vn{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=tr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(s),this.manager.itemEnd(e)}),0),s;if(Yi[e]!==void 0)return void Yi[e].push({onLoad:t,onProgress:n,onError:r});Yi[e]=[],Yi[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then((c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Yi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,g=0,m=new ReadableStream({start(v){(function x(){u.read().then((({done:_,value:y})=>{if(_)v.close();else{g+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:f,loaded:g,total:p});for(let b=0,S=h.length;b<S;b++){let C=h[b];C.onProgress&&C.onProgress(w)}v.enqueue(y),x()}}))})()}});return new Response(m)}throw new Sf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)})).then((c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h=>new DOMParser().parseFromString(h,o)));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then((p=>d.decode(p)))}}})).then((c=>{tr.add(e,c);let h=Yi[e];delete Yi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}})).catch((c=>{let h=Yi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Yi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},wf=class extends vn{constructor(e){super(e)}load(e,t,n,r){let s=this,a=new xi(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,(function(o){try{t(s.parse(JSON.parse(o)))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}}),n,r)}parse(e){let t=[];for(let n=0;n<e.length;n++){let r=ks.parse(e[n]);t.push(r)}return t}},Tf=class extends vn{constructor(e){super(e)}load(e,t,n,r){let s=this,a=[],o=new Ha,l=new xi(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(s.withCredentials);let c=0;function h(u){l.load(e[u],(function(d){let p=s.parse(d,!0);a[u]={width:p.width,height:p.height,format:p.format,mipmaps:p.mipmaps},c+=1,c===6&&(p.mipmapCount===1&&(o.minFilter=qt),o.image=a,o.format=p.format,o.needsUpdate=!0,t&&t(o))}),n,r)}if(Array.isArray(e))for(let u=0,d=e.length;u<d;++u)h(u);else l.load(e,(function(u){let d=s.parse(u,!0);if(d.isCubemap){let p=d.mipmaps.length/d.mipmapCount;for(let f=0;f<p;f++){a[f]={mipmaps:[]};for(let g=0;g<d.mipmapCount;g++)a[f].mipmaps.push(d.mipmaps[f*d.mipmapCount+g]),a[f].format=d.format,a[f].width=d.width,a[f].height=d.height}o.image=a}else o.image.width=d.width,o.image.height=d.height,o.mipmaps=d.mipmaps;d.mipmapCount===1&&(o.minFilter=qt),o.format=d.format,o.needsUpdate=!0,t&&t(o)}),n,r);return o}},Vs=class extends vn{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=tr.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=cl("img");function l(){h(),tr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}},Ef=class extends vn{constructor(e){super(e)}load(e,t,n,r){let s=new Is;s.colorSpace=Cn;let a=new Vs(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],(function(h){s.images[c]=h,o++,o===6&&(s.needsUpdate=!0,t&&t(s))}),void 0,r)}for(let c=0;c<e.length;++c)l(c);return s}},Af=class extends vn{constructor(e){super(e)}load(e,t,n,r){let s=this,a=new Li,o=new xi(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,(function(l){let c;try{c=s.parse(l)}catch(h){if(r===void 0)return void console.error(h);r(h)}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:Ui,a.wrapT=c.wrapT!==void 0?c.wrapT:Ui,a.magFilter=c.magFilter!==void 0?c.magFilter:qt,a.minFilter=c.minFilter!==void 0?c.minFilter:qt,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=$i),c.mipmapCount===1&&(a.minFilter=qt),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)}),n,r),a}},Rf=class extends vn{constructor(e){super(e)}load(e,t,n,r){let s=new kt,a=new Vs(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),n,r),s}},Ni=class extends ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},bu=class extends Ni{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vp=new Ae,c1=new A,h1=new A,Ol=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;c1.setFromMatrixPosition(e.matrixWorld),t.position.copy(c1),h1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(h1),t.updateMatrixWorld(),vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vp),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cf=class extends Ol{constructor(){super(new Dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*Da*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;n===t.fov&&r===t.aspect&&s===t.far||(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Su=class extends Ni{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Cf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},u1=new Ae,Wo=new A,xp=new A,Pf=class extends Ol{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Wo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Wo),xp.copy(n.position),xp.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(xp),n.updateMatrixWorld(),r.makeTranslation(-Wo.x,-Wo.y,-Wo.z),u1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(u1)}},wu=class extends Ni{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Pf}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Lf=class extends Ol{constructor(){super(new Ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tu=class extends Ni{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new Lf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Eu=class extends Ni{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Au=class extends Ni{constructor(e,t,n=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Ru=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new A)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,r=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*r),t.addScaledVector(a[2],.488603*s),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],n*r*1.092548),t.addScaledVector(a[5],r*s*1.092548),t.addScaledVector(a[6],.315392*(3*s*s-1)),t.addScaledVector(a[7],n*s*1.092548),t.addScaledVector(a[8],.546274*(n*n-r*r)),t}getIrradianceAt(e,t){let n=e.x,r=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],1.023328*r),t.addScaledVector(a[2],1.023328*s),t.addScaledVector(a[3],1.023328*n),t.addScaledVector(a[4],.858086*n*r),t.addScaledVector(a[5],.858086*r*s),t.addScaledVector(a[6],.743125*s*s-.247708),t.addScaledVector(a[7],.858086*n*s),t.addScaledVector(a[8],.429043*(n*n-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let r=0;r<9;r++)n[r].fromArray(e,t+3*r);return this}toArray(e=[],t=0){let n=this.coefficients;for(let r=0;r<9;r++)n[r].toArray(e,t+3*r);return e}static getBasisAt(e,t){let n=e.x,r=e.y,s=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*r,t[5]=1.092548*r*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-r*r)}},Cu=class extends Ni{constructor(e=new Ru,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Pu=class i extends vn{constructor(e){super(e),this.textures={}}load(e,t,n,r){let s=this,a=new xi(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,(function(o){try{t(s.parse(JSON.parse(o)))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}}),n,r)}parse(e){let t=this.textures;function n(s){return t[s]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",s),t[s]}let r=i.createMaterialFromType(e.type);if(e.uuid!==void 0&&(r.uuid=e.uuid),e.name!==void 0&&(r.name=e.name),e.color!==void 0&&r.color!==void 0&&r.color.setHex(e.color),e.roughness!==void 0&&(r.roughness=e.roughness),e.metalness!==void 0&&(r.metalness=e.metalness),e.sheen!==void 0&&(r.sheen=e.sheen),e.sheenColor!==void 0&&(r.sheenColor=new ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(r.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&r.emissive!==void 0&&r.emissive.setHex(e.emissive),e.specular!==void 0&&r.specular!==void 0&&r.specular.setHex(e.specular),e.specularIntensity!==void 0&&(r.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&r.specularColor!==void 0&&r.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(r.shininess=e.shininess),e.clearcoat!==void 0&&(r.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(r.dispersion=e.dispersion),e.iridescence!==void 0&&(r.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(r.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(r.transmission=e.transmission),e.thickness!==void 0&&(r.thickness=e.thickness),e.attenuationDistance!==void 0&&(r.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&r.attenuationColor!==void 0&&r.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(r.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(r.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(r.fog=e.fog),e.flatShading!==void 0&&(r.flatShading=e.flatShading),e.blending!==void 0&&(r.blending=e.blending),e.combine!==void 0&&(r.combine=e.combine),e.side!==void 0&&(r.side=e.side),e.shadowSide!==void 0&&(r.shadowSide=e.shadowSide),e.opacity!==void 0&&(r.opacity=e.opacity),e.transparent!==void 0&&(r.transparent=e.transparent),e.alphaTest!==void 0&&(r.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(r.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(r.depthFunc=e.depthFunc),e.depthTest!==void 0&&(r.depthTest=e.depthTest),e.depthWrite!==void 0&&(r.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(r.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(r.blendSrc=e.blendSrc),e.blendDst!==void 0&&(r.blendDst=e.blendDst),e.blendEquation!==void 0&&(r.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(r.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(r.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(r.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&r.blendColor!==void 0&&r.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(r.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(r.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(r.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(r.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(r.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(r.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(r.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(r.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(r.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(r.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(r.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(r.rotation=e.rotation),e.linewidth!==void 0&&(r.linewidth=e.linewidth),e.dashSize!==void 0&&(r.dashSize=e.dashSize),e.gapSize!==void 0&&(r.gapSize=e.gapSize),e.scale!==void 0&&(r.scale=e.scale),e.polygonOffset!==void 0&&(r.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(r.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(r.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(r.dithering=e.dithering),e.alphaToCoverage!==void 0&&(r.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(r.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(r.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(r.visible=e.visible),e.toneMapped!==void 0&&(r.toneMapped=e.toneMapped),e.userData!==void 0&&(r.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?r.vertexColors=e.vertexColors>0:r.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let s in e.uniforms){let a=e.uniforms[s];switch(r.uniforms[s]={},a.type){case"t":r.uniforms[s].value=n(a.value);break;case"c":r.uniforms[s].value=new ge().setHex(a.value);break;case"v2":r.uniforms[s].value=new te().fromArray(a.value);break;case"v3":r.uniforms[s].value=new A().fromArray(a.value);break;case"v4":r.uniforms[s].value=new pt().fromArray(a.value);break;case"m3":r.uniforms[s].value=new ze().fromArray(a.value);break;case"m4":r.uniforms[s].value=new Ae().fromArray(a.value);break;default:r.uniforms[s].value=a.value}}if(e.defines!==void 0&&(r.defines=e.defines),e.vertexShader!==void 0&&(r.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(r.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(r.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)r.extensions[s]=e.extensions[s];if(e.lights!==void 0&&(r.lights=e.lights),e.clipping!==void 0&&(r.clipping=e.clipping),e.size!==void 0&&(r.size=e.size),e.sizeAttenuation!==void 0&&(r.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(r.map=n(e.map)),e.matcap!==void 0&&(r.matcap=n(e.matcap)),e.alphaMap!==void 0&&(r.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(r.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(r.bumpScale=e.bumpScale),e.normalMap!==void 0&&(r.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(r.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),r.normalScale=new te().fromArray(s)}return e.displacementMap!==void 0&&(r.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(r.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(r.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(r.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(r.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(r.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(r.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(r.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(r.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(r.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(r.envMap=n(e.envMap)),e.envMapRotation!==void 0&&r.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(r.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(r.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(r.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(r.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(r.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(r.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(r.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(r.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(r.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(r.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(r.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(r.clearcoatNormalScale=new te().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(r.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(r.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(r.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(r.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(r.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(r.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(r.sheenRoughnessMap=n(e.sheenRoughnessMap)),r}setTextures(e){return this.textures=e,this}static createMaterialFromType(e){return new{ShadowMaterial:hu,SpriteMaterial:xl,RawShaderMaterial:uu,ShaderMaterial:Sn,PointsMaterial:yl,MeshPhysicalMaterial:du,MeshStandardMaterial:Il,MeshPhongMaterial:pu,MeshToonMaterial:fu,MeshNormalMaterial:mu,MeshLambertMaterial:gu,MeshDepthMaterial:ml,MeshDistanceMaterial:gl,MeshBasicMaterial:ei,MeshMatcapMaterial:vu,LineDashedMaterial:xu,LineBasicMaterial:cn,Material:rn}[e]}},zl=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Lu=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Iu=class extends vn{constructor(e){super(e)}load(e,t,n,r){let s=this,a=new xi(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,(function(o){try{t(s.parse(JSON.parse(o)))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}}),n,r)}parse(e){let t={},n={};function r(u,d){if(t[d]!==void 0)return t[d];let p=u.interleavedBuffers[d],f=(function(v,x){if(n[x]!==void 0)return n[x];let _=v.arrayBuffers,y=_[x],w=new Uint32Array(y).buffer;return n[x]=w,w})(u,p.buffer),g=Ca(p.type,f),m=new Va(g,p.stride);return m.uuid=p.uuid,t[d]=m,m}let s=e.isInstancedBufferGeometry?new Lu:new He,a=e.data.index;if(a!==void 0){let u=Ca(a.type,a.array);s.setIndex(new tt(u,1))}let o=e.data.attributes;for(let u in o){let d=o[u],p;if(d.isInterleavedBufferAttribute){let f=r(e.data,d.data);p=new Us(f,d.itemSize,d.offset,d.normalized)}else{let f=Ca(d.type,d.array);p=new(d.isInstancedBufferAttribute?Gr:tt)(f,d.itemSize,d.normalized)}d.name!==void 0&&(p.name=d.name),d.usage!==void 0&&p.setUsage(d.usage),s.setAttribute(u,p)}let l=e.data.morphAttributes;if(l)for(let u in l){let d=l[u],p=[];for(let f=0,g=d.length;f<g;f++){let m=d[f],v;if(m.isInterleavedBufferAttribute){let x=r(e.data,m.data);v=new Us(x,m.itemSize,m.offset,m.normalized)}else{let x=Ca(m.type,m.array);v=new tt(x,m.itemSize,m.normalized)}m.name!==void 0&&(v.name=m.name),p.push(v)}s.morphAttributes[u]=p}e.data.morphTargetsRelative&&(s.morphTargetsRelative=!0);let c=e.data.groups||e.data.drawcalls||e.data.offsets;if(c!==void 0)for(let u=0,d=c.length;u!==d;++u){let p=c[u];s.addGroup(p.start,p.count,p.materialIndex)}let h=e.data.boundingSphere;if(h!==void 0){let u=new A;h.center!==void 0&&u.fromArray(h.center),s.boundingSphere=new nn(u,h.radius)}return e.name&&(s.name=e.name),e.userData&&(s.userData=e.userData),s}},If=class extends vn{constructor(e){super(e)}load(e,t,n,r){let s=this,a=this.path===""?zl.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new xi(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,(function(l){let c=null;try{c=JSON.parse(l)}catch(u){return r!==void 0&&r(u),void console.error("THREE:ObjectLoader: Can't parse "+e+".",u.message)}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry")return r!==void 0&&r(new Error("THREE.ObjectLoader: Can't load "+e)),void console.error("THREE.ObjectLoader: Can't load "+e);s.parse(c,t)}),n,r)}async loadAsync(e,t){let n=this.path===""?zl.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||n;let r=new xi(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let s=await r.loadAsync(e,t),a=JSON.parse(s),o=a.metadata;if(o===void 0||o.type===void 0||o.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await this.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,r),a=this.parseImages(e.images,(function(){t!==void 0&&t(c)})),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,s,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),t!==void 0){let u=!1;for(let d in a)if(a[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,n),s=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,s),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,r,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),l}parseShapes(e){let t={};if(e!==void 0)for(let n=0,r=e.length;n<r;n++){let s=new ir().fromJSON(e[n]);t[s.uuid]=s}return t}parseSkeletons(e,t){let n={},r={};if(t.traverse((function(s){s.isBone&&(r[s.uuid]=s)})),e!==void 0)for(let s=0,a=e.length;s<a;s++){let o=new zh().fromJSON(e[s],r);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let r=new Iu;for(let s=0,a=e.length;s<a;s++){let o,l=e[s];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=r.parse(l);break;default:l.type in l1?o=l1[l.type].fromJSON(l,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},r={};if(e!==void 0){let s=new Pu;s.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=s.parse(l)),r[l.uuid]=n[l.uuid]}}return r}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let r=e[n],s=ks.parse(r);t[s.uuid]=s}return t}parseImages(e,t){let n=this,r={},s;function a(o){if(typeof o=="string"){let l=o;return(function(c){return n.manager.itemStart(c),s.load(c,(function(){n.manager.itemEnd(c)}),void 0,(function(){n.manager.itemError(c),n.manager.itemEnd(c)}))})(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l)}return o.data?{data:Ca(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){let o=new Nl(t);s=new Vs(o),s.setCrossOrigin(this.crossOrigin);for(let l=0,c=e.length;l<c;l++){let h=e[l],u=h.url;if(Array.isArray(u)){let d=[];for(let p=0,f=u.length;p<f;p++){let g=a(u[p]);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new Li(g.data,g.width,g.height)))}r[h.uuid]=new Qi(d)}else{let d=a(h.url);r[h.uuid]=new Qi(d)}}}return r}async parseImagesAsync(e){let t=this,n={},r;async function s(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await r.loadAsync(l)}return a.data?{data:Ca(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){r=new Vs(this.manager),r.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u],f=await s(p);f!==null&&(f instanceof HTMLImageElement?h.push(f):h.push(new Li(f.data,f.width,f.height)))}n[l.uuid]=new Qi(h)}else{let h=await s(l.url);n[l.uuid]=new Qi(h)}}}return n}parseTextures(e,t){function n(s,a){return typeof s=="number"?s:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",s),a[s])}let r={};if(e!==void 0)for(let s=0,a=e.length;s<a;s++){let o=e[s];o.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new Is,c.length===6&&(h.needsUpdate=!0)):(h=c&&c.data?new Li:new kt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,xS)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],d1),h.wrapT=n(o.wrap[1],d1)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,p1)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,p1)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.userData!==void 0&&(h.userData=o.userData),r[o.uuid]=h}return r}parseObject(e,t,n,r,s){let a,o,l;function c(d){return t[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",d),t[d]}function h(d){if(d!==void 0){if(Array.isArray(d)){let p=[];for(let f=0,g=d.length;f<g;f++){let m=d[f];n[m]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",m),p.push(n[m])}return p}return n[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",d),n[d]}}function u(d){return r[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",d),r[d]}switch(e.type){case"Scene":a=new ka,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new ge(e.background):a.background=u(e.background)),e.environment!==void 0&&(a.environment=u(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new Uh(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new Ih(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new Dt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"OrthographicCamera":a=new Ba(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"AmbientLight":a=new Eu(e.color,e.intensity);break;case"DirectionalLight":a=new Tu(e.color,e.intensity);break;case"PointLight":a=new wu(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new Au(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new Su(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay);break;case"HemisphereLight":a=new bu(e.color,e.groundColor,e.intensity);break;case"LightProbe":a=new Cu().fromJSON(e);break;case"SkinnedMesh":o=c(e.geometry),l=h(e.material),a=new Oh(o,l),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":o=c(e.geometry),l=h(e.material),a=new vt(o,l);break;case"InstancedMesh":o=c(e.geometry),l=h(e.material);let d=e.count,p=e.instanceMatrix,f=e.instanceColor;a=new Fh(o,l,d),a.instanceMatrix=new Gr(new Float32Array(p.array),16),f!==void 0&&(a.instanceColor=new Gr(new Float32Array(f.array),f.itemSize));break;case"BatchedMesh":o=c(e.geometry),l=h(e.material),a=new Bh(e.maxGeometryCount,e.maxVertexCount,e.maxIndexCount,l),a.geometry=o,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._visibility=e.visibility,a._active=e.active,a._bounds=e.bounds.map((g=>{let m=new ln;m.min.fromArray(g.boxMin),m.max.fromArray(g.boxMax);let v=new nn;return v.radius=g.sphereRadius,v.center.fromArray(g.sphereCenter),{boxInitialized:g.boxInitialized,box:m,sphereInitialized:g.sphereInitialized,sphere:v}})),a._maxGeometryCount=e.maxGeometryCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._geometryCount=e.geometryCount,a._matricesTexture=u(e.matricesTexture.uuid);break;case"LOD":a=new Nh;break;case"Line":a=new Di(c(e.geometry),h(e.material));break;case"LineLoop":a=new Hh(c(e.geometry),h(e.material));break;case"LineSegments":a=new ti(c(e.geometry),h(e.material));break;case"PointCloud":case"Points":a=new Gh(c(e.geometry),h(e.material));break;case"Sprite":a=new Dh(h(e.material));break;case"Group":a=new Pi;break;case"Bone":a=new _l;break;default:a=new ot}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.up!==void 0&&a.up.fromArray(e.up),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let d=e.children;for(let p=0;p<d.length;p++)a.add(this.parseObject(d[p],t,n,r,s))}if(e.animations!==void 0){let d=e.animations;for(let p=0;p<d.length;p++){let f=d[p];a.animations.push(s[f])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate);let d=e.levels;for(let p=0;p<d.length;p++){let f=d[p],g=a.getObjectByProperty("uuid",f.object);g!==void 0&&a.addLevel(g,f.distance,f.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse((function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let r=t[n.skeleton];r===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(r,n.bindMatrix)}}))}},xS={UVMapping:zu,CubeReflectionMapping:sr,CubeRefractionMapping:Br,EquirectangularReflectionMapping:Ko,EquirectangularRefractionMapping:$o,CubeUVReflectionMapping:Xa},d1={RepeatWrapping:Qo,ClampToEdgeWrapping:Ui,MirroredRepeatWrapping:el},p1={NearestFilter:Bt,NearestMipmapNearestFilter:pm,NearestMipmapLinearFilter:Ra,LinearFilter:qt,LinearMipmapNearestFilter:jo,LinearMipmapLinearFilter:$i},Uf=class extends vn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=tr.get(e);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then((c=>{t&&t(c),s.manager.itemEnd(e)})).catch((c=>{r&&r(c)})):(setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then((function(c){return c.blob()})).then((function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))})).then((function(c){return tr.add(e,c),t&&t(c),s.manager.itemEnd(e),c})).catch((function(c){r&&r(c),tr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)}));tr.add(e,l),s.manager.itemStart(e)}},dh,Fl=class{static getContext(){return dh===void 0&&(dh=new(window.AudioContext||window.webkitAudioContext)),dh}static setContext(e){dh=e}},Df=class extends vn{constructor(e){super(e)}load(e,t,n,r){let s=this,a=new xi(this.manager);function o(l){r?r(l):console.error(l),s.manager.itemError(e)}a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,(function(l){try{let c=l.slice(0);Fl.getContext().decodeAudioData(c,(function(h){t(h)})).catch(o)}catch(c){o(c)}}),n,r)}},f1=new Ae,m1=new Ae,gs=new Ae,Nf=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Dt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Dt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,gs.copy(e.projectionMatrix);let n=t.eyeSep/2,r=n*t.near/t.focus,s=t.near*Math.tan(Rs*t.fov*.5)/t.zoom,a,o;m1.elements[12]=-n,f1.elements[12]=n,a=-s*t.aspect+r,o=s*t.aspect+r,gs.elements[0]=2*t.near/(o-a),gs.elements[8]=(o+a)/(o-a),this.cameraL.projectionMatrix.copy(gs),a=-s*t.aspect-r,o=s*t.aspect-r,gs.elements[0]=2*t.near/(o-a),gs.elements[8]=(o+a)/(o-a),this.cameraR.projectionMatrix.copy(gs)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(m1),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(f1)}},Uu=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=g1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=g1();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function g1(){return(typeof performance>"u"?Date:performance).now()}var vs=new A,v1=new gn,_S=new A,xs=new A,Of=class extends ot{constructor(){super(),this.type="AudioListener",this.context=Fl.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Uu}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(vs,v1,_S),xs.set(0,0,-1).applyQuaternion(v1),t.positionX){let r=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(vs.x,r),t.positionY.linearRampToValueAtTime(vs.y,r),t.positionZ.linearRampToValueAtTime(vs.z,r),t.forwardX.linearRampToValueAtTime(xs.x,r),t.forwardY.linearRampToValueAtTime(xs.y,r),t.forwardZ.linearRampToValueAtTime(xs.z,r),t.upX.linearRampToValueAtTime(n.x,r),t.upY.linearRampToValueAtTime(n.y,r),t.upZ.linearRampToValueAtTime(n.z,r)}else t.setPosition(vs.x,vs.y,vs.z),t.setOrientation(xs.x,xs.y,xs.z,n.x,n.y,n.z)}},Du=class extends ot{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0)return void console.warn("THREE.Audio: Audio is already playing.");if(this.hasPlaybackControl===!1)return void console.warn("THREE.Audio: this Audio has no playback control.");this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl!==!1)return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this;console.warn("THREE.Audio: this Audio has no playback control.")}stop(){if(this.hasPlaybackControl!==!1)return this._progress=0,this.source!==null&&(this.source.stop(),this.source.onended=null),this.isPlaying=!1,this;console.warn("THREE.Audio: this Audio has no playback control.")}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl!==!1)return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this;console.warn("THREE.Audio: this Audio has no playback control.")}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl!==!1)return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this;console.warn("THREE.Audio: this Audio has no playback control.")}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}},_s=new A,x1=new gn,yS=new A,ys=new A,zf=class extends Du{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(_s,x1,yS),ys.set(0,0,1).applyQuaternion(x1);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(_s.x,n),t.positionY.linearRampToValueAtTime(_s.y,n),t.positionZ.linearRampToValueAtTime(_s.z,n),t.orientationX.linearRampToValueAtTime(ys.x,n),t.orientationY.linearRampToValueAtTime(ys.y,n),t.orientationZ.linearRampToValueAtTime(ys.z,n)}else t.setPosition(_s.x,_s.y,_s.z),t.setOrientation(ys.x,ys.y,ys.z)}},Ff=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Nu=class{constructor(e,t,n){let r,s,a;switch(this.binding=e,this.valueSize=n,t){case"quaternion":r=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:r=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==r;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,a=r;s!==a;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,r){gn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let a=this._workIndex*s;gn.multiplyQuaternionsFlat(e,a,e,t,e,n),gn.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,s){let a=1-r;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*r}}},Em="\\[\\]\\.:\\/",MS=new RegExp("["+Em+"]","g"),_p="[^"+Em+"]",bS="[^"+Em.replace("\\.","")+"]",SS=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",_p)+/(WCOD+)?/.source.replace("WCOD",bS)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_p)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_p)+"$"),wS=["material","materials","bones","map"],ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(MS,"")}static parseTrackName(e){let t=SS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);wS.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=class{constructor(i,e,t){let n=t||ut.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray],ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bf=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Nn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,r=arguments.length;n!==r;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,r=this._parsedPaths,s=this._bindings,a=s.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],p=d.uuid,f=t[p];if(f===void 0){f=l++,t[p]=f,e.push(d);for(let g=0,m=a;g!==m;++g)s[g].push(new ut(d,n[g],r[g]))}else if(f<c){o=e[f];let g=--c,m=e[g];t[m.uuid]=f,e[f]=m,t[p]=g,e[g]=d;for(let v=0,x=a;v!==x;++v){let _=s[v],y=_[g],w=_[f];_[f]=y,w===void 0&&(w=new ut(d,n[v],r[v])),_[g]=w}}else e[f]!==o&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,r=n.length,s=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=s){let u=s++,d=e[u];t[d.uuid]=h,e[h]=d,t[c]=u,e[u]=l;for(let p=0,f=r;p!==f;++p){let g=n[p],m=g[u],v=g[h];g[h]=m,g[u]=v}}}this.nCachedObjects_=s}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,r=n.length,s=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o].uuid,h=t[c];if(h!==void 0)if(delete t[c],h<s){let u=--s,d=e[u],p=--a,f=e[p];t[d.uuid]=h,e[h]=d,t[f.uuid]=u,e[u]=f,e.pop();for(let g=0,m=r;g!==m;++g){let v=n[g],x=v[u],_=v[p];v[h]=x,v[u]=_,v.pop()}}else{let u=--a,d=e[u];u>0&&(t[d.uuid]=h),e[h]=d,e.pop();for(let p=0,f=r;p!==f;++p){let g=n[p];g[h]=g[u],g.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){let n=this._bindingsIndicesByPath,r=n[e],s=this._bindings;if(r!==void 0)return s[r];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);r=s.length,n[e]=r,a.push(e),o.push(t),s.push(u);for(let d=h,p=l.length;d!==p;++d){let f=l[d];u[d]=new ut(f,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let r=this._paths,s=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o];t[e[o]]=n,a[n]=l,a.pop(),s[n]=s[o],s.pop(),r[n]=r[o],r.pop()}}},Ou=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:ws,endingEnd:ws};for(let c=0;c!==a;++c){let h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let r=this._clip.duration,s=e._clip.duration,a=s/r,o=r/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled)return void this._updateWeight(e);let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;if(this.blendMode===bm)for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);else for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(r,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;n!==null&&(t*=n.evaluate(e)[0],e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,a=n===2202;if(e===0)return s===-1?r:a&&(1&s)==1?t-r:r;if(n===2200){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else{if(!(r<0)){this.time=r;break e}r=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let o=Math.floor(r/t);r-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=r;if(a&&(1&s)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Ts,r.endingEnd=Ts):(r.endingStart=e?this.zeroSlopeAtStart?Ts:ws:il,r.endingEnd=t?this.zeroSlopeAtEnd?Ts:ws:il)}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},TS=new Float32Array(1),kf=class extends vi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let d=r[u],p=d.name,f=h[p];if(f!==void 0)++f.referenceCount,a[u]=f;else{if(f=a[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,l,p));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;f=new Nu(ut.create(n,p,g),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,l,p),a[u]=f}o[u].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++==0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount==0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null,delete o.actionByRoot[(e._localRoot||this._root).uuid],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount==0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ul(new Float32Array(2),new Float32Array(2),1,TS),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,a=typeof e=="string"?ks.findByName(r,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(n=a!==null?a.blendMode:k1),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Ou(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?ks.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[r]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let s in n){let a=n[s].actionByRoot[t];a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let s in r){let a=r[s];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Vf=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}},ES=0,Hf=class extends vi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:ES++}),this.name="",this.usage=ol,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,r=t.length;n<r;n++){let s=Array.isArray(t[n])?t[n]:[t[n]];for(let a=0;a<s.length;a++)this.uniforms.push(s[a].clone())}return this}clone(){return new this.constructor().copy(this)}},Gf=class extends Va{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Wf=class{constructor(e,t,n,r,s){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=r,this.count=s,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},_1=new Ae,Xf=class{constructor(e,t,n=0,r=1/0){this.ray=new Vr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_1),this}intersectObject(e,t=!0,n=[]){return jf(e,this,n,t),n.sort(y1),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)jf(e[r],this,n,t);return n.sort(y1),n}};function y1(i,e){return i.distance-e.distance}function jf(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let r=i.children;for(let s=0,a=r.length;s<a;s++)jf(r[s],e,t,!0)}}var qf=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Yf=class{constructor(e=1,t=0,n=0){return this.radius=e,this.theta=t,this.y=n,this}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},M1=new te,Zf=class{constructor(e=new te(1/0,1/0),t=new te(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=M1.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,M1).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},b1=new A,ph=new A,Jf=class{constructor(e=new A,t=new A){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){b1.subVectors(e,this.start),ph.subVectors(this.end,this.start);let n=ph.dot(ph),r=ph.dot(b1)/n;return t&&(r=Ct(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},S1=new A,Kf=class extends ot{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new He,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;r.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new ye(r,3));let s=new cn({fog:!1,toneMapped:!1});this.cone=new ti(n,s),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),S1.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(S1),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Or=new A,fh=new Ae,yp=new Ae,$f=class extends ti{constructor(e){let t=av(e),n=new He,r=[],s=[],a=new ge(0,0,1),o=new ge(0,1,0);for(let l=0;l<t.length;l++){let c=t[l];c.parent&&c.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),s.push(a.r,a.g,a.b),s.push(o.r,o.g,o.b))}n.setAttribute("position",new ye(r,3)),n.setAttribute("color",new ye(s,3)),super(n,new cn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0})),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){let t=this.bones,n=this.geometry,r=n.getAttribute("position");yp.copy(this.root.matrixWorld).invert();for(let s=0,a=0;s<t.length;s++){let o=t[s];o.parent&&o.parent.isBone&&(fh.multiplyMatrices(yp,o.matrixWorld),Or.setFromMatrixPosition(fh),r.setXYZ(a,Or.x,Or.y,Or.z),fh.multiplyMatrices(yp,o.parent.matrixWorld),Or.setFromMatrixPosition(fh),r.setXYZ(a+1,Or.x,Or.y,Or.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}};function av(i){let e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push.apply(e,av(i.children[t]));return e}var Qf=class extends vt{constructor(e,t,n){super(new Ll(t,4,2),new ei({wireframe:!0,fog:!1,toneMapped:!1})),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},AS=new A,w1=new ge,T1=new ge,em=class extends ot{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let r=new Pl(t);r.rotateY(.5*Math.PI),this.material=new ei({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let s=r.getAttribute("position"),a=new Float32Array(3*s.count);r.setAttribute("color",new tt(a,3)),this.add(new vt(r,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");w1.copy(this.light.color),T1.copy(this.light.groundColor);for(let n=0,r=t.count;n<r;n++){let s=n<r/2?w1:T1;t.setXYZ(n,s.r,s.g,s.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(AS.setFromMatrixPosition(this.light.matrixWorld).negate())}},tm=class extends ti{constructor(e=10,t=10,n=4473924,r=8947848){n=new ge(n),r=new ge(r);let s=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,d=0,p=-o;u<=t;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let f=u===s?n:r;f.toArray(c,d),d+=3,f.toArray(c,d),d+=3,f.toArray(c,d),d+=3,f.toArray(c,d),d+=3}let h=new He;h.setAttribute("position",new ye(l,3)),h.setAttribute("color",new ye(c,3)),super(h,new cn({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},nm=class extends ti{constructor(e=10,t=16,n=8,r=64,s=4473924,a=8947848){s=new ge(s),a=new ge(a);let o=[],l=[];if(t>1)for(let h=0;h<t;h++){let u=h/t*(2*Math.PI),d=Math.sin(u)*e,p=Math.cos(u)*e;o.push(0,0,0),o.push(d,0,p);let f=1&h?s:a;l.push(f.r,f.g,f.b),l.push(f.r,f.g,f.b)}for(let h=0;h<n;h++){let u=1&h?s:a,d=e-e/n*h;for(let p=0;p<r;p++){let f=p/r*(2*Math.PI),g=Math.sin(f)*d,m=Math.cos(f)*d;o.push(g,0,m),l.push(u.r,u.g,u.b),f=(p+1)/r*(2*Math.PI),g=Math.sin(f)*d,m=Math.cos(f)*d,o.push(g,0,m),l.push(u.r,u.g,u.b)}}let c=new He;c.setAttribute("position",new ye(o,3)),c.setAttribute("color",new ye(l,3)),super(c,new cn({vertexColors:!0,toneMapped:!1})),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},E1=new A,mh=new A,A1=new A,im=class extends ot{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let r=new He;r.setAttribute("position",new ye([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let s=new cn({fog:!1,toneMapped:!1});this.lightPlane=new Di(r,s),this.add(this.lightPlane),r=new He,r.setAttribute("position",new ye([0,0,0,0,0,1],3)),this.targetLine=new Di(r,s),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),E1.setFromMatrixPosition(this.light.matrixWorld),mh.setFromMatrixPosition(this.light.target.matrixWorld),A1.subVectors(mh,E1),this.lightPlane.lookAt(mh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(mh),this.targetLine.scale.z=A1.length()}},gh=new A,Rt=new Fa,rm=class extends ti{constructor(e){let t=new He,n=new cn({color:16777215,vertexColors:!0,toneMapped:!1}),r=[],s=[],a={};function o(f,g){l(f),l(g)}function l(f){r.push(0,0,0),s.push(0,0,0),a[f]===void 0&&(a[f]=[]),a[f].push(r.length/3-1)}o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4"),t.setAttribute("position",new ye(r,3)),t.setAttribute("color",new ye(s,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new ge(16755200),h=new ge(16711680),u=new ge(43775),d=new ge(16777215),p=new ge(3355443);this.setColors(c,h,u,d,p)}setColors(e,t,n,r,s){let a=this.geometry.getAttribute("color");a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,r.r,r.g,r.b),a.setXYZ(39,r.r,r.g,r.b),a.setXYZ(40,s.r,s.g,s.b),a.setXYZ(41,s.r,s.g,s.b),a.setXYZ(42,s.r,s.g,s.b),a.setXYZ(43,s.r,s.g,s.b),a.setXYZ(44,s.r,s.g,s.b),a.setXYZ(45,s.r,s.g,s.b),a.setXYZ(46,s.r,s.g,s.b),a.setXYZ(47,s.r,s.g,s.b),a.setXYZ(48,s.r,s.g,s.b),a.setXYZ(49,s.r,s.g,s.b),a.needsUpdate=!0}update(){let e=this.geometry,t=this.pointMap;Rt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),Ut("c",t,e,Rt,0,0,-1),Ut("t",t,e,Rt,0,0,1),Ut("n1",t,e,Rt,-1,-1,-1),Ut("n2",t,e,Rt,1,-1,-1),Ut("n3",t,e,Rt,-1,1,-1),Ut("n4",t,e,Rt,1,1,-1),Ut("f1",t,e,Rt,-1,-1,1),Ut("f2",t,e,Rt,1,-1,1),Ut("f3",t,e,Rt,-1,1,1),Ut("f4",t,e,Rt,1,1,1),Ut("u1",t,e,Rt,.7,1.1,-1),Ut("u2",t,e,Rt,-.7,1.1,-1),Ut("u3",t,e,Rt,0,2,-1),Ut("cf1",t,e,Rt,-1,0,1),Ut("cf2",t,e,Rt,1,0,1),Ut("cf3",t,e,Rt,0,-1,1),Ut("cf4",t,e,Rt,0,1,1),Ut("cn1",t,e,Rt,-1,0,-1),Ut("cn2",t,e,Rt,1,0,-1),Ut("cn3",t,e,Rt,0,-1,-1),Ut("cn4",t,e,Rt,0,1,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Ut(i,e,t,n,r,s,a){gh.set(r,s,a).unproject(n);let o=e[i];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],gh.x,gh.y,gh.z)}}var vh=new ln,sm=class extends ti{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new He;s.setIndex(new tt(n,1)),s.setAttribute("position",new tt(r,3)),super(s,new cn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&vh.setFromObject(this.object),vh.isEmpty())return;let t=vh.min,n=vh.max,r=this.geometry.attributes.position,s=r.array;s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=t.x,s[4]=n.y,s[5]=n.z,s[6]=t.x,s[7]=t.y,s[8]=n.z,s[9]=n.x,s[10]=t.y,s[11]=n.z,s[12]=n.x,s[13]=n.y,s[14]=t.z,s[15]=t.x,s[16]=n.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=n.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},am=class extends ti{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new He;r.setIndex(new tt(n,1)),r.setAttribute("position",new ye([1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],3)),super(r,new cn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},om=class extends Di{constructor(e,t=1,n=16776960){let r=n,s=new He;s.setAttribute("position",new ye([1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],3)),s.computeBoundingSphere(),super(s,new cn({color:r,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=new He;a.setAttribute("position",new ye([1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],3)),a.computeBoundingSphere(),this.add(new vt(a,new ei({color:r,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},R1=new A,xh,Mp,lm=class extends ot{constructor(e=new A(0,0,1),t=new A(0,0,0),n=1,r=16776960,s=.2*n,a=.2*s){super(),this.type="ArrowHelper",xh===void 0&&(xh=new He,xh.setAttribute("position",new ye([0,0,0,0,1,0],3)),Mp=new Wa(0,.5,1,5,1),Mp.translate(0,-.5,0)),this.position.copy(t),this.line=new Di(xh,new cn({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new vt(Mp,new ei({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,s,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{R1.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(R1,t)}}setLength(e,t=.2*e,n=.2*t){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},cm=class extends ti{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=new He;n.setAttribute("position",new ye(t,3)),n.setAttribute("color",new ye([1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],3)),super(n,new cn({vertexColors:!0,toneMapped:!1})),this.type="AxesHelper"}setColors(e,t,n){let r=new ge,s=this.geometry.attributes.color.array;return r.set(e),r.toArray(s,0),r.toArray(s,3),r.set(t),r.toArray(s,6),r.toArray(s,9),r.set(n),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},hm=class{constructor(){this.type="ShapePath",this.color=new ge,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Ns,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,s,a){return this.currentPath.bezierCurveTo(e,t,n,r,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(m,v){let x=v.length,_=!1;for(let y=x-1,w=0;w<x;y=w++){let b=v[y],S=v[w],C=S.x-b.x,F=S.y-b.y;if(Math.abs(F)>Number.EPSILON){if(F<0&&(b=v[w],C=-C,S=v[y],F=-F),m.y<b.y||m.y>S.y)continue;if(m.y===b.y){if(m.x===b.x)return!0}else{let O=F*(m.x-b.x)-C*(m.y-b.y);if(O===0)return!0;if(O<0)continue;_=!_}}else{if(m.y!==b.y)continue;if(S.x<=m.x&&m.x<=b.x||b.x<=m.x&&m.x<=S.x)return!0}}return _}let n=Ii.isClockWise,r=this.subPaths;if(r.length===0)return[];let s,a,o,l=[];if(r.length===1)return a=r[0],o=new ir,o.curves=a.curves,l.push(o),l;let c=!n(r[0].getPoints());c=e?!c:c;let h=[],u=[],d,p,f=[],g=0;u[g]=void 0,f[g]=[];for(let m=0,v=r.length;m<v;m++)a=r[m],d=a.getPoints(),s=n(d),s=e?!s:s,s?(!c&&u[g]&&g++,u[g]={s:new ir,p:d},u[g].s.curves=a.curves,c&&g++,f[g]=[]):f[g].push({h:a,p:d[0]});if(!u[0])return(function(m){let v=[];for(let x=0,_=m.length;x<_;x++){let y=m[x],w=new ir;w.curves=y.curves,v.push(w)}return v})(r);if(u.length>1){let m=!1,v=0;for(let x=0,_=u.length;x<_;x++)h[x]=[];for(let x=0,_=u.length;x<_;x++){let y=f[x];for(let w=0;w<y.length;w++){let b=y[w],S=!0;for(let C=0;C<u.length;C++)t(b.p,u[C].p)&&(x!==C&&v++,S?(S=!1,h[C].push(b)):m=!0);S&&h[x].push(b)}}v>0&&m===!1&&(f=h)}for(let m=0,v=u.length;m<v;m++){o=u[m].s,l.push(o),p=f[m];for(let x=0,_=p.length;x<_;x++)o.holes.push(p[x].h)}return l}},um=class extends zn{constructor(e=1,t=1,n=1,r={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(e,t,{...r,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"164"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="164");var Gl=512,Wl=384,Am=[],Rm=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];async function RS(i){let e=new Image;if(e.fetchPriority="low",e.src="./light/"+i+".webp",await e.decode(),e.width!==Gl||e.height!==Wl)return;let t=document.createElement("canvas");t.width=Gl,t.height=Wl;let n=t.getContext("2d");n.drawImage(e,0,0);let r=n.getImageData(0,0,Gl,Wl),s=r.data;for(let a=0,o=0;a<Wl;a++)for(let l=0;l<Gl;l++,o+=4){let c=(1.05-.96*((l/Gl-.5)**2+(a/Wl-.5)**2))*31/255,h=Rm[(l&3)+4*(a&3)]/16;for(let u=o;u<o+3;u++)s[u]=Math.floor(s[u]*c+h)*255/31}n.putImageData(r,0,0),Am[i]={canvas:t,pixels:s}}var iw=Promise.allSettled(Array.from({length:6},(i,e)=>RS(e)));function Cm(i){return i.userData.dynamic==="hunt"||i.userData.foreground}function CS(i,e){let t=[],n=[],r=[],s=new A;function a(h){if(Cm(h)){t.push(h);return}if(h.visible){if(h.isMesh&&!h.userData.tex.shadow){let{attributes:{position:u},index:d}=h.geometry,p=n.length/3;for(let g=0;g<u.count;g++)s.fromBufferAttribute(u,g).applyMatrix4(h.matrixWorld),n.push(s.x,s.y,s.z);let f=d?d.count:u.count;for(let g=0;g<f;g++)r.push(p+(d?d.getX(g):g))}for(let u of h.children)a(u)}}a(e);let o=new He;o.setAttribute("position",new ye(n,3)),o.setIndex(r);let l=new vt(o,new ei({colorWrite:!1,side:Bl}));l.layers.set(1),l.renderOrder=-1,l.frustumCulled=!1;let c=new Ds(i.canvas);return c.colorSpace=Cn,c.magFilter=c.minFilter=Bt,c.generateMipmaps=!1,i.view={mask:l,texture:c,roots:t},i.view}function ov(i,e,t,n,r){let{mask:s,texture:a,roots:o}=i.view??CS(i,t),l=n.layers.mask,c=t.background;for(let h of o)h.traverseVisible(u=>{u.isMesh&&(u.layers.enable(1),r(u))});t.add(s),n.layers.set(1),t.background=a;try{e.render(t,n)}finally{t.background=c,n.layers.mask=l,t.remove(s)}}var bt=new ka,fe=new Dt(50,1,.035,48),me=(...i)=>new A(...i),ae=(i,e=0,t=1)=>Math.max(e,Math.min(i,t)),lv=47643,st=()=>(lv=Math.imul(lv,1664525)+1013904223>>>0)/4294967296;function lt(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let r=n.getContext("2d",{willReadFrequently:!0});t(r,i,e);let s=new Ds(n);return s.magFilter=s.minFilter=Bt,s.generateMipmaps=!1,s.px=r.getImageData(0,0,i,e).data,s}var PS=lt(1,1,i=>{i.fillStyle="white",i.fillRect(0,0,1,1)}),jl=document.querySelector("#game"),Lm=document.querySelector("#fx"),_i=Lm.getContext("2d"),Gs=null,ql,hn,xn,Ya,Im,Hs,Hu;try{jl.getContext("webgl2",{antialias:!1,alpha:!1})&&(Gs=new vl({canvas:jl,antialias:!1}))}catch{}Gs||(ql=jl.getContext("2d",{alpha:!1}));var nt={power:1,hunt:!1,area:0,sweep:0},hv={value:new te},Gu={value:1},LS=`
attribute vec3 lamp;
attribute vec3 base;
uniform vec2 resolution;
uniform float flicker;
varying vec3 tex;
varying vec3 light;
void main(){
 vec4 p=projectionMatrix * modelViewMatrix * vec4(position,1.);
 if(p.w>0.03)p.xy=floor(p.xy / p.w * resolution + .5) / resolution * p.w;
 float w=max(.03,p.w);
 tex=vec3(uv*w,w);
 light=base+lamp*flicker;
 gl_Position=p;
}`,IS=`
varying vec3 tex;
varying vec3 light;
uniform sampler2D paper;
uniform vec2 resolution;
float bayer(vec2 p){ vec2 a=mod(floor(p),2.);return 2.*abs(a.x-a.y)+a.y; }
void main(){
 vec4 paint=texture2D(paper,tex.xy/tex.z);
 if(paint.a<.5) discard;
 vec2 p=gl_FragCoord.xy;
 float bias=(4.*bayer(p)+bayer(p*.5))/16.;
 vec2 d=(p/resolution-.5);
 vec3 col=paint.rgb*light*max(.35,1.05-.96*dot(d,d));
 gl_FragColor=vec4(floor(col*31.+bias)/31.,1.);
}`,Pm=new Map;function St(i,e,t,n=0,r=0,s=0,a=PS,o="wood"){Pm.has(a)||Pm.set(a,new Sn({vertexShader:LS,fragmentShader:IS,uniforms:{resolution:hv,flicker:Gu,paper:{value:a}},side:Bl}));let l=new vt(e,Pm.get(a));l.position.set(n,r,s),i.add(l);let c=e.attributes.position.count;return e.setAttribute("lamp",new tt(new Float32Array(c*3),3)),e.setAttribute("base",new tt(new Float32Array(c*3),3)),l.userData={tex:a,kind:o,tint:[(t>>16)/255,(t>>8&255)/255,(t&255)/255],last:new Ae().makeScale(0,0,0),arr:new Float32Array(c*8)},l}var Ie=(i,e=0,t=0,n=0)=>{let r=new Pi;return i.add(r),r.position.set(e,t,n),r},Xl=me(),ft=me(),cv=new ze,Dm=[me(.53,.986,.04),me(-2.16,1.66,-.51),me(2.1,1.252,.39),me(-1.01,1.46,-1.38),me(1.17,1.33,-1.78)],uv=[me(.52,1.64,-2.07),me(1.38,1.68,-1.88),me(-1.39,1.65,-1.95),me(2.06,2.01,-1.04),me(-1.47,2.04,1.47)];function Vu(i){let{kind:e,tint:t,last:n}=i.userData,r=i.matrixWorld,s=e==="barrel"?nt.sweep:0;if(n.equals(r)&&i.userData.area===nt.area&&i.userData.sweep===s&&i.userData.hunt===nt.hunt)return;i.userData.hunt=nt.hunt,i.userData.sweep=s,i.userData.area=nt.area,n.copy(r),cv.getNormalMatrix(r);let a=nt.area,o=Dm[a],l=uv[a],{base:c,lamp:h,position:u,normal:d}=i.geometry.attributes;for(let p=0;p<u.count;p++){Xl.fromBufferAttribute(u,p).applyMatrix4(r),ft.fromBufferAttribute(d,p).applyMatrix3(cv).normalize();let{x:f,y:g,z:m}=Xl,v=o.x-f,x=o.y-g,_=o.z-m,y=Math.sqrt(v*v+x*x+_*_),w=(v*ft.x+x*ft.y+_*ft.z)/y,b=(.25+.86*Math.max(0,w))/(.43+y*y*1.24),S=Xl.distanceTo(l),C=(.15+Math.max(0,ft.x*(l.x-f)/S+ft.y*(l.y-g)/S+ft.z*(l.z-m)/S))/(.7+S*S*.36),F=.31+.1*ft.y+.04*Math.sin(f*6+m*3+g);a&&(b*=1.44),!a&&g<.73&&(b*=Math.min(1,Math.abs(f)*.65+Math.abs(m)*.7)*.55,F*=.8),e==="skin"&&(b=b*.88+.08,F+=.05,C+=.07),e==="cloth"&&(C*=1.6,F+=.05),e==="board"&&(F=.72,b=.22+b*.22,C=.19),e==="stone"&&(F=.63+.17*ft.y,b=.32+.11*ft.x,C=.18),e==="out"&&(b=0,C=0,F=.98),e==="lit"&&(b=.15,C=0,F=.97),(e==="alloy"||e==="barrel")&&(F=.39+Math.pow(Math.abs(ft.x*.66-ft.z*.75),14)*.73+.13*ft.y,b=.11,C=.17),e==="table"&&(F=.27,b*=1.03);let O=e==="cloth"||e==="skin",L=0;if(nt.hunt&&O){let j=((l.x-f)*ft.x+(l.z-m)*ft.z)/Math.max(.1,S),q=1-Math.abs(.8*ft.y+.6*ft.z);L=ae((g-.15)*1.25)*(.045+.18*ae(j)+.07*ae(ft.y))*(.33+.76*q),F+=.075,b*=1.25}let N=O?Math.pow(Math.max(0,-ft.z*.85-.44*ft.x+.15),2)*(nt.hunt?.14:.24)+L:0,V=a===0&&e!=="out"&&e!=="lit"?(.22+Math.max(0,.79*ft.x-.35*ft.y-.52*ft.z))/(.65+1.7*((f-1.7)**2+(g-.52)**2+(m+.86)**2)):0,W=a===2?.33/(1+((f-.45)**2+(g-1.37)**2+(m-2.55)**2)*.47):0;if(C+=W,c.setXYZ(p,t[0]*(F*.76+C*.35+V)+N*.52,t[1]*(F*.9+C*.62+V*.41)+N*.84,t[2]*(F+C*.76+V*.16)+N),h.setXYZ(p,b*t[0]*1.28,b*t[1]*(a===4?.23:.79),b*t[2]*(a===4?.08:.45)),s){let j=(u.getY(p)-.16-.57*s)/.103,q=Math.exp(-j*j)*s*(1-s)*4,Q=.44*Math.sin(Math.PI*s)+.75*q;c.setXYZ(p,c.getX(p)+Q*.76,c.getY(p)+Q*.9,c.getZ(p)+Q)}if(e==="stone"){let j=ft.x+.31*u.getX(p)/.033,q=ft.z+.31*u.getZ(p)/.033,Q=Math.pow(ae((j*.46+ft.y*.88-q*.17)/Math.hypot(j,ft.y,q)),19),Y=Math.max(0,-q*.87-j*.41)*.19;c.setXYZ(p,c.getX(p)+Y*.46,c.getY(p)+Y*.77,c.getZ(p)+Y),h.setXYZ(p,h.getX(p)+Q*.64,h.getY(p)+Q*.51,h.getZ(p)+Q*.27)}e==="wick"&&(c.setXYZ(p,.12,.13,.14),h.setXYZ(p,1.09*t[0],1.03*t[1],.99*t[2])),(e==="lit"||e==="out")&&c.setXYZ(p,t[0]*F,t[1]*F,t[2]*F)}c.needsUpdate=h.needsUpdate=!0}var US=new Ae,Um=new Ae,dv=new ar,yi=null;function pv(){let i=1.3333333333333333;if(hn=512,xn=384,yi=null,fe.aspect=i,fe.updateProjectionMatrix(),hv.value.set(hn,xn),Gs)Gs.setSize(hn,xn,!1);else{jl.width=hn,jl.height=xn,Ya=new Float32Array(hn*xn),Im=ql.createImageData(hn,xn),Hs=Im.data,Hu=new Float32Array(hn*xn*2);for(let e=0;e<Ya.length;e++){let t=e%hn,n=e/hn|0;Hu[e*2]=(1.05-.96*((t/hn-.5)**2+(n/xn-.5)**2))*31/255,Hu[e*2+1]=Rm[(t&3)+(n&3)*4]/16,Hs[e*4+3]=255}}Lm.width=hn,Lm.height=xn}pv();addEventListener("resize",pv);function fv(i,e,t,n,r,s){let{width:a,height:o,rgba:l,depth:c,post:h}=s,u=i[e],d=i[e+1],p=i[t]-u,f=i[t+1]-d,g=i[n]-u,m=i[n+1]-d,v=p*m-f*g;if(Math.abs(v)<.001)return;let x=Math.max(0,Math.ceil(u+Math.min(0,p,g)-.5)),_=Math.min(a-1,Math.floor(u+Math.max(0,p,g)-.5)),y=Math.max(0,Math.ceil(d+Math.min(0,f,m)-.5)),w=Math.min(o-1,Math.floor(d+Math.max(0,f,m)-.5));if(_<x||w<y)return;let b=i[e+2],S=i[t+2]-b,C=i[n+2]-b,F=r.px,O=r.image.width,L=r.image.height,N=m/v,V=-f/v;for(let W=y;W<=w;W++){let j=((x+.5-u)*m-(W+.5-d)*g)/v,q=((W+.5-d)*p-(x+.5-u)*f)/v;for(let Q=x,Y=W*a+Q;Q<=_;Q++,Y++,j+=N,q+=V){if(j<-1e-5||q<-1e-5||j+q>1.00001)continue;let ve=b+j*S+q*C;if(ve<=c[Y])continue;let _e=1-j-q,$=Math.min(O-1,Math.max(0,(i[e+3]*_e+i[t+3]*j+i[n+3]*q)*O|0)),re=Math.min(L-1,Math.max(0,(i[e+4]*_e+i[t+4]*j+i[n+4]*q)*L|0)),oe=(re*O+$)*4;if(r.shadow){let z=F[oe+3]*.57/255;if(z>0)for(let X=0;X<3;X++)l[Y*4+X]+=z*((X===2?8:5)-l[Y*4+X]);continue}if(F[oe+3]<128)continue;c[Y]=ve;let T=h[Y*2],E=h[Y*2+1];for(let z=0;z<3;z++)l[Y*4+z]=(F[oe+z]*(i[e+5+z]*_e+i[t+5+z]*j+i[n+5+z]*q)*T+E|0)*8.226}}}function DS(i,e,t,n,r,s){let{width:a,height:o}=s,l=[];for(let[c,h]of[[e,t],[t,n],[n,e]]){let u=1/i[c+2],d=1/i[h+2];if(u>=.035)for(let p=0;p<8;p++)l.push(i[c+p]);if(u>=.035!=d>=.035){let p=(.035-u)/(d-u);for(let f=0;f<8;f++){let g=i[c+f],m=i[h+f],v=f===0?a/2:o/2;l.push(f<2?v+((g-v)*u*(1-p)+(m-v)*d*p)/.035:f===2?1/.035:g+(m-g)*p)}}}for(let c=16;c<l.length;c+=8)fv(l,0,c-8,c,r,s)}function Yl(i,e={width:hn,height:xn,rgba:Hs,depth:Ya,post:Hu,pv:Um,frustum:dv}){let{width:t,height:n,pv:r,frustum:s}=e;if(!s.intersectsObject(i))return;let{tex:a,arr:o}=i.userData,l=i.geometry,{position:c,base:h,lamp:u,uv:d}=l.attributes,p=US.multiplyMatrices(r,i.matrixWorld).elements,f=c.array;for(let v=0,x=0,_=0;v<c.count;v++,_+=3,x+=8){let y=f[_],w=f[_+1],b=f[_+2],S=1/(p[3]*y+p[7]*w+p[11]*b+p[15]||1e-5);o[x]=Math.round(t*(1+(p[0]*y+p[4]*w+p[8]*b+p[12])*S))*.5,o[x+1]=Math.round(n*(1-(p[1]*y+p[5]*w+p[9]*b+p[13])*S))*.5,o[x+2]=S,o[x+3]=d.array[v*2],o[x+4]=1-d.array[v*2+1];for(let C=0;C<3;C++)o[x+5+C]=h.array[_+C]+u.array[_+C]*(e.flash??Gu.value)}let g=l.index?.array,m=g?g.length:c.count;for(let v=0;v<m;v+=3){let x=(g?g[v]:v)*8,_=(g?g[v+1]:v+1)*8,y=(g?g[v+2]:v+2)*8;o[x+2]>0&&o[_+2]>0&&o[y+2]>0&&o[x+2]<28.57&&o[_+2]<28.57&&o[y+2]<28.57?fv(o,x,_,y,a,e):(o[x+2]>0||o[_+2]>0||o[y+2]>0)&&DS(o,x,_,y,a,e)}}var NS=Array.from({length:90},()=>[st()*3-1.5,st()*2.7,st()*3-1.7]);function Zl(){yi=null}function Ws(i,e=!1){fe.updateMatrixWorld(),bt.updateMatrixWorld(),Um.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),dv.setFromProjectionMatrix(Um),Gu.value=nt.power*(1+.043*Math.sin(i*11)+.028*Math.sin(i*17.2)+.023*Math.sin(3.5*i));let t=e==="hunt"?Am[nt.area===0&&nt.power<.15?5:nt.area]:null;if(ql){if((!e||yi?.view!==e||yi?.plate!==t)&&(yi=null),yi)Ya.set(yi.depth),Hs.set(yi.pixels);else{let a=function(o){if(e&&(o.userData.dynamic===e||e==="hunt"&&Cm(o))){s.push(o);return}if(o.visible){o.isMesh&&(Vu(o),Yl(o));for(let l of o.children)a(l)}};Ya.fill(0),new Uint32Array(Hs.buffer).fill(nt.hunt?4278650373:4291082660);let s=[];a(bt),t&&Hs.set(t.pixels),s.length&&(yi={depth:Ya.slice(),pixels:t?.pixels??Hs.slice(),plate:t,view:e,moving:s})}if(yi)for(let s of yi.moving)s.traverseVisible(a=>{a.isMesh&&(Vu(a),Yl(a))});ql.putImageData(Im,0,0)}else t?ov(t,Gs,bt,fe,Vu):(bt.traverseVisible(s=>{s.isMesh&&Vu(s)}),Gs.setClearColor(nt.hunt?329223:10795460),Gs.render(bt,fe));_i.clearRect(0,0,hn,xn);let n=Dm[nt.area],r=n.clone().project(fe);if(r.z<1&&r.z>0&&nt.power>.15&&(nt.area===0||nt.hunt)){let s=hn*(r.x+1)*.5,a=xn*(1-r.y)*.5,o=xn*.36*Gu.value/(Math.tan(fe.fov*Math.PI/360)*n.distanceTo(fe.position));nt.area&&(o*=.73);let l=_i.createRadialGradient(s,a,0,s,a,o);nt.area===4?(l.addColorStop(0,"#ff6337ec"),l.addColorStop(.27,"#ff2c1368"),l.addColorStop(1,"#ff230000")):(l.addColorStop(0,"#ffdf88dd"),l.addColorStop(.16,"#ffad4466"),l.addColorStop(.47,"#fc7b181c"),l.addColorStop(1,"#ff831000")),_i.fillStyle=l,_i.fillRect(0,0,hn,xn)}if(t&&nt.area===0){let s=Xl.set(1.76,.4,-.78).project(fe),a=(s.x+1)*hn/2,o=(1-s.y)*xn/2,l=_i.createRadialGradient(a,o,1,a,o,66);l.addColorStop(0,"#ff87347d"),l.addColorStop(.39,"#e5401224"),l.addColorStop(1,"#d8310a00"),_i.globalAlpha=.71+.17*Math.sin(8*i)+.09*Math.cos(i*13),_i.fillStyle=l,_i.fillRect(a-66,o-66,132,132),_i.globalAlpha=1}for(let[s,a,o]of NS){let l=Xl.set(s+.08*Math.sin(i*.54+a*9),(a+i*.029)%2.7,o).project(fe);l.z<1&&l.z>0&&(_i.fillStyle="rgba(255,222,163,"+(.19+.15*Math.sin(i*1.2+s*6))+")",_i.fillRect(Math.floor((l.x+1)*hn/2),Math.floor((1-l.y)*xn/2),1,1))}}function mv(i){let t=lt(192,192,()=>{}),n=t.image.getContext("2d"),r=St(i,new Hr(5.2,5.05,20,20),16777215,0,.017,.375,t,"out");r.rotation.x=-Math.PI/2,Wu(r);let s=me();function a(h,u,d,p=0,f=0){return s.set(0,p,f).applyMatrix4(h.matrixWorld),[s.x+s.y*u,s.z+s.y*d]}function o(h,...u){n.lineWidth=h,n.beginPath();for(let[d,p]of u)n.lineTo(d,p);n.stroke()}function l({root:h,limbs:u,upper:d,skullMesh:p}){if(!h.visible)return;h.updateWorldMatrix(!0,!0);let f=nt.power<.15?uv[nt.area]:Dm[nt.area],g=h.position.x-f.x,m=h.position.z-f.z,v=.59/Math.max(.74,Math.hypot(g,m)),x=v*g,_=v*m,y=(w,b,S)=>a(w,x,_,b,S);o(.31,y(d),y(d,.4)),o(.19,y(d,.41),y(p,.14));for(let{hip:w,knee:b,ankle:S,arm:C,fore:F,grip:O}of u){let L=a(S,0,0,-.056,.051),N=n.createRadialGradient(...L,.04,...L,.2);N.addColorStop(0,"#000"),N.addColorStop(1,"#0000"),n.fillStyle=N,n.fillRect(L[0]-.2,L[1]-.2,.4,.4),o(.14,y(w),y(b),y(S),y(S,-.058,.135)),o(.126,y(C),y(F),y(F,-.28)),O&&O.children.length&&o(.076,y(O),y(O,.77))}}function c(h,u,d){r.visible=!!h,h&&(n.setTransform(192/5.2,0,0,192/5.05,192/2,192*2.15/5.05),n.clearRect(-3,-3,6,6),n.lineCap=n.lineJoin="round",l(h),l(u),d&&(d.updateWorldMatrix(!0,!1),o(.06,a(d,.16,.25),a(d,.16,.25,.89))),ql&&(t.px=n.getImageData(0,0,192,192).data),t.needsUpdate=!0)}return c}function Wu(i){i.userData.tex.shadow=!0,i.material.transparent=!0,i.material.depthWrite=!1,i.material.fragmentShader=`
 varying vec3 tex;
 uniform sampler2D paper;
 void main(){
  float a=texture2D(paper,tex.xy/tex.z).a;
  gl_FragColor=vec4(.018,.019,.033,.57*a);
 }`}var kn=384,ni=288,ii=kn*ni,Za=Math.PI,Oi=1.72,Ja=3.6,OS=i=>i*i*(3-2*i),sn=(i,e,t)=>OS(ae((i-e)/(t-e))),zS=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function FS(){let i=new Float32Array(ii*2);for(let e=0;e<ii;e++)i[2*e]=31/255,i[2*e+1]=zS[(e&3)+((e/kn&3)<<2)]/16;return{width:kn,height:ni,post:i,rgba:new Uint8ClampedArray(ii*4),depth:new Float32Array(ii),frustum:new Re.Frustum,pv:new Re.Matrix4,flash:0}}function vv(i,e){e.updateMatrixWorld(),i.pv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.frustum.setFromProjectionMatrix(i.pv),i.depth.fill(0)}function gv(i,e,t){let n=new Re.PerspectiveCamera(t?21:21.6,kn/ni,.03,2);n.position.set(0,t?.105:.142,.406),e.updateWorldMatrix(!0,!0),n.applyMatrix4(e.matrixWorld),vv(i,n),i.rgba.fill(0);let r=me(),s=new Re.Matrix3,a=new Re.Matrix4().copy(e.matrixWorld).invert();e.traverseVisible(c=>{if(!c.isMesh)return;let{base:h,normal:u}=c.geometry.attributes,d=h.array.slice();s.getNormalMatrix(new Re.Matrix4().multiplyMatrices(a,c.matrixWorld));for(let p=0;p<u.count;p++){r.fromBufferAttribute(u,p).applyMatrix3(s).normalize();let f=.72+.36*Math.max(0,r.z+r.x*(t?-.36:.36));h.setXYZ(p,f,f,f)}try{Yl(c,i)}finally{h.array.set(d)}});let o=t?[[121,94],[273,93]]:[[94,94],[282,94]],l=new Uint8Array(ii);for(let c=0;c<ii;c++){let h=c*4;l[c]=.24*i.rgba[h]+.65*i.rgba[h+1]+.11*i.rgba[h+2]}for(let[c,h]of o)for(let u=-6;u<=6;u++)for(let d=-6;d<=6;d++){let p=(h+u)*kn+c+d,f=d*d+1.35*u*u;l[p]=Math.min(255,l[p]+126*Math.exp(-f*.38)+36*Math.exp(-f*.071))}for(let c=0;c<ii;c++)l[c]=sn(l[c],t?25:49,t?183:214)*255;return l}function BS(){let i=36413,e=new Float32Array(65536);for(let t=0;t<e.length;t++)i=Math.imul(1664525,i)+1013904223>>>0,e[t]=i/4294967296-.5;return e}function kS(i){let e=new Re.Group,t=lt(128,128,(n,r,s)=>{n.fillStyle="#eeeae4",n.fillRect(0,0,r,s);for(let o=0;o<89;o++){n.strokeStyle=o%3?"#15192418":"#ffffffb5",n.lineWidth=.6,n.beginPath();let l=64+128*i[o],c=64+128*i[o+120];n.moveTo(l,c),n.lineTo(l+i[o+240]*48,c+i[o+360]*19),n.stroke()}let a=n.getImageData(0,0,r,s);for(let o=0;o<r*s;o++)for(let l=0;l<3;l++)a.data[o*4+l]+=i[o]*19;n.putImageData(a,0,0)});for(let n of[!1,!0]){let r=[[.969,0],[.997,.018],[1,.149],[.983,.188],[.947,.21],[.88,.218],[.66,.223],[.41,.227],[.18,.229],[0,.23]],s=new Re.LatheGeometry(r.map(c=>new Re.Vector2(...c)),40),{position:a,uv:o}=s.attributes;for(let c=0;c<a.count;c++)o.setXY(c,.5+.5*a.getX(c),.5+.5*a.getZ(c));let l=St(e,s,16777215,0,0,0,t);n&&(l.rotation.x=Za)}return e}function VS(i,e,t,n,r,s){let a=sn(n,.76,2.68),o=Za/2+.155+r*(Za-.31),l=s?0:-.185+.32*a;e.rotation.set(o,0,l,"ZXY"),e.position.y=s?-.12:-.18+.19*Math.sin(Za*a);let c=s?0:.32*Math.sin(Za*a);t.position.z=6.72-c-(s?0:.61*a),e.updateMatrixWorld(),vv(i,t);let h=me(),u=me(),d=new Re.Matrix3,p=me(-.65+.91*a,.67,.25+.23*a).normalize(),f=me(-.36+.62*a,.42,1).normalize();for(let g=0;g<2;g++){let m=e.children[g];d.getNormalMatrix(m.matrixWorld);let{position:v,normal:x,base:_}=m.geometry.attributes;for(let y=0;y<v.count;y++){h.fromBufferAttribute(v,y).applyMatrix4(m.matrixWorld),u.fromBufferAttribute(x,y).applyMatrix3(d).normalize();let w=Math.max(0,u.dot(p)),b=Math.pow(Math.max(0,u.dot(f)),44),S=Math.pow(1-Math.abs(u.z),2)*(.2+.64*w),C=Math.max(0,1-Math.abs(h.x+.46-h.y*.36-.96*a)*4),F=C*C*ae(h.y+.16)*.31,O=(g?.28+.57*w+.112*h.y:.032+.067*w+.035*h.y)+F,L=S+b*(g?.43:.81),N=v.getY(y)<.01?.24:1;_.setXYZ(y,N*(O+L),N*(O*1.025+L*.91),N*(O*1.09+L*.83))}Yl(m,i)}}function HS(i,e){let t=sn(i,.73,2.71);return e?t:t+.108*Math.sin(2*Za*t)}function GS(i){let e=new Float32Array(ii),t=new Float32Array(ii),n=new Float32Array(ii);for(let r=0,s=0;r<ni;r++)for(let a=0;a<kn;a++,s++){let o=(a-kn/2)/(ni/2),l=(r-ni/2)/(ni/2),c=o*o+l*l,h=Math.atan2(l,o)*62,u=.78+.12*Math.sin(h*1.7)+.4*i[h*3+2900|0];e[s]=c,n[s]=Math.exp(-c*2.35)*u;let d=l+.315+.025*o;t[s]=Math.exp(-d*d*10)*sn(Math.abs(o),1.34,.61)}return{fall:e,eyes:t,halo:n}}function xv(i,e,t,n){let r=i.getContext("2d",{alpha:!0}),s=r.createImageData(kn,ni),a=s.data,o=FS(),l=BS(),c=kS(l),h=new Re.PerspectiveCamera(43,kn/ni,.05,15),u=[gv(o,e,!1),gv(o,t,!0)],{fall:d,eyes:p,halo:f}=GS(l);return g=>{let m=g>=Oi?1:0,v=u[m],x=u[1-m],_=Math.floor(g*(n?8:24)),y=_*8501,w=Math.abs(g-Oi),b=sn(w,.29,.035),S=n?0:b,C=n?0:Math.cos(g*8)*.044,F=sn(g,.15,.74)*(1-sn(g,2.79,Ja)),O=sn(g,0,.46)*(1-sn(g,2.92,Ja)),L=sn(w,.255,.073),N=sn(g,n?.43:.35,.68)*sn(g,3.32,2.67)*(1-L),V=sn(g,.48,.89)*sn(g,2.99,2.49),W=1-.37*V,j=sn(g,Oi-.125,Oi+.125),q=1-.47*j,Q=.41+.71*j,Y=HS(g,n);V>0&&VS(o,c,h,g,Y,n);let ve=n?1:1.04-.085*sn(g,.51,1.84)+.098*sn(g,1.84,3.28),_e=n?0:O*(.09+S),$=n?7:21+S*44,re=n?0:Math.round((1+17*S)*Math.sin(g*14));for(let oe=0,T=0;oe<ni;oe++){let E=l[oe+y&65535],z=l[(oe>>3)+y&65535],X=Math.round((E*3+z*18)*_e),U=!n&&z>.41?S:0,P=oe%2===1?.9:1,B=Math.round((oe-95)*ve+95)*kn,M=sn(Math.abs(oe-ni*.5)/ni,.02,.3);for(let I=0;I<kn;I++,T++){let D=T*4,k=d[T],G=p[T],se=l[T+y&65535],ne=(se+.37*E)*$,ie=ae(B+Math.round((I-kn/2)*ve+kn/2)+X,0,ii-1),Le=v[ie]/255,ce=S?x[ae(ie+re,0,ii-1)]/255:0,Me=G*N*(Le*188*W+ce*S*68),De=f[T]*(34+22*V+28*b),Ze=ae(1.24-k*(.61+C+L*.9)),Se=(1-L*.91*M)*Ze,Ne=(Me+De)*Se,Ye=(ne+U*(32+ne))*ae(1.23-k*.44),yt=Ne*q+5+Ye,Te=Ne*(.45+.39*j)+4+Ye,Ke=Ne*Q+6+Ye;if(V>0&&o.depth[T]>0){let It=o.rgba,jt=(1-.22*b)*(.97+ne*.003);yt+=(It[D]*jt-yt)*V,Te+=(It[D+1]*jt-Te)*V,Ke+=(It[D+2]*jt-Ke)*V}let qe=o.post[T*2+1];a[D]=Math.floor(yt*P/8+qe)*8,a[D+1]=Math.floor(Te*P/8+qe)*8,a[D+2]=Math.floor(Ke*P/8+qe)*8,a[D+3]=255*(F+(1-F)*O*ae(k*1.24+.06*se))}}r.putImageData(s,0,0)}}var qu=["……どこかで会ったか？　まあいい。そこに座れよ","一局どうだ。勝ったら、ここを出ていい"],Nm=[[0,"昔は俺も、ずいぶん好き勝手やってたよ。仲間も大勢いたしな"],[10,"そのうちの一人が殺されてね。ガキの頃から一緒だったやつだ"],[24,"必ず落とし前をつけさせる。みんなの前でそう約束した。四年経って、あいつが街に戻ったって知らせが来た"],[38,"俺が『あいつだ』って言ったら、みんな一斉に襲いかかってね。……あっという間だったよ"],[51,"……人違いだったんだ。俺たちが殺したのは、何の関係もない人だった"]],Xu={ahead:"静かだな。打ちにくい相手だ",corner:"……そこ、空けてたか",pass:"俺は置けない。続けていいよ",retry:"もう一局やるか"},WS=["俺の負けだ","入ってきたときから、誰かに似てると思ってた。……あの人の娘さんか","もう、行っていい"],ju=class{constructor(){this.queue=[],this.index=0,this.led=!1,this.over=!1,this.remember(0)}remember(e){for(;this.index<Nm.length&&Nm[this.index][0]<=e;)this.queue.push({line:Nm[this.index++][1]})}move(e,t,n,r){this.over||(t===1&&n&&this.queue.push({line:Xu.corner}),!this.led&&t===-1&&r>0&&(this.led=!0,this.queue.push({line:Xu.ahead})),this.remember(e))}pass(){this.over||this.queue.push({line:Xu.pass})}finish(e){if(this.over)return;this.over=!0,this.remember(1/0);let t=e?WS:[Xu.retry];t.forEach((n,r)=>this.queue.push({line:n,result:r===0,last:r===t.length-1}))}},Om=[["ある日、一人のアウトローが殺された。","仲間たちは犯人を捜したが、すでに行方をくらましていた。","「必ず見つけて、落とし前をつけさせてやる」","そう言った男は、彼らのリーダーだった。"],["仲間の死から四年後。","どうやら、あいつが街に戻ってきたらしい。","男はかつての仲間たちを集め、街中を捜し回った。","「あいつだ。俺たちの仲間に手を出したらどうなるか、わからせてやれ」","男の一言で、仲間たちは一斉に襲いかかった。"],["相手は死亡し、仲間たちは逮捕された。","男は一人、今も国外逃亡を続けている。","殺した相手は、全く無関係の他人だった。","人違いだったのだ。","扉を出ていく女を見つめながら、男はゆっくりと立ち上がった。"]],_v=[["ある日、父が帰ってこなかった。","翌朝、家には知らない大人たちが集まっていた。","誰も、娘に何があったのかを教えてくれなかった。"],["父は殺された。","誰かと間違えられたのだという。","大人になった娘は、事件について調べ始めた。","仲間たちは逮捕されていたが、彼らを指揮した男だけは、今も国外逃亡を続けていた。"],["何年もかけて、娘は男の居場所を突き止めた。","男に会ったら何を聞こう。","何度も、何度も、その日を想像していた。","娘は、父のことを何も聞けなかった。"]];var js=new Image;js.src="./actor.webp";await js.decode();var un=Math.PI;function bi(i,e,t,n){let r=i.getImageData(0,0,e,t),s=r.data;for(let a=0;a<s.length;a+=4){let o=(st()-.5)*n;for(let l=0;l<3;l++)s[a+l]+=o}i.putImageData(r,0,0)}function Mv(i=!1){return lt(i?40:256,i?256:40,(e,t,n)=>{e.save(),i&&(e.translate(t,0),e.rotate(un/2)),e.fillStyle="#c4a27c",e.fillRect(0,0,256,40);for(let r=0;r<220;r++){let s=st()*40,a=st()*296-50,o=4+st()*130;e.fillStyle=st()<.55?"#381f1340":"#fff2c525",e.fillRect(a,s,o,st()*1.7)}for(let r=0;r<4;r++){e.save(),e.translate(256*st(),40*st()),e.scale(4,1);for(let s=1;s<7;s++)e.strokeStyle=s<3?"#37241aac":"#55341a66",e.lineWidth=.5,e.beginPath(),e.arc(0,0,s,0,2*un),e.stroke();e.restore()}e.fillStyle="#21170d85",e.fillRect(0,0,256,2),e.fillRect(0,39,256,1),e.restore(),bi(e,t,n,44)})}var Zu=Array.from({length:5},()=>Mv()),qs=Array.from({length:4},()=>Mv(!0)),lr=i=>i[Math.floor(st()*i.length)],de=lt(48,48,(i,e,t)=>{i.fillStyle="#cdd1cc",i.fillRect(0,0,e,t),bi(i,e,t,57)});function Fe(i,e,t,n,r,s,a,o=16777215,l=void 0,c="wood",h=1){return St(i,new Re.BoxGeometry(r,s,a,Math.max(h,Math.ceil(r*1.9)),Math.max(1,Math.ceil(s*1.9)),Math.max(h,Math.ceil(a*1.9))),o,e,t,n,l,c)}var Ce=(i,e,t,n,r,s,a,o=11968399)=>Fe(i,e,t,n,r,s,a,o,lr(s>Math.max(r,a)?qs:Zu));function xt(i,e,t,n,r,s,a,o=16777215,l="wood",c=1,h=1){return St(i,new Re.PlaneGeometry(r,s,c,h),o,e,t,n,a,l)}function xe(i,e,t,n,r,s,a,o=r,l=10,c=de,h="wood"){return St(i,new Re.CylinderGeometry(o,r,s,l),a,e,t,n,c,h)}function Ge(i,e,t,n,r,s,a=de,o="wood",l=8){let c=me(...t).sub(me(...e)),h=me(...e).add(me(...t)).multiplyScalar(.5),u=xe(i,h.x,h.y,h.z,n,c.length(),s,r,l,a,o);return u.quaternion.setFromUnitVectors(me(0,1,0),c.normalize()),u}function Pt(i,e,t,n,r,s,a,o,l=de,c="wood"){let h=St(i,new Re.SphereGeometry(1,9,6),o,e,t,n,l,c);return h.scale.set(r,s,a),h}var mt=5328194,$l=lt(512,256,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#7c999f"),n.addColorStop(.58,"#dee1cc"),n.addColorStop(1,"#739298"),i.fillStyle=n,i.fillRect(0,0,e,t);for(let r=0;r<3;r++){i.fillStyle=["#899fa3","#647e80","#354e54"][r],i.beginPath(),i.moveTo(0,t);for(let a=0;a<e;a+=2)i.lineTo(a,68+r*47+21*Math.sin(a*.021+r*5)+9*Math.sin(a*.065)+st()*5);i.lineTo(e,t),i.fill();for(let a=0;a<65-r*19;a++){let o=st()*e,l=110+r*52+st()*54,c=(st()*.7+.4)*[65,116,172][r];bv(i,o,l,c)}let s=i.createLinearGradient(0,30+r*56,0,201+r*36);s.addColorStop(0,"#b2ccca00"),s.addColorStop(1,"#bfd4cded"),i.fillStyle=s,i.fillRect(0,0,e,t)}bi(i,e,t,13)});function bv(i,e,t,n){i.fillRect(e-.009*n,t-n,.018*n,n);for(let r=.05;r<.97;r+=.049){let s=n*(.025+r*.198)*(.47+.65*st()),a=t-n+n*r;for(let o of[-1,1]){i.beginPath(),i.moveTo(e,a-n*.09);for(let l=1;l<=7;l++)i.lineTo(e+o*s*l/7,a+n*(.018*l-.09+st()*.052));for(let l=7;l>=0;l--)i.lineTo(e+o*s*l/7,a+n*(.009*l+st()*.05));i.fill()}}}var Be=Ie(bt);for(let i=0;i<14;i++){let e=.105+i*.21;for(let t of[-1,1]){let n=Ie(Be,2.6*t,e,.32);n.rotation.y=un/2,Ce(n,0,0,0,5,.209,.14,lr([12232600,9932418,10391683]))}if(i<4||i>=11?Ce(Be,0,e,-2.12,5.2,.209,.14):(Ce(Be,-1.65,e,-2.12,1.9,.209,.14),Ce(Be,2.27,e,-2.12,.66,.209,.14)),i>=10)Ce(Be,0,e,2.8,5.2,.209,.15);else for(let t of[-1,1])Ce(Be,1.565*t,e,2.8,2.07,.209,.16)}for(let i=0;i<23;i++){let e=-2.04+i*.219,t=Ce(Be,0,2.94,e,5.2,.08,.218,7563095);t.userData.roof=!0,i%5===1&&(Ce(Be,0,2.76,e,5.2,.26,.21,9011063).userData.roof=!0)}for(let i of[-2.42,-.79,2.02,2.43])Ce(Be,i,1.46,-1.99,.16,2.92,.19,7956564);for(let i of[-1,1])for(let e of[-.6,1.5,2.64])Ce(Be,i*2.46,1.44,e,.16,2.88,.16);xt(Be,.62,1.58,-2.21,3.12,1.99,$l,16777215,"out",7,5);for(let i of[.84,2.31])Ce(Be,.62,i,-2,2.96,.12,.28);for(let i of[-.68,-.03,.62,1.27,1.92])Ce(Be,i,1.575,-2.07,.053,1.49,.105,7824983);Ce(Be,.62,1.58,-2.052,2.6,.051,.096,8483934);Ce(Be,.62,.92,-1.91,2.94,.045,.25);for(let i of[-.58,.58])Ce(Be,i,1.08,2.68,.135,2.16,.21);Ce(Be,0,2.15,2.68,1.32,.145,.2);var Xr=Ie(Be,-.52,0,2.74);for(let i=0;i<6;i++)Ce(Xr,.087+i*.174,1.04,0,.173,2.08,.085,14537657);for(let i of[.28,1.8])Ce(Xr,.52,i,-.061,1.04,.14,.05);Ce(Xr,.52,1.03,-.06,.128,1.68,.06).rotation.z=-.53;Fe(Xr,.91,.997,-.092,.115,.285,.06,mt,de);Pt(Xr,.912,1.04,-.165,.051,.05,.05,14920277);var XS=xt(bt,0,2.4,11,24,9,$l,16777215,"out",6,4);XS.rotation.y=un;var jS=lt(512,256,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#27373c"),n.addColorStop(.5,"#748887"),n.addColorStop(1,"#b8ccc6"),i.fillStyle=n,i.fillRect(0,0,e,t),bi(i,e,t,21)}),dw=Fe(bt,0,-.08,7.5,22,.139,10,16777215,jS,"out",8),qS=lt(128,320,(i,e,t)=>{i.fillStyle="#324c50",bv(i,e/2,t,319)});for(let i=0;i<25;i++){let e=3.5+st()*6,t=3+st()*4;xt(bt,(1.05+st()*4)*(i%2?1:-1),t/2,e,t*.4,t,qS,16777215,"out").rotation.y=un}for(let i=0;i<11;i++)Ce(bt,0,-.01,2.88+.21*i,1.46,.03,.207);var YS=lt(150,184,(i,e,t)=>{i.fillStyle="#dfd1a1",i.fillRect(0,0,e,t);for(let n=0;n<36;n++){let r=st()*e,s=st()*t;i.strokeStyle="#7263406a",i.lineWidth=.7;for(let a=2;a<26;a+=4){i.beginPath();for(let o=0;o<6.4;o+=.16){let l=a*(.87+Math.sin(o*5+r)*.12+st()*.15);i.lineTo(r+Math.sin(o)*l*1.15,s+Math.cos(o)*l)}i.stroke()}}i.strokeStyle="#932e18",i.lineWidth=2,i.beginPath();for(let n=0;n<14;n++)i.lineTo(70+Math.cos(n)*24,n*14);i.stroke(),i.strokeStyle="#547783",i.beginPath(),i.moveTo(0,91),i.bezierCurveTo(38,12,63,152,150,38),i.stroke(),i.strokeStyle="#876b4c70",i.lineWidth=.5;for(let n=0;n<=180;n+=15)i.beginPath(),i.moveTo(0,n),i.lineTo(e,n),i.moveTo(n,0),i.lineTo(n,t),i.stroke();for(let n of[45,137])i.fillStyle="#36230d5b",i.fillRect(0,n,e,2),i.fillStyle="#fff6cead",i.fillRect(0,n-1,e,1);i.strokeStyle="#593e29",i.strokeRect(3,3,e-6,t-6),i.fillStyle="#332519",i.font="bold 11px serif",i.fillText("CANADA",8,18),i.font="6px serif",i.fillText("1 : 50 000",9,26);for(let n=0;n<7;n++)i.fillRect(9+n*6,163,6,n%2?1:4);bi(i,e,t,43)});Ce(Be,-1.55,1.63,-2.01,.98,1.18,.045);xt(Be,-1.55,1.63,-1.975,.88,1.08,YS,16777215,"wood",3,3);for(let i=0;i<5;i++){let e=-1.54+Math.cos(i*2)*.13,t=1.3+i*.15;Pt(Be,e,t,-1.946,.024,.023,.016,16662048)}for(let i=0;i<7;i++){let e=-2.1+i*.224;Ge(Be,[e,.04,-1.81],[e+.05,.48+st()*.12,-1.89],.088,.09,11501661,lr(qs))}for(let i of[.78,1.52,2.27]){Ce(Be,-2.3,i,.42,.43,.075,2.1);for(let e=0;e<8;e++){let t=-.47+e*.24;e%3===0?(xe(Be,-2.26,i+.142,t,.086,.21,8295295),xe(Be,-2.26,i+.275,t,.042,.075,mt)):Fe(Be,-2.24,i+.18,t,.29,.28,.18,lr([7561282,7951174,3753026]),de)}}for(let i of[-.59,1.43])Ce(Be,-2.23,1.34,i,.09,2.67,.09);xe(Be,2,.44,-1.13,.34,.8,3354411,.32);xe(Be,2,1.94,-1.2,.092,2.25,mt);for(let i of[.11,.81])xe(Be,2,i,-1.13,.35,.056,mt);Fe(Be,1.85,.395,-.86,.36,.25,.044,16739611,de,"lit").rotation.y=-.48;for(let i=0;i<5;i++)Ce(Be,1.675+.075*i,.395,-.93+.044*i,.039,.27,.039,2562837);var Nt=Ie(Be);for(let i of[-1,1])for(let e of[-1,1])Ce(Nt,i*.726,.352,e*.435,.115,.705,.11),Ce(Nt,i*.743,.64,0,.077,.132,1,9205612),Ce(Nt,0,.64,e*.44,1.52,.136,.064,9205612);for(let i=0;i<7;i++){let e=(i-3)*.158;Fe(Nt,0,.723,e,1.74,.074,.1575,lr([14134921,14861214,13808011]),lr(Zu),"table",6);for(let t of[-1,1])xe(Nt,t*.732,.76,e,.009,.002,mt)}var ZS=Ie(Be,0,0,.855);function Sv(i){for(let e of[-1,1]){for(let t of[-1,1])Ce(i,e*.218,.215,t*.208,.058,.43,.058);Ce(i,e*.219,.69,.21,.057,.591,.066)}for(let e of[.78,.917])Ce(i,0,e,.21,.51,.106,.057,11701865);for(let e=0;e<4;e++)Ce(i,0,.433,-.1875+e*.125,.5,.056,.124)}Sv(ZS);var wv=Ie(Be,0,0,-.803);wv.rotation.y=un;Sv(wv);var Mi=Ie(Nt,.53,.76,.04);for(let[i,e,t,n]of[[.035,.104,.07,.089],[.094,.08,.05,.055],[.33,.105,.048,.063],[.372,.067,.037,.04],[.404,.045,.029,.045]])xe(Mi,0,i,0,e,t,mt,n);xe(Mi,0,.205,0,.067,.2,16764526,.058,10,void 0,"wick");xe(Mi,0,.188,0,.074,.125,16775615,.066,10,void 0,"wick");for(let i of[-1,1]){Ge(Mi,[i*.08,.06,0],[i*.116,.126,0],.015,.015,mt),Ge(Mi,[i*.116,.117,0],[i*.116,.283,0],.015,.015,mt),Ge(Mi,[i*.116,.283,0],[i*.067,.344,0],.015,.015,mt);for(let e of[-1,1])Ge(Mi,[i*.055,.108,e*.046],[-i*.048,.31,e*.049],.004,.004,mt)}var JS=St(Mi,new Re.TorusGeometry(.122,.007,5,14,un),mt,0,.37,0);JS.rotation.x=.3;var Ju=Ie(Nt,-.524,.76,-.238);xe(Ju,0,.058,0,.055,.115,14145989,.065);xe(Ju,0,.116,0,.066,.01,3424327);xe(Ju,0,.122,0,.059,.002,3349264);St(Ju,new Re.TorusGeometry(.036,.01,5,10),14011310,-.063,.064,0);for(let i=0;i<3;i++)Fe(Nt,-.594,.765+i*.009,.136,.253,.009,.315,i===2?5652523:13219987,de).rotation.y=-.19+i*.07;Fe(Nt,-.67,.795,.134,.012,.006,.312,13809538);Ge(Nt,[-.551,.809,.226],[-.472,.809,-.028],.008,.008,14519091);var Kl=13145204,Yu=3684668,an=Ie(Be,0,0,-.763),KS=lt(72,96,i=>{i.drawImage(js,251,85,83,115,0,0,72,96)}),zm=lt(96,112,i=>{i.drawImage(js,215,202,154,255,0,0,96,112)}),$S=lt(72,96,i=>{i.drawImage(js,1204,85,81,115,0,0,72,96)});function Tv(i){let e=i.getContext("2d"),t=i.width,n=i.height;e.fillStyle="#2b3739",e.fillRect(0,0,t,n),e.save(),e.scale(t/100,n/100),e.translate(0,-6),e.beginPath(),e.moveTo(0,110),e.lineTo(25,97),e.lineTo(32,87),e.lineTo(28,71),e.lineTo(21,68),e.lineTo(17,49),e.lineTo(21,47),e.lineTo(21,31),e.lineTo(29,15),e.lineTo(47,8),e.lineTo(62,11),e.lineTo(76,22),e.lineTo(80,33),e.lineTo(80,48),e.lineTo(84,50),e.lineTo(80,67),e.lineTo(74,71),e.lineTo(68,86),e.lineTo(78,96),e.lineTo(100,110),e.closePath(),e.clip(),e.drawImage(js,230,77,125,125,0,0,100,100),e.drawImage(js,230,202,125,25,0,100,100,20),e.restore();let r=e.getImageData(0,0,t,n),s=r.data;for(let a=0;a<s.length;a+=4){let o=a/4%t/t,l=ae(.3+o*.85+Math.sin(a*138.7)*.06,0,1.12);for(let c=0;c<3;c++)s[a+c]=Math.round(((s[a+c]-45)*1.14*l*[1.08,.93,.78][c]+[10,16,20][c])/12)*12}e.putImageData(r,0,0)}function Ka(i,e,t,n,r,s,a=!1,o=!1){let l=[],c=[],h=[];e.forEach(([d,p,f,g,m],v)=>{for(let x=0;x<=t;x++){let _=(x/t-.5)*un+(o?un:0),y=p*Math.sin(_),w=Math.cos(_),b=g+f*w;a&&!o&&(b+=(m===157?.031:m===142?.012:m===162?.016:m===173?.008:0)*Math.max(0,1-Math.abs(y)/.036)),l.push(y,d,b),c.push(a?.5+(o?-1:1)*y*4.48:.5+y*1.92,1-(a?(m-85)/115:m));let S=v*(t+1)+x;v&&x&&h.push(S-t-2,S-1,S,S-t-2,S,S-t-1)}});let u=new Re.BufferGeometry;return u.setAttribute("position",new Re.Float32BufferAttribute(l,3)),u.setAttribute("uv",new Re.Float32BufferAttribute(c,2)),u.setIndex(h),u.computeVertexNormals(),St(i,u,r,0,0,0,n,s)}var Ev=[[1.205,.126,.119,.03,0],[1.16,.218,.131,.018,.08],[1.114,.253,.143,.009,.15],[.93,.224,.181,.015,.49],[.74,.217,.174,.018,.82],[.586,.222,.154,.03,1]];Ka(an,Ev,10,zm,16777215,"cloth");Ka(an,Ev,10,de,Yu,"cloth",!1,!0);xe(an,0,1.204,.043,.081,.183,Kl,.076,9,de,"skin");xe(an,0,1.162,-.008,.135,.079,2435114,.111,10,de,"cloth");var Pn=Ie(an,0,1.207,.072),Av=[[.287,.001,.003,0,89],[.278,.05,.066,0,93],[.256,.077,.091,0,101],[.22,.092,.106,0,117],[.181,.094,.108,0,132],[.156,.092,.105,0,142],[.12,.089,.1,.002,157],[.107,.086,.097,.004,162],[.08,.08,.088,.013,173],[.049,.069,.079,.019,185],[.028,.045,.057,.038,193],[.02,.021,.037,.054,196],[.018,0,.002,.05,196]];Ka(Pn,Av,14,KS,15197147,"skin",!0);Ka(Pn,Av,14,$S,13025718,"skin",!0,!0);for(let i of[-1,1]){Pt(Pn,i*.094,.13,.003,.016,.035,.016,Kl,de,"skin");let e=[.222*i,1.092,.019],t=[.332*i,.904,.247],n=[i*.254,.839,.356];Pt(an,...e,.1,.094,.096,Yu,de,"cloth"),Ge(an,e,t,.099,.075,Yu,de,"cloth"),Pt(an,...t,.076,.076,.075,Yu,de,"cloth"),Ge(an,t,n,.083,.057,3289910,de,"cloth"),Ge(an,[.269*i,.851,.33],n,.065,.057,2303015);let r=Ie(an,i*.248,.828,.354);r.rotation.y=-i*.72,Pt(r,0,0,.022,.048,.031,.046,Kl,de,"skin");for(let s=0;s<4;s++){let a=(s-1.5)*.021*i;Ge(r,[a,-.002,.058],[a*1.16,-.014,.078-.009*Math.abs(s-1)],.013,.009,Kl,de,"skin",6)}Ge(r,[-i*.029,.001,.009],[-i*.064,-.014,.061],.018,.012,Kl,de,"skin"),Ge(an,[i*.113,.544,.023],[i*.171,.522,.465],.122,.089,4014158),Ge(an,[i*.171,.522,.465],[i*.175,.112,.44],.092,.073,3158593),Pt(an,i*.175,.077,.512,.081,.076,.17,2171177)}var QS=lt(522,330,i=>{i.translate(261,165),i.fillStyle="#000",i.fillRect(-112,-109,221,219),i.fillStyle="#0009",i.fillRect(-131,-113,129,226),i.beginPath(),i.ellipse(-174,-75,30,19,.29,0,2*un),i.fill(),i.save(),i.translate(-185,40),i.rotate(-.097),i.fillRect(-44,-47,84,99),i.restore(),i.strokeStyle="#000a",i.lineWidth=2.2,i.beginPath(),i.arc(-206,-61,18,.2,5.1),i.stroke(),i.strokeStyle="#0006",i.beginPath(),i.arc(-203,-60,18,.97,4.5),i.stroke();for(let e of[-54,54])i.beginPath(),i.ellipse(e,-126,25,13,-.12,0,2*un),i.fill()}),Rv=xt(Nt,0,.7625,0,1.74,1.1,QS,16777215,"out",18,12);Rv.rotation.x=-un/2;Wu(Rv);var e2=lt(86,106,(i,e,t)=>{i.fillStyle="#623724",i.fillRect(0,0,e,t),i.strokeStyle="#ba8a59",i.strokeRect(3,3,e-6,t-6),i.fillStyle="#cda976",i.fillRect(16,14,57,18),i.fillStyle="#4c3023",i.font="bold 8px serif",i.fillText("NOTES",26,26),i.fillRect(8,0,3,t)}),t2=xt(Nt,-.594,.791,.136,.253,.315,e2);t2.rotation.set(-un/2,-.05,0,"YXZ");var yv=.08,pw=Fe(Nt,0,.781,0,.718,.041,.718,7227697,lr(Zu),"wood",7),n2=lt(320,320,(i,e,t)=>{let n=i.createRadialGradient(236,117,13,190,150,222);n.addColorStop(0,"#508066"),n.addColorStop(.68,"#326958"),n.addColorStop(1,"#1c4139"),i.fillStyle=n,i.fillRect(0,0,e,t),bi(i,e,t,18),i.fillStyle="#d0ffce2b";for(let r=0;r<=8;r++)i.fillRect(0,r*40+2,e,1),i.fillRect(r*40+2,0,1,t);i.fillStyle="#102521";for(let r=0;r<=8;r++)i.fillRect(0,r*40-1.5,e,3),i.fillRect(r*40-1.5,0,3,t);for(let r of[80,240])for(let s of[80,240])i.beginPath(),i.arc(r,s,5,0,un*2),i.fill()}),i2=lt(40,40,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#549773"),n.addColorStop(1,"#346151"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="#132c25";for(let r=0;r<8;r++)i.fillRect(r*5,0,1,t),i.fillRect(0,r*5,e,1)}),Cv=xt(Nt,0,.812,0,.642,.642,n2,16777215,"board",8,8),Ku=xt(Nt,0,.812,0,.642,.642,i2,16777215,"board",8,8);Cv.rotation.x=Ku.rotation.x=-un/2;Ku.visible=!1;Ku.userData.foreground=!0;function Pv(i){Cv.visible=!i,Ku.visible=i}for(let i of[-1,1]){Fe(Nt,i*.338,.811,0,.034,.012,.712,12817764,lr(qs),"board"),Fe(Nt,0,.811,i*.338,.64,.012,.034,12817764,lr(Zu),"board");for(let e of[-1,1])xe(Nt,i*.338,.818,e*.338,.006,.002,16171393);Fe(Nt,i*.324,.818,0,.004,.002,.65,13212759,de,"board"),Fe(Nt,0,.818,i*.324,.65,.002,.004,13212759,de,"board")}var Xs=Ie(Nt);Xs.userData.dynamic=!0;Xs.userData.foreground=!0;var r2=lt(24,24,i=>{let e=i.createRadialGradient(12,12,7,12,12,12);e.addColorStop(0,"#000"),e.addColorStop(1,"#0000"),i.fillStyle=e,i.fillRect(0,0,24,24)}),$a=[],Ql=[],$u=i=>[(i%8-3.5)*yv,.824,((i>>3)-3.5)*yv];for(let i=0;i<64;i++){let[e,t,n]=$u(i),r=Ie(Xs,e,t,n),s=xt(Xs,e-.007,.8135,n+.002,.088,.079,r2,16777215,"out");s.rotation.x=-un/2,s.visible=!1,Wu(s),r.userData.shade=s,xe(r,0,-.001,0,.033,.013,1513756,.033,16,void 0,"stone"),xe(r,0,.006,0,.033,.004,1645858,.028,16,void 0,"stone"),xe(r,0,-.007,0,.033,.005,16774363,.028,16,void 0,"stone"),$a.push(r);let a=Ie(Xs,e,.814,n);xe(a,0,0,0,.009,.001,16767880,.009,10,void 0,"lit"),a.visible=!1,Ql.push(a)}var jr=St(Xs,new Re.RingGeometry(.028,.032,20),16768401,0,.836,0,void 0,"lit");jr.rotation.x=-un/2;jr.visible=!1;var Qa=xe(Xs,0,.836,0,.008,.002,14371119,.008,8,void 0,"lit");Qa.visible=!1;var We=Ie(Be,-.98,.007,2.36);We.rotation.order="ZXY";We.rotation.x=.335;We.rotation.z=-.232;var Lv=lt(56,128,(i,e,t)=>{i.fillStyle="#d9d6ce",i.fillRect(0,0,e,t);for(let n=0;n<95;n++){i.fillStyle=st()<.5?"#333c4240":"#ffffff9c";let r=st()*e,s=st()*t;i.fillRect(r,s,1,st()*14)}bi(i,e,t,32)}),Fm=new Re.CylinderGeometry(1,1,.65,16,20,!0),Jl=Fm.attributes.position;for(let i=0;i<Jl.count;i++){let e=Jl.getY(i)+.325,t=Jl.getX(i),n=Jl.getZ(i),r=.016+.029*ae((e-.025)/.33),s=Math.max(0,-t*.868-n*.496),a=Math.pow(s,1.75)*Math.max(0,1-Math.abs(e-.49-.032*n)/.091);Jl.setXYZ(i,t*r+.039*a,e,n*r+.021*a)}Fm.computeVertexNormals();St(We,Fm,16777215,0,.245,0,Lv,"barrel");xe(We,0,.008,0,.026,.016,5461075,.026,12,de,"alloy");xe(We,0,.132,0,.016,.239,3289911,.016,12,de,"alloy");for(let i=0;i<11;i++)xe(We,0,.034+.019*i,0,.017,.004,6907489,.017,12,de,"alloy").rotation.z=-.22;xe(We,0,.252,0,.018,.027,12036227,.018,12,de,"alloy");for(let i of[.592,.615])xe(We,0,i,0,.046,.012,8724246,.046,16,de,"alloy");xe(We,0,.889,0,.044,.016,4802890,.043,16,de,"alloy");xe(We,0,.902,0,.043,.012,13486269,.038,16,Lv,"alloy");function Bm(){let i=Array(64).fill(0);return i[27]=i[36]=-1,i[28]=i[35]=1,i}function Qu(i,e){let t=new Map;for(let n=0;n<64;n++)if(!i[n]){let r=[];for(let s=-1;s<=1;s++)for(let a=-1;a<=1;a++){if(a===0&&s===0)continue;let o=n%8+a,l=(n>>3)+s,c=[];for(;o>=0&&o<8&&l>=0&&l<8;){let h=o+l*8;if(i[h]!==-e){i[h]===e&&r.push(...c);break}c.push(h),o+=a,l+=s}}r.length&&t.set(n,r)}return t}function km(i,e,t,n){let r=i.slice();r[e]=n;for(let s of t)r[s]=n;return r}var Ys=i=>[i.filter(e=>e===1).length,i.filter(e=>e===-1).length],Vm=i=>[0,7,56,63].includes(i);function Iv(i,e,t=0,n=Math.random){let r=-1/0,s;for(let[a,o]of e){let l=a%8===0||a%8===7||a<8||a>=56,c=o.length*.36+(Vm(a)?3:l?.75:0)+n()*(5+t*2);t>0&&(c+=Qu(km(i,a,o,-1),1).size*Math.min(1.5,t*.5)),c>r&&(r=c,s=a)}return s}var Ue,qr,Si,ec,tc,eo=!1;function ed(){if(!window.AudioContext)return;if(Ue){Ue.state==="suspended"&&Ue.resume();return}Ue=new AudioContext,qr=Ue.createGain(),qr.gain.value=.58,qr.connect(Ue.destination),Si=Ue.createGain(),Si.connect(qr),ec=Ue.createGain(),ec.connect(Si),s2(),tc=Ue.createBuffer(1,Ue.sampleRate*4,Ue.sampleRate);let i=tc.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;for(let[e,t]of[[220,.19],[580,.026],[1100,.012]]){let n=Ue.createBufferSource(),r=Ue.createBiquadFilter(),s=Ue.createGain();n.buffer=tc,n.loop=!0,r.type="lowpass",r.frequency.value=e,r.Q.value=1.3,s.gain.value=t,n.connect(r).connect(s).connect(ec),n.start();let a=Ue.createOscillator(),o=Ue.createGain();a.frequency.value=.067+Math.random()*.06,o.gain.value=e*.45,a.connect(o).connect(r.frequency),a.start()}for(let e of[48,48.2,72.4]){let t=Ue.createOscillator(),n=Ue.createGain();t.frequency.value=e,n.gain.value=.012,t.connect(n).connect(ec),t.start()}}function Uv(){return ed(),eo=!eo,qr&&qr.gain.setTargetAtTime(eo?0:.58,Ue.currentTime,.015),eo}function Xe(i,e,t,n=0,r=i){if(!Ue)return;let s=Ue.currentTime+n,a=Ue.createOscillator(),o=Ue.createGain();a.frequency.setValueAtTime(i,s),a.frequency.exponentialRampToValueAtTime(r,s+e),o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(t,s+.004),o.gain.exponentialRampToValueAtTime(1e-4,s+e),a.connect(o).connect(Si),a.start(s),a.stop(s+e+.01)}function wi(i=!1,e=0){let t=i?.44:1;Xe(755,.068,t*.28,e,453),Xe(235,.108,.23*t,e,182),Xe(1481,.043,.145*t,e),Xe(3481,.019,.07*t,e)}function Hn(i=0){Xe(122,.36,.36,i,62),Xe(219,.18,.13,i,150),Xe(650,.035,.08,i)}function Zr(){for(let i=0;i<25;i++)Xe(154+24*Math.sin(i/6),.1,.052+Math.random()*.04,i*.034,224);Hn(.83)}function Wm(){Xe(591,3,.07),Xe(1183,2.2,.034),Xe(1567,2,.022,.08),Xe(790,3,.04,.58)}var Hm,Gm,Zs;function s2(){let i=e=>fetch(new URL(e,import.meta.url)).then(t=>t.arrayBuffer()).then(t=>Ue.decodeAudioData(t));i("./after.mp3").then(e=>{Hm=e}).catch(()=>{}),i("./valley.mp3").then(e=>{Gm=e}).catch(()=>{})}function Dv(){if(!Ue||(Si.gain.setTargetAtTime(0,Ue.currentTime,.1),eo||!Gm))return!1;let i=Ue.createBufferSource(),e=Ue.createGain();return i.buffer=Gm,i.connect(e).connect(qr),Zs={source:i,level:e},i.onended=()=>{i.disconnect(),e.disconnect(),Zs?.source===i&&(Zs=null)},Ue.state==="suspended"&&Ue.resume().catch(()=>{}),i.start(),!0}function Nv(){Ue&&(Zs&&(Zs.level.gain.setTargetAtTime(0,Ue.currentTime,.023),Zs.source.stop(Ue.currentTime+.15),Zs=null),Si.gain.setTargetAtTime(1,Ue.currentTime,.032))}function Ov(i){if(Si&&Si.gain.setValueAtTime(0,Ue.currentTime),!Ue||eo||!Hm){setTimeout(i,500);return}let e=Ue.createBufferSource();e.buffer=Hm,e.connect(qr);let t=!1;function n(){t||(t=!0,clearTimeout(r),e.disconnect(),i())}e.onended=n;let r=setTimeout(n,2e4);Ue.state!=="running"&&Ue.resume().catch(n),e.start()}function cr(){Xe(578,.71,.184,0,586),Xe(1754,.43,.09,.011,1734),Xe(3121,.27,.057),Xe(407,.46,.128,.105,412)}function Yr(i=1){Xe(82,.32,.32,0,36),Xe(68,.31,.18,.145/i,37)}function zv(i){Xe([55,55,58.27,51.91][i%4],1.9,.086,0,54),Xe([220,233,196,207][i%4],.86,.021,.08,215)}function Fv(i){Zr();for(let e=0;e<5;e++)Hn(1.25+e*.48);for(let e=0;e<6;e++)Xe(114,.36,.18,4+e*.16,86);setTimeout(i,6500)}function td(i){let e=(i?97:138)*(1+Math.random()*.06);Xe(e,.185,i?.25:.16,0,e*.52),Xe(i?355:243,.081,.08,.017,155),i&&Xe(937,.072,.041,.046,819)}function Vn(i,e,t,n,r=0){if(!Ue)return;let s=Ue.currentTime+r,a=Ue.createBufferSource(),o=Ue.createBiquadFilter(),l=Ue.createGain();a.buffer=tc,o.type="lowpass",o.frequency.setValueAtTime(i,s),o.frequency.exponentialRampToValueAtTime(e,s+t),l.gain.setValueAtTime(n,s),l.gain.exponentialRampToValueAtTime(1e-4,s+t),a.connect(o).connect(l).connect(Si),a.start(s,0,t)}function Bv(){Vn(1250,210,.64,.26),Xe(181,.43,.093,0,109),Hn(.38)}function kv(){Xe(1540,.115,.14,0,1130),Xe(415,.19,.18,.063,254),Vn(4100,730,.16,.13,.05)}function nd(){Vn(6700,340,.54,.85),Vn(2050,170,1.2,.37,.046),Xe(163,.57,.58,0,37),Vn(1210,420,.68,.12,.17),Xe(3240,1.35,.033,.053,3090)}function to(i=!1){for(let e of[.06,.295]){let t=e>.1?1.21:1;Vn(i?940:560,i?260:1560,.135,.22,e),Xe(370*t,.064,.125,e,i?181:640),Vn(4200,670,.14,.38,e+.094),Xe(133*t,.208,.36,e+.094,65),Xe(1100*t,.092,.14,e+.104,676),Xe(633*t,.061,.063,e+.138,390)}}function Xm(){Vn(510,1180,.23,.13)}function Vv(){Vn(1870,141,.26,.48),Xe(154,.28,.48,0,46),Xe(386,.05,.145,0,140)}function id(){Vn(5350,1540,.06,.25),Xe(1670,.058,.17,0,940),Xe(670,.087,.15,.034,380)}function Hv(){Vn(2830,136,.27,.58),Xe(159,.41,.52,0,39),Xe(932,.29,.11,.012,884),Vn(860,155,.64,.23,.048),Xe(2044,.66,.045,.024,2036)}function Gv(i,e){if(!Ue)return()=>{};let t=Ue.createBufferSource(),n=Ue.createBiquadFilter(),r=Ue.createGain(),s=Ue.createStereoPanner?.();t.buffer=tc,t.loop=!0,n.type="bandpass",n.Q.value=1.72,r.gain.value=0,t.connect(n).connect(r),s?r.connect(s).connect(Si):r.connect(Si),t.start();let a=(l,c,h)=>Math.min(1,Math.max(0,(l-c)/(h-c))),o=-1;return l=>{let c=Ue.currentTime,h=l>=i,u=m=>o<m&&l>=m,d=1-a(l,0,.54)+a(l,i+.73,e),p=a(l,.21,i-.21),f=1-a(l,i,e-.46),g=h?.105*f*f:.19*p*p*(1-a(l,i-.23,i-.14));ec.gain.setTargetAtTime(d,c,.018),r.gain.cancelScheduledValues(c),r.gain.setTargetAtTime(g,c,.014),r.gain.setTargetAtTime(0,c+.13,.035),n.frequency.setTargetAtTime(h?240+3050*f*f:146+1580*p**3,c,.023),s&&s.pan.setTargetAtTime(h?.58*f:-.58*(1-p),c,.025),(u(.08)||u(.94))&&Yr(.88),u(i)&&(wi(),Xe(107,.72,.33,0,37),Xe(1507,1.28,.042,.03,1444),Vn(3900,290,.29,.17,.023)),(u(i+.57)||u(i+1.22))&&Yr(1.28),u(e)&&t.stop(c+.05),o=l}}var rd=[-2.16,-1.65,2.16,2.34],jm=[[[-1.1,-.76,1.1,.76],[-.45,-1.26,.45,1.28],[1.38,-2,2.6,-.55],[-2.6,-.8,-1.86,1.59]],[[-1.22,-.38,.46,.58],[-2.6,-2,-1.68,1.32],[.67,-2,2.6,-1.24]],[[-.72,-.67,.72,1.28],[1.57,-2,2.6,1.71],[-2.6,-2,-.78,-1.15]],[[-.65,-.89,.33,.45],[.26,.16,1.12,.88],[-2.6,-2,-1.56,1.09]],[[-.6,-.46,1.17,.54],[-2.6,-2,-.91,-1.18],[1.46,1.53,2.6,3]]],zi=[[],[],[],[],[]];function nc(i,e,t,n,r,s){let a={x:e,z:t,to:n},o={x:r,z:s,to:i};a.other=o,o.other=a,zi[i].push(a),zi[n].push(o)}nc(0,-2.35,2.02,1,2.35,2.02);nc(0,2.35,2.02,2,-2.35,2.02);nc(1,-.49,-1.92,3,-.49,2.57);nc(2,.41,-1.92,4,.41,2.57);nc(3,2.35,-1.16,4,-2.35,1.75);var no=[null,null,{x:1.49,z:.37,id:"gun",name:"引き出し"},null,{x:1.84,z:1.42,id:"aid",name:"救急箱"}],Wv={x:0,z:2.57},rt=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function io(i){let e=i.other;return{x:e.x*.78,z:e.z<-1.8?-1.32:e.z>2.45?2:e.z}}function hr(i,e,t){return e>=rd[0]&&e<=rd[2]&&t>=rd[1]&&t<=rd[3]&&!jm[i].some(([n,r,s,a])=>e>n&&e<s&&t>r&&t<a)}function ur(i,e,t,n){let r=Math.max(1,Math.ceil(Math.hypot(t,n)/.06));for(let s=0;s<r;s++)hr(i,e.x+t/r,e.z)&&(e.x+=t/r),hr(i,e.x,e.z+n/r)&&(e.z+=n/r)}function Jr(i,e,t){for(let[n,r,s,a]of jm[i]){let o=0,l=1;for(let[c,h,u,d]of[[e.x,t.x,n,s],[e.z,t.z,r,a]]){if(c===h){(c<=u||c>=d)&&(o=2);continue}let p=(u-c)/(h-c),f=(d-c)/(h-c);o=Math.max(o,Math.min(p,f)),l=Math.min(l,Math.max(p,f))}if(l>o+1e-6)return!1}return!0}var a2=jm.map((i,e)=>i.flatMap(([t,n,r,s])=>[t-.04,r+.04].flatMap(a=>[n-.04,s+.04].map(o=>({x:a,z:o})))).filter(t=>hr(e,t.x,t.z)));function Xv(i,e,t){if(Jr(i,e,t))return t;let n=[e,...a2[i],t],r=n.length,s=n.map(()=>1/0),a=[],o=[];s[0]=0;for(let l=0;l<r;l++){let c=-1;for(let h=0;h<r;h++)!o[h]&&(c<0||s[h]<s[c])&&(c=h);if(c===r-1)return a[c]||e;o[c]=!0;for(let h=1;h<r;h++){if(o[h])continue;let u=s[c]+rt(n[c],n[h]);u<s[h]&&Jr(i,n[c],n[h])&&(s[h]=u,a[h]=a[c]||n[h])}}return e}var Jt=Math.PI;function Jm(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function ro(i,e,t,n,r,s){i.fillStyle=s,i.beginPath(),i.ellipse(e,t,n,r,0,0,2*Jt),i.fill()}function Kr(i,e,...t){i.fillStyle=e,i.beginPath();for(let n=0;n<t.length;n+=2)i.lineTo(t[n],t[n+1]);i.fill()}function o2(i,e,t){for(let n=-224;n<294;n+=19)for(let r=-260-t()*138;r<260;){let s=99+Math.floor(t()*119);i.fillStyle=["#a77959","#b88c65","#856450","#906d55"][e],i.fillRect(r,n,s,19),i.fillStyle="rgba(42,28,21,"+t()*.29+")",i.fillRect(r,n,s,19);for(let l=0;l<92;l++)i.fillStyle=t()<.6?"#150b0b32":"#ffdeb332",i.fillRect(r+t()*(s-39),n+t()*18,2+t()*37,t()*1.45);let a=r+t()*s,o=n+4+t()*10;ro(i,a,o,13,2.7,"#4f342733"),ro(i,a,o,5,1.8,"#34191692"),i.strokeStyle="#150e0ebc",i.strokeRect(r,n,s,19),i.fillStyle="#ffdb9a6a",i.fillRect(r+2,n+1,s-2,1);for(let l of[4,14])for(let c of[4,s-4])ro(i,r+c,n+l,1,.85,"#211916");r+=s}}function jv(i,e,t,n,r,s){i.save(),i.translate(e,t),i.rotate(s),i.fillStyle="#2a1d1b",i.fillRect(-n/2-2,-r/2,n+4,r+3);for(let o=0;o<n;o+=3)i.fillStyle=o%2?"#a58b64":"#694d38",i.fillRect(o-n/2,-r/2-4,1.6,r+8);i.fillStyle="#803831",i.fillRect(-n/2,-r/2,n,r);for(let o of[2,6,15,18])i.strokeStyle=o%2?"#2e3336":"#c79964",i.strokeRect(-n/2+o,-r/2+o,n-o*2,r-o*2);function a(o,l,c,h,u){Kr(i,u,o-c,l,o,l-h,o+c,l,o,l+h)}for(let o of[-1,1]){for(let l=-r/2+12;l<r/2-8;l+=12)a((n/2-10)*o,l,4,5,"#be9462");for(let l=-n/2+12;l<n/2-8;l+=12)a(l,(r/2-10)*o,5,4,"#d4b077")}for(let o=-r/2+35;o<r/2-25;o+=28)for(let l=-n/2+32;l<n/2-26;l+=24)a(l,o,11,13,"#582825"),a(l,o,9,11,"#ad7252"),a(l,o,7,8,"#733233"),a(l,o,3,4,"#493436");for(let o of[.78,.7,.63,.56,.42,.29])a(0,0,o*n*.42,o*r*.49,o*100%2?"#754338":"#3a3731");i.fillStyle="#2b181743";for(let o=0;o<r;o+=2)i.fillRect(-n/2,o-r/2,n,1);i.restore()}function l2(i,e,t){let n=e===1,r=n?34:86;for(let s=-6;s<=9;s++)for(let a=-8;a<=8;a++){let o=a*r-17,l=s*r-17;if(i.fillStyle=n?(a+s)%2?"#485d58":"#bab09a":"#797973",i.fillRect(o,l,r,r),i.fillStyle="rgba(40,31,26,"+t()*.3+")",i.fillRect(o,l,r,r),i.strokeStyle="#191716bf",i.strokeRect(o,l,r,r),i.strokeStyle="#ddd7b352",i.strokeRect(o+1.5,l+1.5,r-3,r-3),n){Kr(i,"#382d27",o-4,l,o,l-4,o+4,l,o,l+4);for(let c=0;c<6;c++)ro(i,o+t()*r,l+t()*2,1+t()*5,1+t()*2,"#30261f57")}}for(let s=0;s<(n?7:22);s++){let a=t()*470-235,o=t()*445-187;i.beginPath(),i.moveTo(a,o);for(let l=0;l<19;l++)a+=t()*13-5,o+=t()*10-1,i.lineTo(a,o);i.strokeStyle="#1d1b195e",i.stroke()}}var c2=[[[0,0,174,111],[0,-80,49,47],[0,85,49,47],[-232,43,53,222],[200,-112,62,62]],[[-37,10,123,52],[-209,-31,61,296],[151,-171,147,53]],[[0,31,105,156],[210,37,58,239],[-146,-167,92,56]],[[-17,-21,58,58],[66,52,58,58],[-205,-50,62,252],[-12,-180,288,56]],[[27,0,141,61],[-166,-161,120,54],[195,200,60,60]]];function h2(i,e){for(let[t,n,r,s]of c2[e]){let a=[-.59,-.39,.41,.35,-.42][e],o=a*Math.min(r,s),l=Math.abs(o)*1.2;i.save(),i.translate(t,n);for(let h=15;h>0;h-=3)i.fillStyle="#090a0da0",i.globalAlpha=.25,i.fillRect(-r/2-h,-s/2-h,r+2*h,s+2*h);i.globalAlpha=1;let c=Math.sign(o)*r/2;if(Kr(i,"#080a0f7f",c,-s/2,c+o,-s/2+l,c+o,s/2+l,-c+o,s/2+l,-c,s/2,c,s/2),e===0&&t===0)for(let h of[-1,1])for(let u of[-1,1]){let d=(r/2-6)*h,p=(s/2-5)*u;Kr(i,"#110e11b5",d-5,p,d+5,p,d+o+4,p+l,d+o-4,p+l)}i.restore()}}function u2(i){let e=Jm(713+i);return lt(520,505,(t,n,r)=>{t.translate(260,215),i===4||i===1?l2(t,i,e):o2(t,i,e),i||jv(t,-2,8,222,267,-.025),i===2&&jv(t,109,39,73,201,.04);for(let o=0;o<95;o++){let l=e()*520-260,c=e()*505-215;for(let h=0;h<8;h++)ro(t,l+e()*24,c+e()*20,2+e()*15,e()*9,i===4?"#140e0b24":"#21140f13")}for(let o=0;o<2400;o++)t.fillStyle=e()<.52?"#1f120c72":"#ffdda549",t.fillRect(e()*520-260,e()*505-215,1+e()*(i===3?9:3),1.4);if(i===4){for(let o of[-137,151]){t.fillStyle="#403c36",t.fillRect(o-18,-96,36,36),t.fillStyle="#171715";for(let l=0;l<7;l++)t.fillRect(o-14,-92+4*l,28,2.8)}t.fillStyle="#b29342";for(let o of[-70,119])for(let l=-45;l<64;l+=18)t.fillRect(o,l,4,11)}if(i===3){t.fillStyle="#a99168";for(let o of[-144,127])t.fillRect(o,-205,4,432);t.fillRect(-143,227,274,4)}h2(t,i);let s=t.getImageData(0,0,n,r),a=s.data;for(let o=0,l=0;o<a.length;o+=4,l++){let v=function(y,w,b){return 1/(1+((y-c)**2+(w-h)**2)/(b*b))},c=l%n-260,h=Math.floor(l/n)-215,u=Math.min(249-Math.abs(c),h+201,277-h),d=.27+.73*ae(u/58),p=Math.sin(c*.073+Math.sin(h*.11)*2)+Math.sin(c*.037+h*.042)+Math.cos(h*.14+c*.064),f=(e()-.5)*.36+.042*p,g=0,m=0;if(i<3){let y=c-[62,138,-139][i]+(h+205)*[.55,.49,-.56][i],w=i?79:65,b=i?180:241,S=ae((w*(i?1:2)-Math.abs(y))/9),C=ae(Math.min(h+106,b-106-h)/12),F=Math.abs(y-Math.round(y/w)*w),O=S*C*(.13+.87*ae((F-2)/5)*ae((Math.abs(h+106-b/2)-3)/6));m=.17+.28*ae((135-h)/310)+O*(1.12+.06*p)}i||(g=1.36*v(167,-68,79)+.54*v(27,24,122)),i===1&&(g=.81*v(-152,-30,106)),i===2&&(g=1.27*v(196,31,86),m+=.47*v(-74,237,81)),i===3&&(g=1.23*v(-91,-116,117),m=.15+.82*v(207,-106,87)),i===4&&(g=1.7*v(117,-166,95),m=.32+.94*v(-94,145,148));let x=.23+f*.35,_=d*(1+f);a[o]*=_*(x+.91*g+.29*m),a[o+1]*=_*(x+g*(i===4?.16:.57)+m*.63),a[o+2]*=_*(x+g*(i===4?.046:.26)+m*.96)}t.putImageData(s,0,0);for(let o of zi[i]){t.save(),t.translate(o.x*100,o.z*100),t.rotate(o.z>2.5?Jt:Math.abs(o.x)>2?-Math.sign(o.x)*Jt/2:0);let l=t.createLinearGradient(0,0,0,54);l.addColorStop(0,"#ffd18a70"),l.addColorStop(1,"#e6aa4300"),Kr(t,l,-36,0,36,0,51,54,-51,54),t.restore()}})}function Kv(i,e){xt(i,0,.001,.375,5.2,5.05,u2(e),16777215,"out",20,20).rotation.x=-Jt/2,f2(i,e)}function so(i,e,t){return lt(i,e,(n,r,s)=>{let a=Jm(r+43*s);t(n,r,s);let o=n.getImageData(0,0,r,s),l=o.data;for(let c=0;c<l.length;c+=4){let h=a()<.04?.48:.83+.28*a();for(let u=0;u<3;u++)l[c+u]*=h}n.putImageData(o,0,0)})}var qv=3618614,ad=12421457,Yv=so(128,128,(i,e,t)=>{i.fillStyle="#4a687b",i.fillRect(0,0,e,t);for(let n=0;n<128;n+=27)i.fillStyle="#1b28336b",i.fillRect(n,0,9,t),i.fillRect(0,n,e,9),i.fillStyle="#b09978",i.fillRect(n+4,0,1,t),i.fillRect(0,n+4,e,1);for(let n=0;n<128;n++){let r=ae(.42*Math.sin(.3*n)+.23*Math.sin(.62*n)+.13);i.fillStyle="rgba(12,16,30,"+r+")",i.fillRect(n,0,1,t)}}),sd=so(112,56,(i,e,t)=>{i.fillStyle="#ccb991",i.fillRect(0,0,e,t),i.fillStyle="#42352a",i.font="bold 19px serif",i.fillText("N° 071",8,22);for(let n=10;n<105;n+=4)i.fillRect(n,32,n%3+1,15);i.fillStyle="#8c3225",i.fillRect(82,5,21,21)}),qm=so(152,56,(i,e,t)=>{i.fillStyle="#d5c494",i.fillRect(0,0,e,t),i.fillStyle="#151718",i.fillRect(3,3,e-6,t-6),i.fillStyle="#aa3c22",i.fillRect(7,7,138,25),i.fillStyle="#fbf1c9",i.textAlign="center",i.font="bold 23px sans-serif",i.fillText("DANGER",76,28),i.font="bold 14px sans-serif",i.fillText("HIGH VOLTAGE",76,48)}),d2=so(128,24,(i,e,t)=>{i.fillStyle="#cca446",i.fillRect(0,0,e,t);for(let n=-1;n<5;n++)Kr(i,"#282825",32*n,0,32*n+16,0,32*n,24,32*n-16,24)});function Ym(i,e,t,n,r=!1){let s=Ie(i,e,t,n);e<-2&&(s.rotation.y=Jt/2),Ge(s,[0,.19,-.18],[0,.19,0],.032,.032,qv);for(let a of[-1,1])xe(s,0,.148*a,0,.109,.065,qv,a>0?.073:.106);xe(s,0,0,0,.071,.231,r?16729121:16769437,.079,8,void 0,"lit");for(let a of[-.085,-.036,.036,.085])Ge(s,[a,-.13,.075],[a,.13,.075],.008,.008,mt);xe(s,0,.048,0,.118,.014,mt)}function Zv(i,e,t){let n=so(64,128,(a,o,l)=>{a.fillStyle="#996957",a.fillRect(0,0,o,l);for(let c=0;c<o;c++)a.fillStyle="rgba(0,0,0,"+(.33+.32*Math.sin(c*.5))+")",a.fillRect(c,0,1,l);for(let c of[111,114,119])a.fillStyle="#c99c71",a.fillRect(0,c,64,2)}),r=xt(i,e,1.54,-1.84,.39,1.52,n,16777215,"cloth",12,7),s=r.geometry.attributes.position;for(let a=0;a<s.count;a++){let o=s.getX(a),l=s.getY(a),c=1-.59*Math.exp(-((l+.31)**2)/.1);s.setXYZ(a,c*o+t*(1-c)*.24,l+.021*Math.cos(o*40),.047*Math.sin(o*47)+.1*l*l)}r.geometry.computeVertexNormals(),Ge(i,[e+t*.16,1.24,-1.741],[e-.013*t,1.25,-1.75],.02,.02,ad)}function Jv(i,e,t=.012){for(let n=1;n<e.length;n++)Ge(i,e[n-1],e[n],t,t,2499878,de,"wood",5)}function Zm(i,e,t,n,r,s,a,o=0){let l=St(i,new Re.TorusGeometry(r,s,5,14),a,e,t,n,de);return l.rotation.x=o,l}function p2(i){xe(i,2.1,.951,.39,.116,.055,mt),xe(i,2.1,1.08,.39,.04,.23,ad,.019),xe(i,2.1,1.248,.39,.167,.221,16760681,.094,10,de,"lit");for(let[e,t]of[[1.14,.17],[1.35,.105]])xe(i,2.1,e,.39,t,.019,8668969);xe(i,2.1,1.362,.39,.027,.044,ad)}function f2(i,e){if(e===0){for(let n of[.27,.56,.75])Zm(i,2,n,-1.13,.344,.015,7827812,Jt/2);Ge(i,[1.93,.51,-.82],[2.094,.51,-.782],.021,.021,ad);for(let n=0;n<5;n++){let r=2.08+.12*(n%3),s=.08+.13*(n>2),a=-.64;Ge(i,[r,s,a-.25],[r,s,a+.07],.071,.071,7684909),xe(i,r,s,a+.074,.06,.009,13211749).rotation.x=Jt/2}let t=lt(380,62,(n,r,s)=>{let a=Jm(435);for(let o=0;o<380;o++){let l=4+5*a()+5*Math.sin(o*.086)+Math.pow(Math.cos(o*Jt/95),18)*43*a();n.fillStyle=a()>.42?"#c1d3d4":"#a3b3af",n.fillRect(o,s-l,1,l),a()<.46&&n.fillRect(o,s-l-a()*16,1,2)}});xt(i,.62,1.054,-2.121,2.63,.39,t,16777215,"out",12,2),Zv(i,1.889,1),Ge(i,[-.78,2.32,-1.84],[2.08,2.32,-1.84],.022,.022,mt);for(let n=0;n<3;n++){let r=-.502+n*.11;xe(i,r,.983,-1.872,.039,.084,5786681),xe(i,r,1.041,-1.872,.027,.033,12298617)}}if(e===1){Ym(i,-2.16,1.66,-.51);let t=Ie(i,-2.29,0,.49);t.rotation.y=Jt/2,Ce(t,0,1.97,0,1.45,.078,.31),Ge(t,[-.69,1.89,.17],[.69,1.89,.17],.019,.019,mt);for(let n=0;n<4;n++){let r=-.561+n*.368;Ge(t,[r,1.89,.176],[r,1.48,.176],.022,.022,7430993),xe(t,r,1.47,.19,.147,.067,6644829,.149,12).rotation.x=Jt/2,xe(t,r,1.47,.224,.12,.009,3421748,.12,12).rotation.x=Jt/2,xe(t,r,2.12,.04,.087,.23,n%2?9476216:12297601),xe(t,r,2.235,.04,.089,.047,mt)}for(let n=0;n<3;n++){let r=[-1.45,-.708,.776][n];xe(i,-2.1,1.043,r,.207,.029,10525325,.13,10),xe(i,-2.1,1.084,r,.039,.057,mt),Ge(i,[-2.1,.99,r],[-1.75,1.03,r+.08],.028,.02,2369574)}Fe(i,1.51,.812,-1.71,1.52,.038,.57,11184288,de),Fe(i,1.51,.835,-1.67,.71,.014,.386,2702653,de);for(let n of[[[1.51,.83,-1.9],[1.51,1.15,-1.9]],[[1.51,1.15,-1.9],[1.51,1.15,-1.69]],[[1.51,1.15,-1.69],[1.51,1.11,-1.69]]])Ge(i,...n,.022,.022,mt,de,"alloy");for(let n=0;n<2;n++)xe(i,.88+n*.16,.92,-1.71,.072,.18,13418908)}if(e===2){p2(i);for(let s of[-1,1])Zv(i,-1.39+s*.713,s);Ge(i,[-2.29,2.304,-1.836],[-.5,2.304,-1.836],.018,.018,mt);let t=xt(i,0,.679,.68,1.27,1.18,Yv,13424857,"cloth",20,16);t.rotation.x=-Jt/2;let n=t.geometry.attributes.position;for(let s=0;s<n.count;s++){let a=n.getX(s),o=n.getY(s),l=Math.max(0,Math.abs(a)-.503,-o-.41);n.setXYZ(s,ae(a,-.535,.535),Math.max(-.44,o)+a*.047,.014*Math.sin(a*20+o*6)+.011*Math.cos(a*38-o*3)-l*1.53)}t.geometry.computeVertexNormals(),Fe(i,0,.706,.113,1.041,.061,.14,10921113,Yv,"cloth").rotation.y=.04;for(let s=0;s<4;s++)Fe(i,-1.22,.79+s*.012,-1.64,.269,.006,.29,13219734,de).rotation.y=s*.11;let r=Ie(i,2.323,1.73,.01);r.rotation.y=-Jt/2,Ce(r,0,0,0,.88,.71,.074),xt(r,0,0,.04,.78,.61,m2,14076334)}if(e===3){Ym(i,-1.01,1.46,-1.38),Jv(i,[[-2.26,2.53,-1.72],[-1.92,2.17,-1.63],[-1.48,2.09,-1.55],[-1.01,2.25,-1.38],[-1.01,1.66,-1.38]]);for(let t=0;t<4;t++){xt(i,-1.22+.76*t,.24+.56*(2-t%3),-1.488,.212,.105,sd,16777215);let n=xt(i,-2.05,.321,-1.44+t*.636,.24,.12,sd);n.rotation.y=Jt/2,n.position.x=-1.713}xt(i,-.17,.883,.114,.26,.13,sd),xt(i,.66,.597,.523,.23,.115,sd).rotation.x=-Jt/2;for(let t=0;t<3;t++)xe(i,-2.02,.78,.12+t*.226,.111,.32,11357490),xe(i,-2.02,.94,.12+t*.226,.115,.025,mt);for(let t=0;t<4;t++)Zm(i,-2.04,.671,-.74,.218+.02*t,.019,3749426,Jt/2+t*.04)}if(e===4){Ym(i,1.17,1.33,-1.78,!0);for(let n=0;n<3;n++){let r=-1.18+n*.215;xe(i,r,1.41,-1.88,.064,2.82,n===1?9002050:6581097);for(let s of[.61,1.35,2.16])xe(i,r,s,-1.88,.082,.076,8943206)}Zm(i,-.956,1.23,-1.672,.193,.027,11417127);for(let n of[0,Jt/2])Fe(i,-.956,1.23,-1.672,.04,.38,.037,9511959).rotation.z=n;Jv(i,[[2.275,2.58,-1.91],[2.06,2.06,-1.88],[1.61,1.982,-1.83],[1.17,1.921,-1.78],[1.17,1.51,-1.78]],.023);for(let n of[-1.96,-1.34])xe(i,n,.94,-1.61,.273,.03,7558470),xe(i,n+.14,.966,-1.63,.05,.027,mt),xt(i,n,.641,-1.33,.25,.101,qm);xt(i,.52,.704,.066,.75,.132,d2).rotation.x=-Jt/2,xt(i,-.19,.416,.302,.347,.156,qm);for(let n of[-.158,.274])Ge(i,[-.35,.73,n],[.9,.73,n],.018,.018,mt);let t=Ie(i,2.24,1.21,-.19);t.rotation.y=-Jt/2,Fe(t,0,0,0,.92,1.22,.23,7964542,de),xt(t,0,.28,.122,.67,.23,qm);for(let n=0;n<5;n++)Fe(t,-.312+n*.156,-.211,.133,.11,.313,.082,3488824),Fe(t,-.312+n*.156,-.116,.19,.088,.089,.112,n?mt:14704184)}}var m2=so(112,84,(i,e,t)=>{i.fillStyle="#b79c76",i.fillRect(0,0,e,t),ro(i,74,29,10,10,"#ead292"),Kr(i,"#645748",0,32,15,17,52,48,65,39,71,44,101,15,112,22,112,84,0,84),Kr(i,"#242e2d",0,49,20,33,48,59,68,54,88,63,112,42,112,84,0,84)});var g2=bt.children.filter(i=>i!==Be),rc=[Be],cd=[],ao=Math.PI,v2=Be.children.filter(i=>i.userData.roof||i.position.z>=2.58||i.position.y>1.84&&i.position.x>1.96&&i.position.z<-.9),$v=5462874,Km=11637106,od=lt(112,56,(i,e,t)=>{i.fillStyle="#92958e",i.fillRect(0,0,e,t),bi(i,e,t,79),i.strokeStyle="#504b43",i.strokeRect(0,0,e,t)}),oo;function ld(i,e,t,n,r,s,a,o=!1){Ce(i,e,t,n,r,s,a,Km);for(let l=0;l<3;l++){let c=t+(l-1)*s/3,h=i;if(o&&l===2){h=oo=Ie(i),oo.userData.foreground=!0,Fe(h,e,.65,n,r-.082,.032,a-.04,7886663,qs[3]),Fe(h,e,.669,n,r-.11,.008,a-.065,3816759,de,"cloth");for(let u of[-1,1])Ce(h,e+u*(r/2-.052),.706,n,.025,.142,a-.022,Km)}Fe(h,e,c,n+a/2,r-.045,s/3-.022,.032,8941652,qs[1]),Fe(h,e,c,n+a/2+.04,.16,.031,.06,15315564,de)}}function Qv(i,e,t,n,r){xe(i,e,t+.104,n,.065,.208,r),xe(i,e,t+.24,n,.065,.07,r,.022),xe(i,e,t+.302,n,.022,.06,r),xe(i,e,t+.119,n,.067,.07,14602671)}function ic(i,e,t,n,r){Ce(i,e,t+r/2,n,r,r,r,Km);for(let s of[-1,1])Ce(i,e,t+r*(.5+s*.4),n,r+.04,.073,r+.04,7956831),Ce(i,e+s*.38*r,t+r/2,n,.06,r+.02,r+.03,11705461)}for(let i=1;i<=4;i++){let e=Ie(bt);e.visible=!1,rc.push(e);for(let t=0;t<23;t++){let n=-2.04+t*.219;Ce(e,0,2.93,n,5.2,.1,.22).userData.roof=!0}for(let t=0;t<14;t++){let n=.105+t*.21;for(let r=0;r<4;r++){let s=Ie(e,0,n,.34);if(s.rotation.y=r*ao/2,r===2&&(s.userData.roof=!0),i===4)for(let a=0;a<8;a++)Fe(s,(a-3.5)*.654,0,-2.46,.65,.209,.15,12436685,od);else Ce(s,0,0,-2.46,5.2,.209,.15,i===2?9994356:11117971)}}for(let t of[-2.36,2.36])for(let n of[-1.93,2.6])Ce(e,t,1.44,n,.18,2.88,.18);if(i<3){let t=Ie(e,i===1?1.38:-1.39,1.65,-2);xt(t,0,0,.02,1.59,1.13,$l,12376042,"out");for(let n of[-.8,0,.8])Ce(t,n,0,.045,.08,1.26,.1);for(let n of[-.57,0,.57])Ce(t,0,n,.049,1.67,.065,.11)}if(i===1){for(let t=0;t<4;t++){let n=Ie(e,-2.1,0,-1.45+t*.742);if(n.rotation.y=ao/2,ld(n,0,.43,0,.73,.84,.52),Fe(n,0,.88,0,.753,.08,.55,14340526,od),t===2)for(let r=-1;r<=1;r++)Qv(n,.18*r,.93,0,8952192);else xe(n,0,.975,0,.195,.104,$v)}ld(e,1.51,.401,-1.71,1.48,.8,.52),Ce(e,-.37,.4,.1,1.21,.78,.48),Fe(e,-.37,.8,.1,1.3,.08,.55,13158850,od);for(let t=0;t<4;t++)xe(e,-.69,.85+.023*t,.143,.156,.026,14867391,.178);for(let t=0;t<3;t++)Qv(e,-.18+.131*t,.84,.13,4610116)}if(i===2){Ce(e,0,.21,.3,1,.4,1.55),Ce(e,0,.51,-.45,1.11,.89,.09),Fe(e,0,.466,.31,1.02,.21,1.49,15656138,de,"cloth"),Fe(e,0,.581,-.162,.74,.133,.34,15653822,de,"cloth").rotation.y=.13,Fe(e,0,.555,.596,1.044,.181,.99,5401973,de,"cloth");for(let r=0;r<4;r++)Fe(e,0,.65,.85-r*.055,1.05,.013,.021,11904377);let t=Ie(e,2.1,0,.37);t.rotation.y=-ao/2;for(let r=-1;r<=1;r++)ld(t,r*.79,.46,0,.78,.92,.54,r===0);let n=Ie(e,.45,1.59,2.64);n.rotation.y=ao,n.userData.roof=!0,xt(n,0,0,.01,1.83,1.36,$l,9676471,"out");for(let r of[-.92,0,.92])Ce(n,r,0,.06,.064,1.46,.088,7559498);for(let r of[-.68,.235,.68])Ce(n,0,r,.055,1.88,.066,.096,7890001);Ce(n,0,-.71,.099,1.98,.085,.18,7559498);for(let r=0;r<2;r++)Fe(t,.76,.965+.087*r,0,.5,.083,.35,r?6383451:9074533,de,"cloth").rotation.y=.09-r*.14;xe(t,-.78,.994,.09,.071,.14,12828086,.077,10,de),xe(t,-.78,1.067,.09,.066,.008,2499108),St(t,new Re.TorusGeometry(.044,.011,5,9),12828086,-.704,1.01,.09,de),ld(e,-1.46,.365,-1.67,.92,.73,.56);for(let r=0;r<5;r++)Fe(e,-1.53,.76+.055*r,-1.64,.39,.05,.31,8738117,de).rotation.y=r*.12}if(i===3){for(let t of[-.17,.66]){let n=t<0?-.206:.523;ic(e,t,0,n,.58),t<0&&ic(e,t,.58,n,.55)}for(let t=0;t<4;t++)ic(e,-2.05,0,-1.45+t*.636,.61);for(let t=0;t<4;t++)for(let n=0;n<3-t%3;n++)ic(e,-1.26+t*.76,n*.56,-1.8,.56)}if(i===4){for(let t=-1;t<2;t++)for(let n=0;n<4;n++)Ge(e,[t*.16,1.56+n*.13,-1.9],[2.38,1.56+n*.13,-1.9],.043,.043,$v);for(let t of[-1.96,-1.34]){xe(e,t,.46,-1.61,.273,.92,8802617);for(let n of[.1,.46,.84])xe(e,t,n,-1.61,.286,.05,mt)}Fe(e,.27,.345,0,1.41,.69,.58,5725526,od);for(let t=0;t<7;t++)Fe(e,.05+t*.077,.4,.31,.044,.4,.05,2237729);xe(e,-.246,.766,0,.124,.146,12341039),ic(e,1.95,0,2,.58)}if(i===4){let t=cd[i]=Ie(e,1.94,.704,1.95);t.userData.foreground=!0,Fe(t,0,0,0,.39,.21,.255,15655633);for(let n of[.045,.163])Fe(t,0,.11,0,n,.012,.208-n,10944512,de,"lit")}}for(let i=0;i<5;i++){let e=rc[i];Kv(e,i);for(let t of zi[i]){let n=Math.abs(t.x)>2.3,r=t.z>2.5,s=Ie(e,n?Math.sign(t.x)*2.34:t.x,0,n?t.z:r?2.62:-1.98);s.rotation.y=n?-Math.sign(t.x)*ao/2:r?ao:0,r&&(s.userData.roof=!0);let a=t.to===4?6449258:10060914;for(let l=-2;l<=2;l++)Fe(s,l*.154,1,0,.154,2,.053,a,qs[l+2&3]);for(let l of[-1,1])Ce(s,.406*l,1.036,0,.078,2.072,.16);Ce(s,0,2.04,0,.91,.09,.17),Pt(s,.273,1,.057,.046,.048,.042,16236133,de,"alloy");let o=Fe(e,s.position.x,.018,s.position.z,.76,.027,.114,16765828,de,"lit");o.rotation.y=s.rotation.y,o.translateZ(.065)}}function Js(i,e=!1){rc.forEach((t,n)=>t.visible=n===i),g2.forEach(t=>t.visible=!e&&i===0);for(let t of v2)t.visible=!e;for(let t of rc[i].children)t.userData.roof&&(t.visible=!e);if(Pv(e),an.visible=!e,nt.hunt=e,nt.area=i,nt.power=[1,.82,.91,.92,.94][i],e){let t=[[.49,7.21,5.64],[-.8,6.93,6.06],[.81,7.03,5.98],[-.66,7.66,5.21],[.76,6.58,6.45]];fe.position.set(...t[i]),fe.lookAt(0,.48,.57),fe.fov=37,fe.updateProjectionMatrix()}}function ex(i){for(let e of rc[i].children)(e.position.z>=2.58||e.userData.roof&&e.isGroup)&&(e.visible=!0)}function tx(i){cd[i]&&(cd[i].visible=!1)}function nx(){oo.position.z=0,cd.forEach(i=>i.visible=!0)}var $m=new Image;$m.src="./daughter.png";await $m.decode();var Gn="cloth",ix=10371397,sc=(i,e,t,n)=>lt(Math.round(t*.65),Math.round(n*.65),(r,s,a)=>r.drawImage($m,i,e,t,n,0,0,s,a)),x2=sc(256,27,115,137),rx=sc(692,28,131,136),_2=sc(1172,27,112,137),y2=sc(199,143,222,413),M2=sc(1117,143,221,413);function b2(i){let e=Ie(i,0,1.425,.027);Pt(e,0,.189,-.012,.091,.064,.094,2433831,de,"cloth");let t=[[.244,.006,.006,-.011],[.233,.048,.07,-.012],[.2,.075,.092,-.009],[.162,.09,.103,-.006],[.128,.097,.106,-.006],[.093,.098,.105,-.004],[.082,.097,.1,-.003],[.059,.09,.093,0],[.036,.08,.083,.008],[.02,.056,.062,.023],[.01,.023,.032,.053],[.005,0,0,.052]];for(let n=0;n<4;n++){let r=[],s=[],a=[];t.forEach(([l,c,h,u],d)=>{for(let p=0;p<=6;p++){let f=[-72,72,139,221,288],g=(f[n]+(f[n+1]-f[n])*p/6)*Math.PI/180,m=c*Math.sin(g),v=u+h*Math.cos(g);n===0&&(v+=Math.max(0,1-Math.abs(m)/.029)*(d===5?.026:d===6?.012:d===4?.008:0)),r.push(m,l,v),s.push(ae(n%2?.36+v*2.7:.5+(n?-m:m)*4.91,.05,.95),ae(l/.244,.027,d<3?.91:.986));let x=d*7+p;d&&p&&a.push(x-8,x-1,x,x-8,x,x-7)}});let o=new Re.BufferGeometry;o.setAttribute("position",new Re.Float32BufferAttribute(r,3)),o.setAttribute("uv",new Re.Float32BufferAttribute(s,2)),o.setIndex(a),o.computeVertexNormals(),St(e,o,16777215,0,0,0,[x2,rx,_2,rx][n],"skin")}return e}function Qm(i,e){let t=Ie(i),n=Ie(t),r=Ie(n,0,.885,0),s=[],a=Pt(t,0,.009,0,.208,.006,.106,3418921),o=e?[[1.47,.095,.105,0,0],[1.393,.155,.114,0,.12],[1.35,.193,.124,0,.17],[1.208,.143,.141,.014,.37],[1.08,.135,.119,.001,.5],[.917,.201,.161,0,.71],[.75,.228,.187,.013,1]]:[[1.49,.123,.11,0,0],[1.441,.205,.128,0,.08],[1.354,.241,.139,0,.2],[1.17,.219,.168,.012,.5],[.94,.206,.152,.01,.93],[.897,.204,.156,0,1]];for(let m of[!1,!0]){let v=Ka(r,o,12,e?m?M2:y2:m?de:zm,!e&&m?4276295:16777215,Gn,!1,m);if(v.position.y=-.885,e){let x=v.geometry.attributes.uv;for(let _=0;_<x.count;_++){let y=x.getX(_)-.5;x.setX(_,.5+y*(m?-1:1)*1.12)}v.userData.tint=[1.65,1.1,1.1]}}e?(Pt(r,0,.391,-.11,.139,.165,.073,ix,de,Gn),xe(r,0,.561,0,.111,.03,14203033,.109,12,de,Gn)):xe(r,0,.602,0,.079,.135,11895138,.074,10,de,"skin");let l=e?b2(r):Ie(r);if(!e)for(let m of Pn.children){let{kind:v,tex:x,tint:_}=m.userData,y=St(l,m.geometry.clone(),16777215,0,0,0,x,v);y.userData.tint=_,y.position.copy(m.position),y.scale.copy(m.scale),y.quaternion.copy(m.quaternion)}l.position.set(0,e?.54:.598,.032);for(let m of[-1,1]){let v=e?ix:3553598,x=e?4539207:4277590,_=Ie(n,m*.096,.888,0),y=Ie(_,0,-.412,0);Ge(_,[0,0,0],[0,-.426,0],e?.082:.106,.075,x,de,Gn),Pt(y,0,0,0,.076,.074,.08,x,de,Gn),Ge(y,[0,0,0],[0,-.39,0],.077,.056,x,de,Gn);let w=Ie(y,0,-.39,0);Pt(w,0,-.015,.046,.075,.073,.138,3222311,de,Gn),xe(w,0,.048,0,.073,.106,3157289,.064,9,de,Gn);let b=Ie(r,m*(e?.175:.214),e?.429:.46,0),S=Ie(b,.044*m,-.288,0);Pt(b,0,0,0,.087,.083,.101,v,de,Gn),Ge(b,[0,0,0],[m*.044,-.288,0],.086,.065,v,de,Gn),Pt(S,0,0,0,.066,.069,.069,v,de,Gn),Ge(S,[0,0,0],[.012*m,-.239,0],.072,.054,v,de,Gn),Pt(S,.01*m,-.28,.012,.043,.078,.05,e?2631466:12683889,de,e?Gn:"skin");let C;e&&m===-1&&(C=Ie(S,-.01,-.281,.009),C.rotation.x=1.44,C.add(We),We.rotation.set(0,0,0),We.position.set(0,-.135,0),We.visible=!0),s.push({s:m,hip:_,knee:y,ankle:w,arm:b,fore:S,grip:C})}let c=0,h=0,u=0,d=0,p=0,f=0;function g(m,v,x,_,{load:y=0,cut:w=0,returning:b=!1,follow:S=0,stagger:C=0,wound:F=0,punch:O=0,draw:L=0,kick:N=0,guard:V=0,sit:W=0,reach:j=0,glance:q=0,backwards:Q=!1,collapse:Y=0,snap:ve=!1}={}){t.position.set(m.x,0,m.z),(!_||ve)&&(n.rotation.y=v,c=h=u=d=p=f=0);let _e=1-Math.exp(-_*12),$=S2(v-n.rotation.y),re=ae($*(1-Math.exp(-_*19)),-_*14,_*14);n.rotation.y+=re,a.rotation.y=n.rotation.y,f+=(ae(re/(_||1)/8,-1,1)-f)*_e,p+=(ae(q,-1,1)-p)*_e,h+=_;let oe=ae((x-1.69)/.94);d+=(oe-d)*_e,u+=(ae(x/1.05+Math.abs(re)*1.25)-u)*(1-Math.exp(-_*19));let T=1.11+.4*d,E=Math.floor(c*2);c+=(Q?-1:1)*(x*_+.084*Math.abs(re))/T;let z=Math.floor(c*2)!==E&&x>.35,X=Math.sin(c*2*Math.PI)*u,U=Math.sin(h*(e?2.3:3.1)+.5),P=y-w,B=w-S,M=.065*C+.065*j+.032*P+.088*S+.56*Y,I=.88-(.046+.029*d+.015*Math.cos(c*4*Math.PI))*u-M;n.position.y=I-.888,r.position.x=.018*X+.03*f,r.position.y=.885+.004*U,r.rotation.set(.052+.085*u+.11*d+.012*U+.12*F+.33*j-.17*P+.26*B+.46*S-.3*C+1.49*Y*Y,-.127*X+.23*p-.68*P+.16*B+.93*S+.26*C-.33*j,-.08*f+.034*X-.13*P+.16*S+.19*C-.11*F-.21*Y,"YXZ"),e||(r.rotation.y+=.4*O-.23*V+.14*L,r.rotation.x+=.22*O-.17*L-.13*N,r.position.z=.102*O),W&&(n.position.y-=.715*W,r.rotation.x+=(.145+.032*U-r.rotation.x)*W,r.rotation.z+=.079*W),l.rotation.set((e?.08:.02)-.086*u+.041*U+.27*j+.12*F-.19*C-.2*S,ae(.48*($-re)+.75*p-.57*r.rotation.y,-.91,.91),-.52*r.rotation.z),l.rotation.x-=.45*W;for(let{s:D,hip:k,knee:G,ankle:se,arm:ne,fore:ie,grip:Le}of s){let ce=((c+(D>0?.5:0))%1+1)%1,Me=.52-.115*d,De=ae((ce-Me)/(1-Me)),Ze=Math.sin(De*Math.PI)*u,Se=T*Me,Ne=(ce<Me?Se/2-T*ce:Se*(wt(De)-.5))*u-D*(.102*y+.078*C+.17*Y),Ye=Ze*(.13+.28*d-.32*De),yt=.088+(.109+.11*d)*Ze+Math.max(0,Ye)*.119,Te=I-yt,Ke=ae(Math.hypot(Te,Ne),.025,.80199),qe=.412,It=.39;k.rotation.x=-Math.atan2(Ne,Te)-Math.acos(ae((qe*qe+Ke*Ke-It*It)/(2*qe*Ke),-1,1)),G.rotation.x=Math.acos(ae((Ke*Ke-qe*qe-It*It)/(2*qe*It),-1,1)),se.rotation.x=Ye-k.rotation.x-G.rotation.x;let jt=D*Math.cos(c*2*Math.PI)*u;if(ne.rotation.set(.04-(.39+.25*d)*jt+.23*d-.52*C+.2*Y,-.08*D,D*(.058+.05*u+.21*C+.13*Y)),ie.rotation.set(-.21-.36*u-.42*d-.08*jt-.24*C,0,-D*.088),Le?(ne.rotation.set(.49-.16*jt-.88*P-1.78*B-1.5*S,0,-.13-.39*P-.05*B+.27*S),ie.rotation.set(-.54-1.62*P+.17*B+.31*S,0,.055+.05*P),Le.rotation.set(-2.43+.06*X+4.07*y+1.35*w+.78*S+(b?2*Math.PI*(1-S):0),0,.19-.06*y-.37*w)):e?(ne.rotation.x+=.61*y-1.19*P,ne.rotation.z+=.41*y,ie.rotation.x-=.42*P):D<0&&(ne.rotation.x-=1.16*j+.33*F,ie.rotation.x-=.88*F,ie.rotation.z+=.93*F),e)if(W){let en=D<0?1.86:2.68;k.rotation.x+=(-en-k.rotation.x)*W,G.rotation.x+=(2*en-Math.PI-.22-G.rotation.x)*W,k.rotation.z=D*.24*W,se.rotation.x=(1-W)*se.rotation.x+W*(Math.PI-en+.22),ne.rotation.x+=((D<0?.12:-.72)-ne.rotation.x)*W,ne.rotation.z+=(D*.39-ne.rotation.z)*W,ie.rotation.x+=((D<0?-.16:-.56)-ie.rotation.x)*W,ie.rotation.z+=(-D*.46-ie.rotation.z)*W}else k.rotation.z=0;else{let en=Math.max(L,O,V);if(en){let Z=D<0,qn=L/en,ci=O/en,Tt=Z?-.27-.93*qn-.29*N-1.02*ci:-.26-.54*qn+.52*ci,as=Z?-1.96+1.55*qn+1.8*ci:-1.71+.62*qn;ne.rotation.x+=(Tt-ne.rotation.x)*en,ne.rotation.z+=(D*(.145-.335*qn-.28*ci)-ne.rotation.z)*en,ie.rotation.x+=(as-ie.rotation.x)*en,ie.rotation.z+=(-D*(.27+.41*qn-.16*ci)-ie.rotation.z)*en}}}return z}return{root:t,body:n,upper:r,skullMesh:l,pose:g,limbs:s}}function S2(i){return Math.atan2(Math.sin(i),Math.cos(i))}function wt(i){return i*i*(3-2*i)}var w2=lt(64,16,(i,e,t)=>{i.fillStyle="#cdceca",i.fillRect(0,0,e,t),bi(i,e,t,43),i.fillStyle="#ffffe980";for(let n of[1,14,21,46])i.fillRect(n,2,6,1)}),T2=6845568,sx=10920343,$r=3159612,Vt=Ie(bt),Fi=Ie(Vt);Vt.visible=!1;function wn(i,e,t,n,r,s,a=T2){return Fe(Vt,i,e,t,n,r,s,a,w2,"alloy")}wn(0,.016,-.029,.04,.032,.205);wn(0,.034,-.029,.031,.006,.199,8423828);wn(0,-.006,-.023,.039,.017,.162,$r);wn(0,.008,.074,.03,.024,.009,$r);wn(0,.041,.055,.041,.007,.014,$r);for(let i of[-1,1]){wn(i*.014,.045,.058,.011,.01,.013,$r),wn(i*.014,.045,.065,.004,.004,.002,15590853),wn(i*.018,.032,-.028,.004,.005,.197,sx).rotation.z=i*.65;for(let e=0;e<7;e++)wn(i*.0205,.014,.018+e*.006,.002,.024,.003,$r).rotation.x=.18}wn(0,.042,-.116,.005,.011,.012,9472115);wn(0,-.063,.042,.036,.114,.052,4800053).rotation.x=-.21;wn(0,-.117,.053,.04,.013,.059,$r).rotation.x=-.21;wn(0,-.047,-.006,.011,.006,.057,$r);wn(0,-.031,-.031,.011,.036,.006,$r).rotation.x=.19;wn(0,-.026,-.005,.007,.024,.005,sx).rotation.x=.28;var hd=14263169,ax=11893334;Ge(Fi,[.071,-.102,.155],[.176,-.199,.36],.053,.073,2894640,de,"cloth",8);Ge(Fi,[.056,-.09,.123],[.081,-.112,.166],.049,.053,4671049,de,"cloth",8);Ge(Fi,[.068,-.096,.142],[.033,-.07,.074],.045,.046,ax,de,"skin",8);Pt(Fi,.03,-.063,.066,.037,.05,.044,hd,de,"skin");for(let i=0;i<4;i++){let e=-.031-i*.021,t=i?.036+i*.004:.015;Ge(Fi,[.046,e,.064],[.038,e,t-.026],.013,.012,hd,de,"skin",7),Ge(Fi,[.038,e,t-.026],[-.009,e,t-.023],.012,.011,ax,de,"skin",7)}Ge(Fi,[.028,-.06,.096],[-.025,-.025,.058],.024,.016,hd,de,"skin",8);Ge(Fi,[-.025,-.025,.058],[-.027,-.019,.021],.016,.013,hd,de,"skin",7);var ox=new Re.Quaternion().setFromEuler(new Re.Euler(0,.26,Math.PI/2,"YXZ")),e0=new Re.Quaternion,E2=new Re.Euler;function lx(i,e,t,n,r,s){Vt.parent!==bt&&bt.add(Vt),Vt.scale.setScalar(1),ac.visible=!1,Vt.visible=e>.08&&n<1,Fi.visible=t>.25;let a=me(.093+.002*Math.sin(s*4.7),-.098-.245*n+.032*r+.003*Math.cos(s*3),-.421+.037*r);a.applyQuaternion(i.quaternion).add(i.position),Vt.position.set(2.112-.425*e,.698,.371).lerp(a,t),Vt.position.y+=.13*Math.sin(t*Math.PI),e0.setFromEuler(E2.set(.117-.65*n+.43*r,.213+.009*Math.cos(s*1.76),-.043-.13*n+.009*Math.sin(s*3.1),"YXZ")),e0.premultiply(i.quaternion),Vt.quaternion.copy(ox).slerp(e0,t)}function oc(){Vt.visible=!1}function cx(i,e,t,n,r=null,s=1){if(!e&&(!r||r.position.z<.06)){oc();return}let a=i.limbs[0].fore;Vt.parent!==a&&a.add(Vt),Fi.visible=!1,Vt.visible=!0,Vt.position.set(-.009,-.32,.055),a.getWorldQuaternion(Vt.quaternion).invert();let o=i.body.rotation.y+Math.PI,l=n;if(t0.setFromEuler(A2.set(-1.13*(1-l)+t*.32,o,-.04,"YXZ")),r){let c=r.localToWorld(me(.033,.703,.096));c.y+=.102*Math.sin(s*Math.PI),Vt.position.lerp(a.worldToLocal(c),1-s),t0.slerp(ox,1-s)}Vt.quaternion.multiply(t0),Vt.scale.setScalar(1.25),ac.visible=t>0,ac.scale.setScalar(.65+.7*t)}var t0=new Re.Quaternion,A2=new Re.Euler,ac=Ie(Vt,0,.012,-.146);for(let i of[0,Math.PI/2]){let e=St(ac,new Re.OctahedronGeometry(1),16772269,0,0,-.04,void 0,"lit");e.scale.set(.081,.012,.11),e.rotation.z=i+.38}ac.visible=!1;var ct=i=>document.getElementById(i),ts=Ie(bt);ts.visible=!1;ts.userData.dynamic="hunt";var Md,Ks,$s,pe,we,vo,ht,Ht,Kt,gr,ta,ri,fr,si,fc,fo,hc,pd,n0,Qr,mo,_x,es,ho,na,fd,md,cc,gd,uc,Xn,ud,Wn,yx,dc=2,Mx=.92/1.59,uo,dr=.64,hx=.17,s0=1.06,ux=.73,R2=2.25,Bi,i0,C2={x:.53,z:.04},mr=(i,e)=>Math.atan2(e.x-i.x,e.z-i.z),bx=i=>Math.atan2(Math.sin(i),Math.cos(i)),ai=()=>we.room===ht;function dx(i){let e=i.x-we.x,t=i.z-we.z,n=Math.sin(we.a),r=Math.cos(we.a),s=e*n+t*r,a=e*r-t*n;return s>.04&&s<1.19&&Math.abs(a)<.42}var vd=St(ts,new Re.ConeGeometry(.064,.151,4),16770477,0,0,0,void 0,"lit");vd.rotation.x=Math.PI;var lo=ct("health"),P2=ct("stamina"),px=ct("energy"),dd,fx,co,r0,Sx,wx=.88,mx=.19,a0=.23,po,pr,Tn,Lt,mc,Ot,ia,Qs,gc,xd,go,pc,ns,ki=()=>vo.has("gun"),vc=()=>mo||Xn>0||Tn>0||ns>0,_d=()=>ai()&&Jr(ht,pe,we);function o0(){ct("mag").hidden=!ki(),ct("aim").disabled=!ki(),ct("aimLabel").textContent=ki()?pr?Lt?"離す":"構える":"弾切れ":"構える",ct("aim").classList.toggle("pressed",!!Lt),ct("stock").textContent=pr;for(let i=0;i<6;i++)ct("shells").children[i].classList.toggle("full",i<pr);ct("mission").textContent=ki()?pr?"△を押して構え、離すと発砲。":"弾が尽きた。隙を見てパンチを繰り出せ。":"拳銃を探せ。"}function xc(){Lt&&(Lt=0,mc=!1,o0())}function Tx(){return vc()||gr>0||!ki()||Lt||Ot>0||ia>0?!1:pr?(Lt=.001,mc=!1,si=Math.min(si,.47),o0(),!0):(id(),ea("……弾がない。",1),!1)}function Ex(){Lt&&(mc=!0)}function bd(){vc()||gr>0||Lt||ia>0||(Ot=.001,ia=.66,si=Math.min(si,.47),ai()&&rt(pe,we)<1.5&&(pe.a=mr(pe,we)),Xm())}function gx(i){if(!_d()||!i&&rt(pe,we)>wx)return!1;po--,pc=.32,xd=Ht,ri=0,fr=0,Bi=0,gc=i?1.01-dr:.41,i||Vv();let e=mr(pe,we),t=i?.124:.29;return ur(ht,we,t*Math.sin(e),t*Math.cos(e)),po===1&&(ns=.001),!0}function L2(i){if(Tn>0){let e=Tn;Tn=Math.max(0,Tn-i),oo.position.z=.37*wt(ae((.64-Tn)/.33)),e>.19&&Tn<=.19&&kv(),Tn||(vo.add("gun"),pr=6,Wn=null,yd(!1),ea("拳銃を手に入れた。",1.4),si=Math.max(si,.86));return}if(Ot>0){let e=Ot;Ot+=i,e<mx&&Ot>=mx&&gx(!1),Ot>=.53&&(Ot=0)}Lt&&(Lt+=i,ai()&&(pe.a=mr(pe,we)),mc&&Lt>=a0&&(pr--,Qs=.36,ia=.67,go=.165,nd(),xc(),gx(!0)||ea("……外した。",.8)))}function I2(){let i=ct("rivalHP");i.setAttribute("aria-valuenow",po),i.style.setProperty("--tail",ae(1-(Ht-xd)/.44));for(let r=0;r<5;r++)i.children[r].classList.toggle("full",r<po),i.children[r].classList.toggle("lost",r===po&&Ht-xd<.44);let e=vc()||gr>0||ia>0;ct("punch").classList.toggle("pressed",Ot>0),ct("punch").classList.toggle("inReach",!e&&!Lt&&_d()&&rt(pe,we)<=wx),ct("punch").classList.toggle("recovering",!Ot&&(e||!!Lt)),ct("aim").classList.toggle("recovering",ki()&&e);let t=ct("lock");t.hidden=!(ai()&&(Lt||pc>0)),t.hidden||(Ax(t,we,1.13),t.style.scale=pc>0?1:1.3-.3*wt(ae(Lt/a0)),t.classList.toggle("blocked",!_d()));let n=ct("hitFlash");if(n.style.opacity=ae(go/.17),go>0){let r=me(pe.x+.62*Math.sin(pe.a),1.3,pe.z+.62*Math.cos(pe.a)).project(fe);n.style.setProperty("--x",50+r.x*50+"%"),n.style.setProperty("--y",50-r.y*50+"%")}}function ea(i,e=2,t=null){ud=t,ct("notice").textContent=i,_x=Ht+e}function Ax(i,e,t){let n=me(e.x,t,e.z).project(fe);i.style.left=50+n.x*50+"%",i.style.top=50-n.y*50+"%"}function yd(i=!0){Zl(),Js(ht,!0),fe.updateMatrixWorld();let e=no[ht],t=ct("glint");t.hidden=!e||vo.has(e.id),t.hidden||Ax(t,e,1.03),o0(),i&&(ct("roomFade").style.opacity=1,fo=.24,Wn=null)}function U2(){if(dd!==Kt){co=Kt<dd?lo.children[Kt]:null,fx=Ht,dd=Kt,lo.setAttribute("aria-valuenow",Kt);for(let n=0;n<dc;n++){let r=lo.children[n];r.classList.toggle("full",n<Kt),r.classList.toggle("lost",r===co)}ct("life").textContent=["停止","危険","正常"][Kt],ct("vitals").classList.toggle("critical",Kt<=1)}let i=Ht-fx;if(co&&i<.66){let n=1-wt(ae((i-.16)/.5));lo.style.setProperty("--remnant",Math.ceil(n*24)/24),lo.style.setProperty("--glow",n)}else co&&(co.classList.remove("lost"),co=null);let e=Kt===1?.5+.5*Math.cos(i*2*Math.PI/Mx):0;Kt===1&&lo.style.setProperty("--pulse",.62+.38*e),ct("hurt").style.opacity=Math.max(fc,Xn?.56:Kt===1?.18+.1*e:0),ct("roomFade").style.opacity=Math.max(ae(fo*4),wt(ae((Xn-.69)/.45)),wt(ae((ns-.094)/.19)));let t=Math.round(Qr*100);t!==r0&&(r0=t,P2.setAttribute("aria-valuenow",t),px.style.transform="scaleX("+t/100+")"),px.classList.toggle("spent",cc)}function lc(){if(U2(),I2(),Ht>_x&&(ct("notice").textContent="",ud=null),mo)return;let i=vc()||Lt||Ot?null:Rx();i&&(Wn=i,yx=Ht),ct("act").hidden=!i,ct("act").textContent=i&&ud===i?ct("notice").textContent:i?.id==="gun"?"引き出しを開ける":i?.id==="aid"?"救急箱を使う":i?"開ける":"",ct("confirmLabel").textContent=i?"決定":"調べる",ct("notice").hidden=!!i&&ud===i}function Rx(){if(no[ht]&&!vo.has(no[ht].id)&&rt(pe,no[ht])<.89)return no[ht];let i=zi[ht].find(e=>rt(pe,e)<.93);if(i)return i;if(Wn&&rt(pe,Wn)<1.075)return Wn}function Cx(i){let e=ai(),t=wt(ae((Xn-.08)/.65));vd.visible=!Xn,vd.position.set(pe.x,1.95+.04*Math.sin(Ht*5),pe.z);let n=e&&!Ot&&!Lt&&pe.speed<1?bx(mr(pe,we)-pe.a)*ae(3-rt(pe,we)):0,r=ae(Ot/.12),s=1-wt(ae((Ot-.23)/.3)),a=wt(ae((Ot-.081)/.109))*(1-wt(ae((Ot-.205)/.221))),o=Lt?wt(ae(Lt/a0)):wt(ae(Qs/.29)),l=Ks.pose(pe,pe.a,pe.speed,i,{stagger:wt(ae(gr/.32)),wound:(dc-Math.max(Kt,1))*.66,collapse:t,punch:a,guard:r*s*(1-a),draw:o,kick:ae(Qs/.36),glance:n,reach:Tn?.52*Math.sin(Math.PI*Tn/.64):Math.sin(Math.PI*ae(uc/.43)),backwards:pe.back,snap:fd});cx(Ks,ki()&&!Ot,ae(go/.165),o,Tn>0?oo:null,wt(ae(1-Tn/.24))),l&&!Xn&&td(!1),$s.root.visible=e;let c=ri>0?dr-ri:fr>0?dr+s0-fr:0,h=1-wt(ae((c-dr-.24)/.65)),u=$s.pose(we,we.a,we.speed,i,{stagger:wt(ae(gc/.27)),load:wt(ae(c/.41))*h,cut:wt(ae((c-dr+.21)/.21))*h,follow:wt(ae((c-dr)/.21))*h,returning:c>dr+.24,snap:md});nt.sweep=e&&ri>0?ae((c-.095)/.56):0,hc&&ht===0&&(nt.power=.065),Md(Ks,$s),fd=md=!1,u&&e&&td(!0),lc()}function l0(){return Ks||(Ks=Qm(ts,!1),$s=Qm(ts,!0),Md=mv(ts)),$s.skullMesh}function c0(i,e=!1,t=!1){Sx=i,l0(),ts.visible=Ks.root.visible=!0,nx(),oc(),$s.limbs[0].grip.add(We),We.position.set(0,-.135,0),We.rotation.set(0,0,0),We.visible=!0,po=5,pr=Tn=Lt=Ot=ia=Qs=gc=go=pc=ns=0,xd=-1,mc=!1,fd=md=!0,t||to(),ht=0,Ht=uo=0,Kt=dc,Qr=1,si=2.05,Bi=i0=0,dd=-1,r0=-1,gr=ta=ri=fr=fc=n0=pd=gd=uc=Xn=ho=na=0,es=[],hc=mo=cc=!1,Mi.rotation.z=0,pe={x:-.69,z:-1.19,a:0,speed:0},we={x:-.87,z:2.02,a:Math.PI,speed:0,room:0},e&&(si=1/0,fo=0,Wn=null,ht=2,pe={x:1.23,z:.57,a:1.57,speed:0},we={x:.77,z:2.24,a:2.88,room:2,speed:0}),vo=new Set,fo=0,Wn=null,yd(!e&&!t),ea(e?"……ここの引き出しだ。":"……寝室だ。引き出しに拳銃がある。",4.7),Cx(0)}function h0(){if(vc()||Lt||Ot||fo>0)return;let i=Rx()||(Wn&&Ht-yx<.16&&rt(pe,Wn)<1.12?Wn:null);if(i){if(i.id==="gun"){Tn=.64,pe.a=mr(pe,{x:1.72,z:.19}),Bv(),Wn=null,lc();return}if(i.id==="aid"){if(Kt===dc){ea("まだ使わずにおこう。",1.2,i),lc();return}vo.add(i.id),tx(ht),Wn=null,uc=.43,Kt=dc,fc=0,ea("手当てをした。"),wi(),yd(!1),lc();return}es.at(-1)===i.other?es.pop():es.push(i),ht=i.to,Bi=0,ai()&&(es=[],ho=0),Object.assign(pe,io(i)),pe.a=mr(i.other,pe),fd=!0,uc=0,na=.59,Zr(),yd(),ht===2&&!ki()&&ea("……ベッドの横だ。",2.4),lc()}}function vx(i,e){mo||(mo=!0,vd.visible=!1,nt.sweep=0,e||Md(),Sx(i,e))}function Px(){ts.visible=!1}function Lx(i,e,t,n,r){if(mo||!i)return;if(uo>0){let l=Math.min(uo,i);if(uo-=l,i-=l,!i)return}let s=Math.ceil(i/.02),a=0,o=0;for(let l=0;l<s;l++){let c=i/s;if(uo>0)break;Ht+=c,B2(c,e,t,n,r),a+=pe.speed*c,o+=we.speed*c}pe.speed=a/i,we.speed=o/i,Cx(i),ns>=.29?vx("duel",{man:Ks,girl:$s,hero:pe,foe:we,r:ht,ammo:pr,shadows:Md,armed:ki(),broken:hc}):Xn>=1.14&&vx("caught")}function D2(i,e){let t=Math.abs(i)>Math.abs(e),n=Math.max(Math.abs(i),Math.abs(e));if(n<.001||Math.min(Math.abs(i),Math.abs(e))>n*.16)return;let r=pe.x,s=pe.z,a=Math.sign(t?i:e)*.065;for(let o=1;o<=11;o++)for(let l of[-1,1]){let c=l*.03*o,h={x:r+(t?a:c),z:s+(t?c:a)},u={x:t?r:h.x,z:t?h.z:s};if(!(!hr(ht,h.x,h.z)||!hr(ht,u.x,u.z)||!Jr(ht,pe,u))){ur(ht,pe,t?0:l*n,t?l*n:0);return}}}function N2(i,e,t,n,r){let s=Math.hypot(e,t),a=r?Math.abs(t)>.08:s>.08,o=n&&!cc&&a&&gr<=0,l=(o?2.69:1.67)*(gr>0?.38:1),c={x:pe.x,z:pe.z};if(pe.back=r&&t>0,r&&(pe.a-=e*i*3.85),a){r||(pe.a=Math.atan2(e,t));let u=l*i/(r?1:Math.max(1,s)),d=r?-t*Math.sin(pe.a)*u:e*u,p=r?-t*Math.cos(pe.a)*u:t*u;ur(ht,pe,d,p),rt(pe,c)<1e-5&&D2(d,p)}if(ai()&&ta<=0&&na<=0&&rt(pe,we)<.41&&rt(pe,we)<rt(c,we)){let u=rt(pe,we)||.001,d=we.x+.41*(pe.x-we.x)/u,p=we.z+.41*(pe.z-we.z)/u;ur(ht,pe,d-pe.x,p-pe.z)}let h=rt(c,pe);pe.speed=h/i,h>1e-4&&(si=Math.min(si,.74)),o&&h>1e-4?(Qr=ae(Qr-h/6.55),gd=.4,Qr||(cc=!0)):gd<=0&&(Qr=ae(Qr+i*(a?.205:.345)),Qr>=.34&&(cc=!1))}function O2(){fr=s0,ai()&&na<=0&&ta<=0&&dx(pe)&&Jr(ht,we,pe)?(xc(),Ot=0,Kt--,fc=.81,gr=.35,ta=2.16,uo=Kt?.072:.11,Hv(),Yr(1.59),pd=Ht+Mx,ur(ht,pe,.145*Math.sin(we.a),.145*Math.cos(we.a)),Kt||(Xn=.001)):ai()&&!hc&&ht===0&&dx(C2)&&(Mi.rotation.z=1.52,hc=!0,Zl(),cr())}function z2(i){let e=i.other,t=io(i);if(Math.abs(e.x)>2.3?t.x=Math.sign(e.x)*2.13:t.z=e.z>0?2.31:-1.62,i.to===ht&&rt(pe,t)<.49)for(let n of[-.49,.49]){let r=Math.abs(e.x)>2.3?{x:t.x,z:t.z+n}:{x:t.x+n,z:t.z};if(hr(ht,r.x,r.z)&&rt(r,pe)>.46)return r}return t}function xx(i,e){let t={x:we.x,z:we.z};ur(we.room,we,i*Math.sin(we.a),i*Math.cos(we.a)),we.speed=rt(we,t)/e}function F2(i,e){if(si>0||gc>0)return;if(ri>0){let p=dr-ri;if(p<hx&&_d()){let f=Math.min(hx-p,i);we.a+=ae(bx(mr(we,pe)-we.a),-f*3.2,f*3.2);let g=Math.min(Math.max(0,rt(pe,we)-.55),f*1.29);xx(g,i)}ri>.17&&ri-i<=.17&&Xm(),ri-=i,ri<=0&&O2();return}if(fr>s0-.59)return;if(ho>0){if(ho-=i,ho<=0){let p=es.shift(),f=z2(p);Object.assign(we,f,{a:mr(p.other,f),room:p.to}),md=!0,ai()&&(es=[],na=.41,Hn())}return}let t=ai(),n=es[0],r=t?pe:io(n.other),s=rt(we,r);if(!t&&s<.18){ho=.3,n.to===ht&&td(!0);return}let a=Xv(we.room,we,r),o=rt(we,a),l=mr(we,a);if(o>.001&&(we.a=l),t&&s<.98&&a===pe&&fr<=0&&ta<=0&&na<=0){Bi=0,ri=dr,cr();return}if(o<.001||t&&s<.55&&a===pe)return;t&&a===pe&&ta<=0&&fr<=0?s>1.72&&Ht>=i0&&(Bi=ux,i0=Ht+R2):Bi=0;let h=wt(ae((ux-Bi)/.14))*wt(ae(Bi/.16));Bi=Math.max(0,Bi-i);let u=t?ki()||ht===2?2.43:2.24:2.63,d=u+(3.19-u)*h-(e?.125:0);xx(Math.min(o,d*i),i)}function B2(i,e,t,n,r){if(fo-=i,si-=i,ta-=i,fc-=i*1.95,gr-=i,fr-=i,na-=i,gd-=i,uc-=i,we.speed=pe.speed=0,Qs=Math.max(0,Qs-i),go-=i,pc-=i,ia-=i,gc-=i,Xn){Xn<.6&&Xn+i>=.6&&Hn(),Xn+=i;return}if(ns){ns+=i;return}if(L2(i),!(ns||Tn>0)){if(pd<Ht){let s=Kt===1?1.59:ai()&&rt(pe,we)<1.85?1.36:1;Yr(s),pd=Ht+.92/s}n0<Ht&&(zv(Math.floor(Ht/.72)),n0=Ht+.72),!Lt&&Ot===0&&Qs<.16&&N2(i,e,t,n,r),F2(i,r)}}var Gt=(i,e,t)=>wt(ae((i-e)/t)),$t=i=>document.getElementById(i),Ix=new Re.Raycaster,Ux=4.8,vr;function k2(i,e,t){let n=rt(e,t)||1,r=(e.x-t.x)/n,s=(e.z-t.z)/n,a=me(e.x,1.54,e.z);for(let o=Math.min(n,1.58);o<1.6;o+=.04){let l=t.x+r*o,c=t.z+s*o;if(!hr(i,l,c)||!Jr(i,t,{x:l,z:c})||(a.set(l,1.54,c),o>=1.14))break}return a}function Dx(i,e,t){let{hero:n,foe:r,r:s,ammo:a,armed:o}=i,l=k2(s,n,r),c=Math.atan2(n.x-r.x,n.z-r.z),h=me(Math.cos(c),0,-Math.sin(c)),u=me(Math.sin(c),0,Math.cos(c)),d=me(r.x,.05,r.z);bt.attach(We);let p=d.clone().addScaledVector(u,.12).addScaledVector(h,-.29),f=u.clone().addScaledVector(h,-.28).normalize(),g=new Re.Quaternion().setFromUnitVectors(me(0,1,0),f);vr={...i,line:e,end:t,direction:c,eye:l,fall:p,laid:g,grip:We.position.clone(),initial:We.quaternion.clone(),cameraStart:fe.position.clone(),clock:0,elapsed:0,nextBeat:1.3,angle:0,tilt:0,ready:!1,result:""},to(!0),Zl(),$t("ammo").hidden=$t("crosshair").hidden=!0,$t("rounds").textContent=a,$t("shutter").style.opacity=1,$t("flare").style.opacity=0,$t("controls").hidden=!o,$t("finalHint").textContent=o?"銃を下ろすこともできる。":"男は、娘の顔を見た。",$t("duelGuide").querySelector(".keys").hidden=!o}function u0(i,e){vr?.ready&&(vr.angle=ae(vr.angle+i,-.57,.57),vr.tilt=ae(vr.tilt+e,-.46,.55))}function Nx(i,e){i.ready=e,$t("crosshair").hidden=$t("controls").hidden=!e,$t("confirm").disabled=$t("cancel").disabled=!e}function V2(i){return fe.updateMatrixWorld(),i.root.updateWorldMatrix(!0,!0),Ix.setFromCamera({x:0,y:0},fe),Ix.intersectObject(i.body,!0).length>0}function d0(i){let e=vr;e?.ready&&(Nx(e,!1),i?e.ammo?(Ox(e,e.clock,0),e.result=V2(e.girl)?"shot":"miss",nd(),$t("rounds").textContent=--e.ammo,$t("flare").style.opacity=1):(id(),e.result="empty"):(e.result="spare",$t("ammo").hidden=!0))}function Ox(i,e,t){let{eye:n,man:r,hero:s,foe:a,r:o,direction:l}=i,c=Gt(e,.48,1.25),u=i.result==="shot"||i.result==="miss"?1-Gt(t,0,.43):0,d=i.result==="spare"?Gt(t,0,.79):i.result==="empty"?Gt(t,.76,.89):i.result==="miss"?Gt(t,.17,.53):0,p=Math.hypot(n.x-a.x,n.z-a.z),f=Math.atan2(i.cameraStart.x,i.cameraStart.z-.57),g=l-f,m=f+Math.atan2(Math.sin(g),Math.cos(g))*Gt(c,.05,.74),v=Gt(c,0,.72),x=a.x*v,_=.57+(a.z-.57)*v,y=i.cameraStart.y+(n.y-i.cameraStart.y)*c,w=Math.hypot(i.cameraStart.x,i.cameraStart.z-.57),b=w+(p-w)*Gt(c,0,.69);fe.position.set(x+Math.sin(m)*b,y,_+Math.cos(m)*b),!i.front&&fe.position.z<2.44&&c>.42&&(ex(o),i.front=!0),fe.position.y<2.69&&!i.enclosed&&(Js(o),an.visible=!1,i.enclosed=!0,i.broken&&o===0&&(nt.power=.065)),c<.81?r.pose(s,l+Math.PI,0,i.dt,{draw:i.armed?1:0}):r.root.visible=!1;let S=.003*c;fe.position.y+=S*Math.sin(e*2.7);let C=.48+.205*v;fe.rotation.set(-Math.atan2(y-C,b),m,0,"YXZ"),fe.rotateY(-i.angle*(1-d)+S*Math.sin(2.3*e)),fe.rotateX(-i.tilt*(1-d)+S*Math.cos(3.1*e)+.061*u),fe.rotateZ(.041*Math.sin(c*Math.PI)+.022*u),fe.fov=37+c*13-6*Gt(e,1.74,1.41)+d*4,fe.updateProjectionMatrix(),i.armed&&c>=.81&&lx(fe,1,1,Math.max(d,1-Gt(e,1.48,.55)),u,e)}function H2(i,e,t){let{girl:n,foe:r,direction:s}=i,a=Gt(e,.14,.92);n.pose(r,s,0,i.dt,{sit:a,stagger:1-Gt(e,0,.61)}),n.skullMesh.rotation.x+=.35*a*(1-Gt(e,1.54,.81))-.23*ae(1.58-rt(i.eye,r))*a,i.result==="empty"&&(n.skullMesh.rotation.z-=.09*Gt(t,.1,.52));let o=ae((e-.045)/.46);We.position.lerpVectors(i.grip,i.fall,o),o<1?We.position.y+=.15*Math.sin(Math.PI*o):We.position.y+=.06*Math.abs(Math.sin((e-.505)*19))*ae(1-(e-.505)*4),We.quaternion.slerpQuaternions(i.initial,i.laid,o)}function zx(i,e,t){let n=vr;n.dt=Math.min(i,.135);let r=n.clock;n.result?n.elapsed+=n.dt:n.clock+=n.dt;let s=n.clock,a=n.elapsed,o=p=>r<p&&s>=p;if(o(.505)&&cr(),o(.94)&&Hn(),o(1.8)&&n.armed&&($t("ammo").hidden=!1),o(2.51)&&n.line("……あの人の、娘さんか"),o(Ux)&&(n.line(""),n.armed?Nx(n,!0):n.result="spare"),n.ready&&(u0(e*n.dt*.68,t*n.dt*.59),s>=Ux+8&&d0(!1)),s>=n.nextBeat&&!n.result&&(Yr(1.16),n.nextBeat=s+.88),H2(n,s,a),Ox(n,s,a),n.shadows(n.man,n.girl,We),!n.result){$t("shutter").style.opacity=1-Gt(s,0,.36);return}let l=n.result==="shot",c=n.result==="miss",h=n.result==="empty",u=p=>a-n.dt<p&&a>=p;(l||c)&&($t("flare").style.opacity=1-Gt(a,0,.175)),c&&u(.54)&&Hn(),h&&u(.45)&&Yr(.93),n.result==="spare"&&(u(.97)&&n.line("……座ってくれ。あの夜のこと、全部話すよ。"),u(3.74)&&(n.line(""),wi(!0)));let d=l?Gt(a,.078,.1):c?Gt(a,.95,.54):h?Gt(a,1.92,.87):Gt(a,3.01,.85);$t("shutter").style.opacity=d,a>=(l?1.75:c?2.18:h?3.49:4.55)&&(oc(),vr=null,n.end(n.result))}var be=i=>document.querySelector(i),Oe=(i,e=!0)=>be(i).hidden=!e,Wt=(i,e)=>be(i).textContent=e;Tv(be("#face"));var yr=Math.PI,p0=()=>matchMedia("(max-aspect-ratio: 1/1)").matches,In=Bm(),le="title",Ti=0,xo=0;function Sc(i,e,t){fe.position.copy(i),fe.lookAt(e),fe.fov=t,fe.updateProjectionMatrix()}function Gx(){let i=.022*Math.sin(.38*Ti);Sc(me(.51+i,1.433,1.87),me(-.347,1.068,-.38),40)}function v0(){$a.forEach((t,n)=>{t.visible=t.userData.shade.visible=!!In[n],t.rotation.x=In[n]<0?yr:0,t.position.y=.824});let[i,e]=Ys(In);Wt("#black",i),Wt("#white",e)}v0();Gx();Ws(0);Oe("#loading",!1);var on=!1,Xt=0,Ed=null,Mr=0,br=null,Wx=0,jn=new Map,ss=1,oi=-1,Ei=null,f0=0,_o=null,Qt=me(),xr=0,yo=0,Fx=0,Bx=0,Tr=new Set,wo=[0,0],En=null,x0=null,Er="",li=0,_0=0,Xx=0,m0=0,Mo=()=>["board","closing","result"].includes(le);function jx(i){let e=be("#game").getBoundingClientRect();return new Re.Vector2(2*(i.clientX-e.left)/e.width-1,1-2*(i.clientY-e.top)/e.height)}function _t(i){if(document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),le=i,document.body.dataset.state=i,T0(),Oe("#hunt",i==="hunt"),Oe("#flip",i==="flip"),Oe("#aftermath",i==="after"),Oe("#duel",i==="duel"),Oe("#duelGuide",i==="duel"),Oe("#manual",i!=="hunt"&&i!=="duel"),Oe("#survival",i==="hunt"),Wt("#backLabel",i==="duel"?"下ろす":i==="hunt"?"走る":"戻る"),be("#cancel").setAttribute("aria-label",i==="duel"?"銃を下ろす":i==="hunt"?"走る":"戻る・メニュー"),be("#confirm").setAttribute("aria-label",i==="duel"?"撃つ":i==="hunt"?"調べる・出入り":"決定"),Wt("#modal h3",i==="duel"?"拳銃":"遊び方"),i!=="hunt"&&(be("#roomFade").style.opacity=i==="still"||i==="end"&&An==="caught"?1:0),(i==="finale"||i==="blackout")&&(Oe("#tools",!1),Oe("#box",!1)),i==="blackout"||i==="finale"){i==="finale"&&(Oe("#finale"),Oe("#retryFinal",An==="caught"),setTimeout(()=>{le==="finale"&&Oe("#finalLinks")},3400)),Oe("#controls",!1),Oe("#end",!1),Tr.clear(),bc(),En=null;return}Oe("#title",i==="title"),Oe("#pause",!["title","exit","end"].includes(i)),Oe("#explore",["walk","chair","free"].includes(i)),Oe("#box",i==="intro"||i==="warning"||Mo()),Oe("#status",Mo()),Oe("#more",i==="intro"||i==="warning"),Oe("#result",i==="result"),be("#cancel").disabled=be("#confirm").disabled=i==="duel",Oe("#controls",!["flip","exit","still","after"].includes(i)),Tr.clear(),bc(),En=null,Wt("#confirmLabel",i==="duel"?"撃つ":i==="intro"||i==="warning"||i==="closing"?"次へ":i==="board"?"置く":"決定"),Oe("#tools",!["exit","end","flip","still","after"].includes(i)),Oe("#end",i==="end"),i!=="board"&&(jr.visible=!1,Ql.forEach(e=>e.visible=!1),Oe("#toast",!1)),(i==="walk"||i==="chair"||i==="free")&&(Eo(),Oe("#tips",i!=="free"),Wt("#tips",matchMedia("(pointer:coarse)").matches||p0()?"十字キーで移動　　ドラッグで視点操作":"WASD で移動　　ドラッグで視点操作　　E で決定"))}function To(i){Er=i,li=0,Wt("#line",""),_0=Xt+1.55+i.length*.097}function y0(){li=Er.length,Wt("#line",Er)}function Pd(){if(!(!Ei||!Mo())){if(_o?.last){le==="closing"&&(Ys(In)[0]>Ys(In)[1]?(Zr(),aa(me(-.16,1.54,1.265),me(-.12,.854,2.76),68,1.75,()=>_t("free"))):_t("result"));return}if(!Ei.queue.length){Oe("#more",!1);return}if(_o=Ei.queue.shift(),_o.result){let[i,e]=Ys(In);Wt("#turn",i>e?"勝ち":i===e?"引き分け":"負け"),i>e?Wm():Hn()}To(_o.line),Oe("#more",Ei.queue.length>0||le==="closing")}}function M0(){if(le==="warning"){$x();return}if(le==="intro"){W2();return}if(!(le!=="board"&&le!=="closing")){if(li<Er.length){y0();return}Pd()}}function ra(i){Wt("#toast",i),Oe("#toast"),Xx=Xt+1.58}function kx(i){if((le==="board"||le==="closing")&&Ei&&(Xt>=_0&&(Ei.queue.length||_o?.last)?Pd():Oe("#more",Ei.queue.length>0||le==="closing")),Xt>Xx&&Oe("#toast",!1),li<Er.length){let e=Math.floor(li);li+=i*31,e!==Math.floor(li)&&Wt("#line",Er.slice(0,Math.floor(li)))}}function b0(){let i=p0()?.477:innerHeight<560?.713:.675,e=p0()?.226:innerHeight<560?.12:.146;Sc(me(0,1.67,.23),me(0,.82,.23-.85*Math.tan(e)),Math.atan(i)*360/yr)}function qx(i,e){Qt.copy(i);let t=e.clone().sub(Qt).normalize();yo=Math.asin(t.y),xr=Math.atan2(-t.x,-t.z)}function aa(i,e,t,n,r,s=""){let a=fe.position.clone(),o=fe.quaternion.clone(),l=fe.fov,c=new Re.PerspectiveCamera;c.position.copy(i),c.lookAt(e),_t("motion"),Ed=function(h){let u=ae(h/n),d=u*u*(3-2*u);fe.position.lerpVectors(a,i,d),fe.quaternion.slerpQuaternions(o,c.quaternion,d),s==="sit"?(fe.position.y-=Math.sin(d*yr)*.126,fe.position.z+=Math.sin(d*yr)*.153,fe.rotateZ(.034*Math.sin(d*yr))):fe.position.y+=Math.sin(d*5*yr)*.018,fe.fov=l+(t-l)*d,fe.updateProjectionMatrix(),u>=1&&(Ed=null,qx(i,e),r())},Mr=Xt}function Yx(){if(!(le!=="title"||on)){if(ed(),["#white","#gun"].includes(location.hash)){We.visible=!1,Sc(me(-.22,1.42,.944),me(0,1.247,-.622),36),Qx();return}wi(!0),aa(me(-.62,1.56,1.62),me(0,1.085,-.46),55,1.55,()=>_t("walk"))}}function G2(){m0=0,aa(me(-.224,1.421,.884),me(0,1.247,-.622),35,.86,()=>{_t("intro"),To(qu[0])})}function W2(){if(li<Er.length){y0();return}if(++m0<qu.length){To(qu[m0]);return}aa(me(-.47,1.53,1.79),me(0,.77,.37),56,.86,()=>_t("chair"))}function X2(){let i=fe.position.clone(),e=fe.quaternion.clone(),t=fe.fov;b0();let n=fe.position.clone(),r=fe.getWorldDirection(me()).add(n),s=fe.fov;fe.position.copy(i),fe.quaternion.copy(e),fe.fov=t,Zr(),aa(n,r,s,1.67,t_,"sit")}var Sr=0,is=!1,yc=!1,bo="",So=null,An="",Sd=!1,S0=!1,wd=0,Zx={x:-.93,z:2.43},j2=We.position.clone(),q2=We.quaternion.clone(),rs=Ie(bt);rs.visible=!1;Pt(rs,0,0,0,.053,.067,.071,2631720,de,"cloth");function Jx(){rs.visible=is=!0,cr(),rs.add(We),We.position.set(0,-.134,0),We.rotation.set(-.65,0,-.08)}function Vx(i){rs.visible=is=!1,yc=i,Be.add(We),We.position.copy(j2),We.quaternion.copy(q2),We.visible=!i,i?(Hn(),ra("バットを棚の奥に隠した")):cr()}function Eo(){let i=zi[Sr].find(n=>rt(Qt,n)<.93),e="",t=rt(Qt,Zx)<.81&&(Qt.z>1.94||Math.cos(xr)<-.12);i?e="開ける":Sr===0&&(t&&!yc&&le!=="free"?e=is?"元に戻す":"バットを手に取る":rt(Qt,Wv)<.78&&(le==="free"||le==="walk"&&!is&&!yc)?e="開ける":is?Qt.x<-1.36&&Qt.z<1.45&&Qt.z>-.73?e="棚に隠す":rt(Qt,{x:0,z:-.71})<2.64&&(e="男に向けて構える"):le==="walk"&&Qt.z<1.93&&Math.abs(Qt.x)<1.74?e="男に話しかける":le==="chair"&&rt(Qt,{x:0,z:.85})<1.84&&(e="椅子に座る")),bo=e,So=i,bo!==be("#action").textContent&&Wt("#action",e),Oe("#action",!!e)}function Y2(i){let e=io(i);Sr=i.to,Js(Sr);let t=me(e.x-i.other.x,0,e.z-i.other.z).normalize();qx(me(e.x,1.56,e.z),me(e.x+t.x,1.31,e.z+t.z)),wd=.31,Zr(),Eo()}function _c(){if(!(!["walk","chair","free"].includes(le)||on)){if(Eo(),So){Y2(So);return}switch(bo){case"男に話しかける":G2();break;case"椅子に座る":X2();break;case"バットを手に取る":Jx();break;case"棚に隠す":Vx(!0);break;case"元に戻す":Vx(!1);break;case"男に向けて構える":rs.visible=!1,is=!1,We.visible=!1,cr(),aa(me(-.22,1.42,.944),me(0,1.247,-.622),36,.72,()=>{_t("warning"),To("……おい。お前、まさか……")});break;case"開ける":if(le==="walk"){An="leave",_t("warning"),To("……そうか。それでいいのか");return}Kx();break}["walk","chair","free"].includes(le)&&Eo()}}function Kx(){Sr=0,Js(0),Px(),be("#roomFade").style.opacity=0,aa(me(0,1.54,Math.max(Qt.z,1.85)),me(0,1.32,7.8),59,.55,()=>{_t("exit"),Mr=Xt,Zr()})}function $x(){if(li<Er.length){y0();return}if(An==="leave"){Kx();return}Qx()}var Td;function Qx(){_t("flip");let i=matchMedia("(prefers-reduced-motion: reduce)").matches,e=xv(be("#flip"),Pn,l0(),i),t=Gv(Oi,Ja),n=fe.position.clone(),r=me(0,1.347,-.59),s=me(0,1.347,-.315),a=me(0,1.247,-.622),o=me(),l=me(),c=Pn.rotation.clone(),h=0,u=!1;xo=performance.now(),Td=d=>{let p=Math.min(Ja,h+Math.min(d,.25));if(h=h<Oi&&p>Oi+.05?Oi:p,h<.78){let f=i?0:ae(h/.64),g=1-(1-f*f*(3-2*f))**2;Pn.rotation.set(c.x*(1-g),c.y*(1-g),c.z),Sc(l.lerpVectors(n,s,g),o.lerpVectors(a,r,g),36-14*g),Ws(Ti)}else!u&&h>Oi+.34&&(c0(e_,location.hash==="#gun",!0),Ws(Ti,"hunt"),u=!0);e(h),t(h),h>=Ja&&(Td=null,An="",_t("hunt"),to())},Td(0)}function Z2(){An="",_t("hunt"),c0(e_,location.hash==="#gun")}function e_(i,e){if(i==="duel"){_t("duel"),Dx(e,t=>{Oe("#box",!!t),t&&To(t)},t=>{An=t,w0()});return}An=i,_t("still"),Mr=Xt}function w0(){if(An==="caught"){_t("end"),Ar(0);return}_t("after"),Wt("#outcome",{leave:"扉は、最初から開いていた。",shot:`最後の銃声が、山に響いた。
あの夜の話を聞く者は、もういない。`,miss:`銃弾は、娘の脇をすり抜けた。
二人の耳に、銃声だけが残った。`,empty:`引き金を引く音だけがした。
娘は黙って男を見つめていた。`,spare:`夜が明けるまで、男は話し続けた。
盤の上の石は、四つのままだった。`}[An]),Oe("#again",An!=="leave")}be("#retryPage").onclick=be("#retryFinal").onclick=be("#again").onclick=()=>{Oe("#finale",!1),Oe("#finalLinks",!1),Nv(),Xr.rotation.y=0,be("#fade").style.opacity=0,Z2()};be("#backToTitle").onclick=()=>_t("finale");be("#act").onclick=()=>{!on&&le==="hunt"&&h0()};function Ad(i){le==="duel"&&!on&&d0(i)}be("#steering").onclick=()=>{Sd=!Sd,Wt("#steering",Sd?"移動方式　ラジコン":"移動方式　画面方向")};var Ao=null,Ro=null;function T0(){(le==="hunt"||Ao!==null)&&xc(),Ao=Ro=null,S0=!1,be("#cancel").classList.remove("pressed"),be("#punch").classList.remove("pressed")}function E0(i){le==="hunt"&&!on&&Ao===null&&Tx()&&(Ao=i)}function Ld(i,e=!1){Ao===i&&(Ao=null,e||le!=="hunt"||on?xc():Ex())}var Co=be("#aim"),sa=be("#cancel");Co.onpointerdown=i=>{i.button===0&&(Co.setPointerCapture(i.pointerId),E0(i.pointerId))};Co.onpointerup=i=>Ld(i.pointerId);Co.onlostpointercapture=Co.onpointercancel=i=>Ld(i.pointerId,!0);function A0(i){S0=i,sa.classList.toggle("pressed",i)}sa.onpointerdown=i=>{i.button!==0||le!=="hunt"||on||(Ro=i.pointerId,sa.setPointerCapture(Ro),A0(!0))};sa.onpointerup=sa.onpointercancel=sa.onlostpointercapture=i=>{Ro===i.pointerId&&(Ro=null,A0(!1))};be("#punch").onpointerdown=i=>{i.button===0&&le==="hunt"&&!on&&bd()};be("#punch").onclick=i=>{!i.detail&&le==="hunt"&&!on&&bd()};Co.onclick=i=>{i.detail||(E0("assist"),Ld("assist"))};be("#buttons").oncontextmenu=i=>i.preventDefault();function Hx(i){let e=(...r)=>r.some(s=>Tr.has(s))?1:0,t=ae(e("d","arrowright")-e("a","arrowleft")+wo[0],-1,1),n=ae(e("s","arrowdown")-e("w","arrowup")+wo[1],-1,1);if(le==="duel"){zx(i,t,n);return}Lx(Math.min(i,.135),t,n,S0||Tr.has("shift"),Sd)}function t_(){In=Bm(),f0=0,Ei=new ju,_o=null,Qa.visible=!1,v0(),_t("board"),b0(),Pd(),R0(1)}function R0(i){if(ss=i,jn=Qu(In,i),oi=-1,jr.visible=!1,jn.size===0){if(Qu(In,-i).size===0){J2();return}i===-1&&Ei.pass(),ra(i===1?"置ける場所がない。黒はパス":"白はパス。もう一度あなたの番"),R0(-i),Mr=Xt+1.36;return}Wt("#turn",i===1?"あなたの番":"男の番"),Ql.forEach((e,t)=>e.visible=i===1&&jn.has(t)),Mr=Xt+(i===-1?.57:0)}function C0(i){if(le!=="board"||br||!jn.has(i))return;let e=jn.get(i),t=ss;In=km(In,i,e,t),f0++,Ql.forEach(s=>s.visible=!1),jr.visible=!1,Qa.visible=!1;let n=$a[i];n.visible=n.userData.shade.visible=!0,n.rotation.x=t===1?0:yr;let r=Xt;wi(!1,.124),wi(!0,.29),e.length>2&&wi(!0,.38),br=()=>{let s=Xt-r;if(n.position.y=.824+.086*(1-ae(s/.135)**2),e.forEach((a,o)=>{let l=ae((s-.135-.025*Math.min(6,o))/.248);$a[a].rotation.x=(t===1?1-l:l)*yr,$a[a].position.y=.824+.049*Math.sin(yr*l)}),s>.395+.025*Math.min(6,e.length)){br=null,v0(),Qa.visible=!0;let[a,,o]=$u(i);Qa.position.set(a,.836,o);let[l,c]=Ys(In);Ei.move(f0,t,Vm(i),c-l),R0(-t)}}}function J2(){let[i,e]=Ys(In);_t("closing"),Wt("#turn","終局"),ss=0,Ei.finish(i>e),Oe("#more"),Xt>=_0&&Pd()}function n_(){le==="result"&&(Wx++,wi(),t_())}function K2(i){let e=s=>Tr.has(s)?1:0;xr+=i*1.76*(e("arrowleft")-e("arrowright")),yo=ae(yo+i*1.19*(e("arrowup")-e("arrowdown")),-1.24,.89);let t=e("d")-e("a")+wo[0],n=e("s")-e("w")+wo[1],r=Math.hypot(t,n);if(r>.06){let s=i*1.53/Math.max(1,r);ur(Sr,Qt,s*(Math.cos(xr)*t+Math.sin(xr)*n),s*(-Math.sin(xr)*t+Math.cos(xr)*n)),Fx+=i*9,Xt>Bx&&(Bx=Xt+.49,Hn())}fe.position.copy(Qt),fe.position.y+=.014*Math.sin(Fx)+.0035*Math.sin(Xt*1.9),fe.rotation.set(yo,xr,0,"YXZ"),Eo(),is&&(rs.position.set(.184,-.193,-.44).applyQuaternion(fe.quaternion).add(fe.position),rs.quaternion.copy(fe.quaternion)),wd=Math.max(0,wd-i),be("#roomFade").style.opacity=wd/.31}function $2(){let i=Xt-Mr;Xr.rotation.y=-1.76*ae(i/.96);let e=ae((i-.68)/3.1);Sc(me(0,1.54+Math.sin(e*17)*.022,Qt.z+(4.63-Qt.z)*e),me(0,1.32,7.8),59),i>2.15&&(be("#fade").style.opacity=1),i>=4.5&&(An?(be("#fade").style.opacity=0,w0()):(_t("end"),Ar(0),Wm()))}function i_(i){if(requestAnimationFrame(i_),on||document.hidden){xo=i;return}if(i-xo<31)return;let e=Math.min(.38,(i-xo)/1e3);if(xo=i,Ti=i*.001,Xt+=e,le==="title")Gx();else if(Ed)Ed(Xt-Mr);else if(["walk","chair","free"].includes(le))K2(Math.min(e,.092));else if(le==="flip"){Td(e);return}else if(le==="hunt"){Hx(e),le==="hunt"&&Ws(Ti,"hunt");return}else if(le==="duel"){Hx(e),le==="duel"&&(kx(Math.min(e,.135)),Ws(Ti));return}else if(le==="still"){Xt-Mr>.57&&w0();return}else{if(le==="after")return;if(Mo())b0(),br?br():ss===-1&&Xt>=Mr&&C0(Iv(In,jn,Wx));else if(le==="exit")$2();else if(le==="end"||le==="blackout"||le==="finale")return}kx(e);let t=["intro","warning","closing"].includes(le)&&li>0&&li<Er.length,n=1-Math.exp(-6*e),r=ae(Math.atan2(fe.position.x,fe.position.z+.69),-.69,.69)*.81;Pn.rotation.y+=(r+.018*Math.sin(Ti*.8)-Pn.rotation.y)*n;let s=Mo()?.39:le==="intro"?-.053:le==="warning"?-.093:.015;Pn.rotation.x+=(s+.015*Math.sin(Ti*2.36)+(t?.037*Math.sin(Ti*8.2):0)-Pn.rotation.x)*n,Pn.position.y=1.207+.003*Math.sin(Ti*1.84),Ws(Ti,Mo())}requestAnimationFrame(i_);var Rd=new Re.Raycaster,Q2=new Re.Plane(me(0,1,0),-.814);function r_(i){Rd.setFromCamera(jx(i),fe);let e=Rd.ray.intersectPlane(Q2,me());return!e||Math.abs(e.x)>=.32||Math.abs(e.z)>=.32?-1:Math.floor(e.x/.08+4)+8*Math.floor(e.z/.08+4)}function Mc(i){if(oi=i,jr.visible=i>=0,i>=0){let[e,,t]=$u(i);jr.position.set(e,.838,t)}}function s_(){if(!on)switch(le){case"title":Yx();break;case"warning":$x();break;case"hunt":h0();break;case"duel":Ad(!0);break;case"after":An!=="leave"?be("#again").click():be("#backToTitle").click();break;case"intro":case"closing":M0();break;case"walk":case"chair":case"free":_c();break;case"result":n_();break;case"board":!br&&ss===1&&(oi===-1?Mc(jn.keys().next().value):jn.has(oi)?C0(oi):ra("金色の点に置けます"));break;case"end":I0();break}}function Cd(){["title","flip","still","after","exit","blackout","finale"].includes(le)||(T0(),on=!on,Oe("#modal",on),Tr.clear(),En=null,bc())}be("#start").onclick=Yx;be("#pause").onclick=be("#resume").onclick=Cd;be("#action").onclick=_c;be("#next").onclick=n_;be("#box").onclick=M0;var P0=Z0(be("#wanted")),Ln=0,g0=!1,L0=()=>An==="caught"?_v:Om;function Ar(i){let e=L0(),t=An==="caught";if(le!=="end"||i<0||i>e.length)return;if(i===e.length&&t){_t("blackout");let s=Dv();setTimeout(()=>_t("finale"),s?3050:600);return}if(i===e.length&&!g0){_t("blackout"),(yc?Fv:Ov)(()=>{g0=!0,_t("end"),Ar(i)});return}Ln=i;let n=Ln===e.length;be("#end").classList.toggle("show-poster",n),P0.reset(),Oe("#wanted",n),Oe("#end header",!n),Oe("#caseText",!n),be("#end").setAttribute("aria-labelledby",n?"wantedTitle":"caseTitle"),Wt("#casePage",String(Ln+1).padStart(2,"0")+" / "+String(e.length).padStart(2,"0"));let r=be("#caseText");r.replaceChildren(...(e[Ln]||[]).map(s=>{let a=document.createElement("p");return a.textContent=s,a})),r.scrollTop=0,a_(),Oe("#retryPage",t&&Ln===0),Oe("#previousPage",!t||Ln!==0);for(let s of["#previousPage","#cancel"])be(s).disabled=Ln===0;Wt("#backLabel","前へ"),Wt("#nextPage","次へ"),Wt("#confirmLabel","次へ")}function a_(){if(le!=="end"||Ln===L0().length)return;let i=be("#caseText");i.style.fontSize="",i.classList.remove("compact"),i.scrollHeight>i.clientHeight&&i.classList.add("compact");let e=parseFloat(getComputedStyle(i).fontSize);for(;i.scrollHeight>i.clientHeight&&e>14;)e=Math.max(14,e-.25),i.style.fontSize=e+"px"}new ResizeObserver(a_).observe(be("#unit"));function I0(){le==="end"&&(Ln===L0().length?(P0.stop(),_t("finale")):Ar(Ln+1))}be("#previousPage").onclick=()=>Ar(Ln-1);be("#nextPage").onclick=I0;be("#returnTitle").onclick=be("#home").onclick=()=>{["#white","#gun","#poster"].includes(location.hash)&&history.replaceState(null,"",location.pathname),location.reload()};be("#sound").onclick=()=>{be("#waves").setAttribute("d",Uv()?"M16 9l6 6m0-6l-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14")};document.fullscreenEnabled||Oe("#full",!1);be("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ra("全画面表示は利用できません")}};var _r=be("#game");_r.onpointerdown=i=>{on||(En={x:i.clientX,y:i.clientY,dist:0,id:i.pointerId},_r.setPointerCapture(i.pointerId))};_r.onpointermove=i=>{if(on)return;if(le==="board"&&ss===1&&!br&&i.pointerType!=="touch"){let n=r_(i);Mc(jn.has(n)?n:-1),_r.style.cursor=jn.has(n)?"pointer":"default"}else _r.style.cursor="default";if(En?.id!==i.pointerId)return;let e=i.clientX-En.x,t=i.clientY-En.y;En.x=i.clientX,En.y=i.clientY,En.dist+=Math.hypot(e,t),le==="duel"&&u0(e/_r.clientWidth,t/_r.clientHeight*.78),["walk","chair","free"].includes(le)&&(xr-=e*.005,yo=ae(yo-t*.004,-1.24,.89))};_r.onpointerup=i=>{if(En?.id!==i.pointerId)return;let e=En.dist>12;if(En=null,!(e||on)){if(le==="board"&&ss===1&&!br){let t=r_(i);jn.has(t)?C0(t):ra("金色の点に置けます")}else if(le==="intro"||le==="closing"||le==="warning")M0();else if(["walk","chair","free"].includes(le)){Rd.setFromCamera(jx(i),fe);let t=(n,r,s,a)=>Rd.ray.distanceToPoint(me(n,r,s))<a;!yc&&!is&&Sr===0&&le!=="free"&&t(-.87,.55,2.51,.32)?rt(Qt,Zx)<1.3?(Jx(),Eo()):ra("もう少し近くで調べる"):So&&t(So.x,1,So.z,.89)?_c():Sr===0&&t(0,1.1,2.74,.75)?bo==="開ける"?_c():le==="chair"&&ra("扉には鍵がかかっている"):Sr===0&&(t(0,1.15,-.69,.58)&&["男に話しかける","男に向けて構える"].includes(bo)||t(0,.74,.82,.58)&&bo==="椅子に座る")&&_c()}}};_r.onpointercancel=()=>En=null;function o_(i){if(le==="end"){i==="arrowleft"||i==="arrowup"?Ar(Ln-1):I0();return}if(le==="board"&&ss===1&&!br){let e=Array.from(jn.keys());if(oi<0||!jn.has(oi)){Mc(e[0]);return}let t=i==="arrowright"?1:i==="arrowleft"?-1:0,n=i==="arrowdown"?1:i==="arrowup"?-1:0,r=1/0,s=oi;for(let a of e)if(a!==oi){let o=a%8-oi%8,l=(a>>3)-(oi>>3),c=o*t+l*n,h=(c>0?c:c===0?12:c+22)+Math.abs(o*n-l*t)*1.5;h<r&&(r=h,s=a)}Mc(s)}}var wr=be("#pad");function l_(i){if(i.pointerId!==x0)return;let e=wr.getBoundingClientRect(),t=(i.clientX-e.left)/e.width-.5,n=(i.clientY-e.top)/e.height-.5,r=Math.max(.28,Math.hypot(t,n));wo=[t/r,n/r],wr.dataset.dir=Math.abs(t)>Math.abs(n)?t<0?"left":"right":n<0?"up":"down"}function bc(){x0=null,wo=[0,0],delete wr.dataset.dir}wr.onpointerdown=i=>{wr.setPointerCapture(i.pointerId),x0=i.pointerId,l_(i),o_("arrow"+wr.dataset.dir)};wr.onpointermove=l_;wr.onpointerup=wr.onpointercancel=bc;be("#confirm").onclick=()=>{ed(),s_()};be("#cancel").onclick=()=>{if(le!=="hunt"){if(le==="duel"){Ad(!1);return}if(le==="end"){Ar(Ln-1);return}le==="board"&&oi>=0?Mc(-1):Cd()}};window.onblur=()=>{P0.stop(),T0(),Tr.clear(),bc(),En=null};document.addEventListener("visibilitychange",()=>{xo=performance.now(),document.hidden&&window.onblur()});window.onkeyup=i=>{let e=i.key.toLowerCase();Tr.delete(e),e==="k"&&Ld("key"),e==="shift"&&Ro===null&&A0(!1)};window.onkeydown=i=>{let e=i.key.toLowerCase();if(["blackout","flip","still"].includes(le)){i.preventDefault();return}if(le==="finale"){["enter","e"," "].includes(e)&&(i.preventDefault(),!i.repeat&&!be("#finalLinks").hidden&&(i.target===be("#retryFinal")?be("#retryFinal").click():be("#returnTitle").click()));return}if(le==="end"&&i.repeat){i.preventDefault();return}if(e==="escape"&&le==="end"){Ar(Ln-1);return}if(e==="escape"&&!i.repeat&&!["end","exit"].includes(le)){Cd();return}if(on){e==="enter"&&i.target===document.body&&Cd();return}if(le==="hunt"&&(e==="shift"&&sa.classList.add("pressed"),e==="j"||e==="k")){i.preventDefault(),i.repeat||(e==="j"?bd():E0("key"));return}if(le==="duel"&&e==="x"){i.preventDefault(),i.repeat||Ad(!1);return}if(e!=="tab"){if(le==="duel"&&e===" "){i.preventDefault(),i.repeat||Ad(!0);return}if(!(["enter"," "].includes(e)&&i.target.matches("button:focus-visible")&&i.target.offsetWidth>0)){if(le==="duel"&&(e==="e"||e==="enter")){i.preventDefault();return}(e.startsWith("arrow")||e===" ")&&i.preventDefault(),Tr.add(e),e.startsWith("arrow")?o_(e):!i.repeat&&["enter","e"," "].includes(e)&&(i.preventDefault(),s_())}}};be("#start").disabled=!1;location.hash==="#poster"&&(g0=!0,_t("end"),Ar(Om.length));
