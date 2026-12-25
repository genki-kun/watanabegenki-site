import {nightReel as playWinterInsert} from './night.js';
var i_=Object.defineProperty;var r_=(i,e)=>{for(var t in e)i_(i,t,{get:e[t],enumerable:!0})};function Mg(i){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=0,n=0,r=null,s=0,a=u=>Math.max(-18,Math.min(18,u));function o(){let u=t*Math.PI/180,d=Math.abs(Math.cos(u));i.style.setProperty("--yaw",t+"deg"),i.style.setProperty("--pitch",n+"deg"),i.style.setProperty("--shadow-width",.08+.92*d),i.style.setProperty("--shade",.28*(1-d)+.07*Math.sin(u)**2+.04*Math.abs(n)/18)}function l(){if(s&&cancelAnimationFrame(s),s=0,r){let u=r.id;r=null,i.classList.remove("turning"),i.hasPointerCapture(u)&&i.releasePointerCapture(u)}}function c(u,d){l();let p=t,f=n,g=performance.now();function m(v){let x=e.matches?1:Math.min(1,Math.max(0,(v-g)/420));t=u+(p-u)*(1-x)**3,n=d+(f-d)*(1-x)**3,o(),s=x<1?requestAnimationFrame(m):0}m(g)}function h(){c(360*Math.round(t/360),0)}return i.onpointerdown=u=>{r||u.button!==0||!u.isPrimary||(u.preventDefault(),l(),i.setPointerCapture(u.pointerId),r={id:u.pointerId,x:u.clientX,y:u.clientY,yaw:t,pitch:n,width:i.offsetWidth,time:u.timeStamp,velocity:0,moved:!1},i.classList.toggle("turning",!0))},i.onpointermove=u=>{if(!r||u.pointerId!==r.id)return;let d=u.clientX-r.x,p=u.clientY-r.y;if(!r.moved&&Math.hypot(d,p)<4)return;r.moved=!0;let f=r.yaw+d*260/r.width,g=Math.max(8,u.timeStamp-r.time);r.velocity=g>85?0:.6*r.velocity+.4*(f-t)/g,r.time=u.timeStamp,t=f,n=a(r.pitch-p*70/r.width),o()},i.onpointerup=u=>{if(!r||u.pointerId!==r.id)return;if(!r.moved){h();return}let d=e.matches||u.timeStamp-r.time>85?0:r.velocity,p=t+Math.max(-56,Math.min(56,d*91)),f=Math.round(p/180)*180;Math.abs(p-f)<13&&(p=f),c(p,Math.abs(n)<4?0:n)},i.onlostpointercapture=i.onpointercancel=u=>{r?.id===u.pointerId&&l()},i.onkeydown=u=>{let d=u.key;if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," "].includes(d)){if(u.stopPropagation(),u.preventDefault(),d==="Enter"||d===" "){h();return}l(),d==="ArrowLeft"||d==="ArrowRight"?t+=d==="ArrowLeft"?-15:15:n=a(n+(d==="ArrowUp"?5:-5)),o()}},{stop:l,reset(){l(),t=n=0,o()}}}function bg(i,e){let t=matchMedia("(prefers-reduced-motion: reduce)").matches,n=i.querySelector(".packet"),r=0,s=!1,a=o=>o<0?0:o>=1?1:o*o*(3-2*o);return e(1),i.disabled=!0,o=>{if(r>=2.4)return!0;if(r+=o,t)return r>.33;let l=a(r/1.13),c=a((r-1.03)/1.27);!s&&r>1.1&&(s=!0,e(2));let h=1-l,u=1-c;return n.style.setProperty("--open-bottom",174*h-1.7*Math.sin(l*Math.PI*2)+"deg"),n.style.setProperty("--open-right",-177*u+1.7*Math.sin(c*Math.PI*2)+"deg"),n.style.setProperty("--fold-shade",.34*Math.sin(l*Math.PI)),n.style.setProperty("--side-shade",.41*Math.sin(c*Math.PI)),n.style.transform="translate3d("+25*u+"%,"+25*h+"%,"+(-16*Math.sin(l*Math.PI)-11*Math.sin(c*Math.PI))+"cqw) rotateZ("+(-7*h-1.25*u)+"deg) rotateY("+-6*u+"deg) scale("+(1+.17*h)+")",r>=2.4}}var Se={};r_(Se,{ACESFilmicToneMapping:()=>lv,AddEquation:()=>Vr,AddOperation:()=>rv,AdditiveAnimationBlendMode:()=>Hm,AdditiveBlending:()=>m_,AgXToneMapping:()=>hv,AlphaFormat:()=>K_,AlwaysCompare:()=>NM,AlwaysDepth:()=>z_,AlwaysStencilFunc:()=>AM,AmbientLight:()=>Hu,AnimationAction:()=>$u,AnimationClip:()=>Ws,AnimationLoader:()=>Wf,AnimationMixer:()=>am,AnimationObjectGroup:()=>sm,AnimationUtils:()=>eS,ArcCurve:()=>au,ArrayCamera:()=>qh,ArrowHelper:()=>Rm,AttachedBindMode:()=>Hp,Audio:()=>Ju,AudioAnalyser:()=>rm,AudioContext:()=>ec,AudioListener:()=>nm,AudioLoader:()=>em,AxesHelper:()=>Cm,BackSide:()=>Sn,BasicDepthPacking:()=>cM,BasicShadowMap:()=>d_,BatchedMesh:()=>tu,Bone:()=>Nl,BooleanKeyframeTrack:()=>tr,Box2:()=>mm,Box3:()=>ln,Box3Helper:()=>Em,BoxGeometry:()=>Ns,BoxHelper:()=>Tm,BufferAttribute:()=>et,BufferGeometry:()=>He,BufferGeometryLoader:()=>Yu,ByteType:()=>Y_,Cache:()=>ar,Camera:()=>Za,CameraHelper:()=>wm,CanvasTexture:()=>Fs,CapsuleGeometry:()=>du,CatmullRomCurve3:()=>ou,CineonToneMapping:()=>ov,CircleGeometry:()=>pu,ClampToEdgeWrapping:()=>Oi,Clock:()=>Zu,Color:()=>ye,ColorKeyframeTrack:()=>Jl,ColorManagement:()=>pt,CompressedArrayTexture:()=>Ff,CompressedCubeTexture:()=>Bf,CompressedTexture:()=>Qa,CompressedTextureLoader:()=>Xf,ConeGeometry:()=>fu,ConstantAlphaFactor:()=>U_,ConstantColorFactor:()=>I_,CubeCamera:()=>Xh,CubeReflectionMapping:()=>hr,CubeRefractionMapping:()=>Gr,CubeTexture:()=>Os,CubeTextureLoader:()=>jf,CubeUVReflectionMapping:()=>no,CubicBezierCurve:()=>zl,CubicBezierCurve3:()=>lu,CubicInterpolant:()=>Nu,CullFaceBack:()=>c_,CullFaceFront:()=>h_,CullFaceFrontBack:()=>u_,CullFaceNone:()=>l_,Curve:()=>Hn,CurvePath:()=>uu,CustomBlending:()=>x_,CustomToneMapping:()=>cv,CylinderGeometry:()=>to,Cylindrical:()=>fm,Data3DTexture:()=>El,DataArrayTexture:()=>ja,DataTexture:()=>Ui,DataTextureLoader:()=>qf,DataUtils:()=>s2,DecrementStencilOp:()=>gM,DecrementWrapStencilOp:()=>xM,DefaultLoadingManager:()=>Iv,DepthFormat:()=>Ls,DepthStencilFormat:()=>Wa,DepthTexture:()=>Pl,DetachedBindMode:()=>dv,DirectionalLight:()=>Vu,DirectionalLightHelper:()=>Sm,DiscreteInterpolant:()=>Ou,DisplayP3ColorSpace:()=>ed,DodecahedronGeometry:()=>mu,DoubleSide:()=>tc,DstAlphaFactor:()=>A_,DstColorFactor:()=>C_,DynamicCopyUsage:()=>HM,DynamicDrawUsage:()=>OM,DynamicReadUsage:()=>BM,EdgesGeometry:()=>gu,EllipseCurve:()=>eo,EqualCompare:()=>PM,EqualDepth:()=>k_,EqualStencilFunc:()=>bM,EquirectangularReflectionMapping:()=>pl,EquirectangularRefractionMapping:()=>fl,Euler:()=>Vn,EventDispatcher:()=>yi,ExtrudeGeometry:()=>vu,FileLoader:()=>_i,Float16BufferAttribute:()=>Tf,Float32BufferAttribute:()=>Me,FloatType:()=>ei,Fog:()=>Zh,FogExp2:()=>Yh,FramebufferTexture:()=>zf,FrontSide:()=>cr,Frustum:()=>ur,GLBufferAttribute:()=>hm,GLSL1:()=>WM,GLSL3:()=>gf,GreaterCompare:()=>IM,GreaterDepth:()=>H_,GreaterEqualCompare:()=>UM,GreaterEqualDepth:()=>V_,GreaterEqualStencilFunc:()=>EM,GreaterStencilFunc:()=>wM,GridHelper:()=>Mm,Group:()=>Di,HalfFloatType:()=>ic,HemisphereLight:()=>Fu,HemisphereLightHelper:()=>_m,IcosahedronGeometry:()=>xu,ImageBitmapLoader:()=>Qf,ImageLoader:()=>Xs,ImageUtils:()=>Gh,IncrementStencilOp:()=>mM,IncrementWrapStencilOp:()=>vM,InstancedBufferAttribute:()=>qr,InstancedBufferGeometry:()=>qu,InstancedInterleavedBuffer:()=>cm,InstancedMesh:()=>eu,Int16BufferAttribute:()=>Sf,Int32BufferAttribute:()=>wf,Int8BufferAttribute:()=>_f,IntType:()=>Nm,InterleavedBuffer:()=>$a,InterleavedBufferAttribute:()=>zs,Interpolant:()=>Vs,InterpolateDiscrete:()=>vl,InterpolateLinear:()=>xl,InterpolateSmooth:()=>kh,InvertStencilOp:()=>yM,KeepStencilOp:()=>Ts,KeyframeTrack:()=>Bn,LOD:()=>Kh,LatheGeometry:()=>Hl,Layers:()=>qa,LessCompare:()=>CM,LessDepth:()=>F_,LessEqualCompare:()=>LM,LessEqualDepth:()=>B_,LessEqualStencilFunc:()=>SM,LessStencilFunc:()=>MM,Light:()=>Fi,LightProbe:()=>Xu,Line:()=>zi,Line3:()=>gm,LineBasicMaterial:()=>cn,LineCurve:()=>Fl,LineCurve3:()=>cu,LineDashedMaterial:()=>Uu,LineLoop:()=>ru,LineSegments:()=>ii,LinearDisplayP3ColorSpace:()=>rc,LinearFilter:()=>Yt,LinearInterpolant:()=>Zl,LinearMipMapLinearFilter:()=>q_,LinearMipMapNearestFilter:()=>j_,LinearMipmapLinearFilter:()=>ir,LinearMipmapNearestFilter:()=>ll,LinearSRGBColorSpace:()=>dr,LinearToneMapping:()=>sv,LinearTransfer:()=>_l,Loader:()=>xn,LoaderUtils:()=>Ql,LoadingManager:()=>Kl,LoopOnce:()=>iM,LoopPingPong:()=>sM,LoopRepeat:()=>rM,LuminanceAlphaFormat:()=>eM,LuminanceFormat:()=>Q_,MOUSE:()=>a_,Material:()=>rn,MaterialLoader:()=>ju,MathUtils:()=>XM,Matrix3:()=>ze,Matrix4:()=>Le,MaxEquation:()=>b_,Mesh:()=>Mt,MeshBasicMaterial:()=>ni,MeshDepthMaterial:()=>Ll,MeshDistanceMaterial:()=>Il,MeshLambertMaterial:()=>Iu,MeshMatcapMaterial:()=>Du,MeshNormalMaterial:()=>Lu,MeshPhongMaterial:()=>Cu,MeshPhysicalMaterial:()=>Ru,MeshStandardMaterial:()=>Yl,MeshToonMaterial:()=>Pu,MinEquation:()=>M_,MirroredRepeatWrapping:()=>gl,MixOperation:()=>iv,MultiplyBlending:()=>v_,MultiplyOperation:()=>nc,NearestFilter:()=>Gt,NearestMipMapLinearFilter:()=>X_,NearestMipMapNearestFilter:()=>W_,NearestMipmapLinearFilter:()=>Ba,NearestMipmapNearestFilter:()=>Dm,NeutralToneMapping:()=>uv,NeverCompare:()=>RM,NeverDepth:()=>O_,NeverStencilFunc:()=>_M,NoBlending:()=>p_,NoColorSpace:()=>As,NoToneMapping:()=>or,NormalAnimationBlendMode:()=>pv,NormalBlending:()=>f_,NotEqualCompare:()=>DM,NotEqualDepth:()=>G_,NotEqualStencilFunc:()=>TM,NumberKeyframeTrack:()=>Hs,Object3D:()=>ot,ObjectLoader:()=>$f,ObjectSpaceNormalMap:()=>dM,OctahedronGeometry:()=>jl,OneFactor:()=>w_,OneMinusConstantAlphaFactor:()=>N_,OneMinusConstantColorFactor:()=>D_,OneMinusDstAlphaFactor:()=>R_,OneMinusDstColorFactor:()=>P_,OneMinusSrcAlphaFactor:()=>Hh,OneMinusSrcColorFactor:()=>E_,OrthographicCamera:()=>Ja,P3Primaries:()=>bl,PCFShadowMap:()=>Im,PCFSoftShadowMap:()=>nv,PMREMGenerator:()=>Cl,Path:()=>Bs,PerspectiveCamera:()=>Ot,Plane:()=>Ii,PlaneGeometry:()=>jr,PlaneHelper:()=>Am,PointLight:()=>ku,PointLightHelper:()=>ym,Points:()=>su,PointsMaterial:()=>Ol,PolarGridHelper:()=>bm,PolyhedronGeometry:()=>Yr,PositionalAudio:()=>im,PropertyBinding:()=>dt,PropertyMixer:()=>Ku,QuadraticBezierCurve:()=>Bl,QuadraticBezierCurve3:()=>kl,Quaternion:()=>vn,QuaternionKeyframeTrack:()=>Hr,QuaternionLinearInterpolant:()=>zu,RED_GREEN_RGTC2_Format:()=>ff,RED_RGTC1_Format:()=>nM,REVISION:()=>s_,RGBADepthPacking:()=>hM,RGBAFormat:()=>ti,RGBAIntegerFormat:()=>Vm,RGBA_ASTC_10x10_Format:()=>lf,RGBA_ASTC_10x5_Format:()=>sf,RGBA_ASTC_10x6_Format:()=>af,RGBA_ASTC_10x8_Format:()=>of,RGBA_ASTC_12x10_Format:()=>cf,RGBA_ASTC_12x12_Format:()=>hf,RGBA_ASTC_4x4_Format:()=>Jp,RGBA_ASTC_5x4_Format:()=>Kp,RGBA_ASTC_5x5_Format:()=>$p,RGBA_ASTC_6x5_Format:()=>Qp,RGBA_ASTC_6x6_Format:()=>ef,RGBA_ASTC_8x5_Format:()=>tf,RGBA_ASTC_8x6_Format:()=>nf,RGBA_ASTC_8x8_Format:()=>rf,RGBA_BPTC_Format:()=>Bh,RGBA_ETC2_EAC_Format:()=>Zp,RGBA_PVRTC_2BPPV1_Format:()=>jp,RGBA_PVRTC_4BPPV1_Format:()=>Xp,RGBA_S3TC_DXT1_Format:()=>Oh,RGBA_S3TC_DXT3_Format:()=>zh,RGBA_S3TC_DXT5_Format:()=>Fh,RGBFormat:()=>$_,RGB_BPTC_SIGNED_Format:()=>uf,RGB_BPTC_UNSIGNED_Format:()=>df,RGB_ETC1_Format:()=>qp,RGB_ETC2_Format:()=>Yp,RGB_PVRTC_2BPPV1_Format:()=>Wp,RGB_PVRTC_4BPPV1_Format:()=>Gp,RGB_S3TC_DXT1_Format:()=>Nh,RGFormat:()=>tM,RGIntegerFormat:()=>km,RawShaderMaterial:()=>Au,Ray:()=>Xr,Raycaster:()=>um,Rec709Primaries:()=>Ml,RectAreaLight:()=>Gu,RedFormat:()=>Fm,RedIntegerFormat:()=>Bm,ReinhardToneMapping:()=>av,RenderTarget:()=>Wh,RepeatWrapping:()=>ml,ReplaceStencilOp:()=>fM,ReverseSubtractEquation:()=>__,RingGeometry:()=>yu,SIGNED_RED_GREEN_RGTC2_Format:()=>mf,SIGNED_RED_RGTC1_Format:()=>pf,SRGBColorSpace:()=>In,SRGBTransfer:()=>_t,Scene:()=>Ka,ShaderChunk:()=>je,ShaderLib:()=>xi,ShaderMaterial:()=>wn,ShadowMaterial:()=>Eu,Shape:()=>lr,ShapeGeometry:()=>_u,ShapePath:()=>Pm,ShapeUtils:()=>Ni,ShortType:()=>Z_,Skeleton:()=>Qh,SkeletonHelper:()=>xm,SkinnedMesh:()=>$h,Source:()=>rr,Sphere:()=>nn,SphereGeometry:()=>ql,Spherical:()=>pm,SphericalHarmonics3:()=>Wu,SplineCurve:()=>Vl,SpotLight:()=>Bu,SpotLightHelper:()=>vm,Sprite:()=>Jh,SpriteMaterial:()=>Ul,SrcAlphaFactor:()=>Vh,SrcAlphaSaturateFactor:()=>L_,SrcColorFactor:()=>T_,StaticCopyUsage:()=>VM,StaticDrawUsage:()=>Sl,StaticReadUsage:()=>FM,StereoCamera:()=>tm,StreamCopyUsage:()=>GM,StreamDrawUsage:()=>zM,StreamReadUsage:()=>kM,StringKeyframeTrack:()=>nr,SubtractEquation:()=>y_,SubtractiveBlending:()=>g_,TOUCH:()=>o_,TangentSpaceNormalMap:()=>uM,TetrahedronGeometry:()=>Mu,Texture:()=>Wt,TextureLoader:()=>Yf,TorusGeometry:()=>bu,TorusKnotGeometry:()=>Su,Triangle:()=>sr,TriangleFanDrawMode:()=>lM,TriangleStripDrawMode:()=>oM,TrianglesDrawMode:()=>aM,TubeGeometry:()=>wu,UVMapping:()=>Qu,Uint16BufferAttribute:()=>Al,Uint32BufferAttribute:()=>Rl,Uint8BufferAttribute:()=>Mf,Uint8ClampedBufferAttribute:()=>bf,Uniform:()=>om,UniformsGroup:()=>lm,UniformsLib:()=>pe,UniformsUtils:()=>yv,UnsignedByteType:()=>Wr,UnsignedInt248Type:()=>io,UnsignedInt5999Type:()=>J_,UnsignedIntType:()=>Ds,UnsignedShort4444Type:()=>Om,UnsignedShort5551Type:()=>zm,UnsignedShortType:()=>Um,VSMShadowMap:()=>Li,Vector2:()=>te,Vector3:()=>A,Vector4:()=>ft,VectorKeyframeTrack:()=>Gs,VideoTexture:()=>Of,WebGL3DRenderTarget:()=>yf,WebGLArrayRenderTarget:()=>xf,WebGLCoordinateSystem:()=>Us,WebGLCubeRenderTarget:()=>jh,WebGLMultipleRenderTargets:()=>Lm,WebGLRenderTarget:()=>kn,WebGLRenderer:()=>Dl,WebGLUtils:()=>Ev,WebGPUCoordinateSystem:()=>wl,WireframeGeometry:()=>Tu,WrapAroundEnding:()=>yl,ZeroCurvatureEnding:()=>Rs,ZeroFactor:()=>S_,ZeroSlopeEnding:()=>Cs,ZeroStencilOp:()=>pM,createCanvasElement:()=>mv});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var s_="164",a_={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},o_={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},l_=0,c_=1,h_=2,u_=3,d_=0,Im=1,nv=2,Li=3,cr=0,Sn=1,tc=2,p_=0,f_=1,m_=2,g_=3,v_=4,x_=5,Vr=100,y_=101,__=102,M_=103,b_=104,S_=200,w_=201,T_=202,E_=203,Vh=204,Hh=205,A_=206,R_=207,C_=208,P_=209,L_=210,I_=211,D_=212,U_=213,N_=214,O_=0,z_=1,F_=2,B_=3,k_=4,V_=5,H_=6,G_=7,nc=0,iv=1,rv=2,or=0,sv=1,av=2,ov=3,lv=4,cv=5,hv=6,uv=7,Hp="attached",dv="detached",Qu=300,hr=301,Gr=302,pl=303,fl=304,no=306,ml=1e3,Oi=1001,gl=1002,Gt=1003,Dm=1004,W_=1004,Ba=1005,X_=1005,Yt=1006,ll=1007,j_=1007,ir=1008,q_=1008,Wr=1009,Y_=1010,Z_=1011,Um=1012,Nm=1013,Ds=1014,ei=1015,ic=1016,Om=1017,zm=1018,io=1020,J_=35902,K_=1021,$_=1022,ti=1023,Q_=1024,eM=1025,Ls=1026,Wa=1027,Fm=1028,Bm=1029,tM=1030,km=1031,Vm=1033,Nh=33776,Oh=33777,zh=33778,Fh=33779,Gp=35840,Wp=35841,Xp=35842,jp=35843,qp=36196,Yp=37492,Zp=37496,Jp=37808,Kp=37809,$p=37810,Qp=37811,ef=37812,tf=37813,nf=37814,rf=37815,sf=37816,af=37817,of=37818,lf=37819,cf=37820,hf=37821,Bh=36492,uf=36494,df=36495,nM=36283,pf=36284,ff=36285,mf=36286,iM=2200,rM=2201,sM=2202,vl=2300,xl=2301,kh=2302,Rs=2400,Cs=2401,yl=2402,pv=2500,Hm=2501,aM=0,oM=1,lM=2,cM=3200,hM=3201,uM=0,dM=1,As="",In="srgb",dr="srgb-linear",ed="display-p3",rc="display-p3-linear",_l="linear",_t="srgb",Ml="rec709",bl="p3",pM=0,Ts=7680,fM=7681,mM=7682,gM=7683,vM=34055,xM=34056,yM=5386,_M=512,MM=513,bM=514,SM=515,wM=516,TM=517,EM=518,AM=519,RM=512,CM=513,PM=514,LM=515,IM=516,DM=517,UM=518,NM=519,Sl=35044,OM=35048,zM=35040,FM=35045,BM=35049,kM=35041,VM=35046,HM=35050,GM=35042,WM="100",gf="300 es",Us=2e3,wl=2001,yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sg=1234567,Is=Math.PI/180,Xa=180/Math.PI;function Fn(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(fn[255&i]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[255&e]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[63&t|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[255&n]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.min(t,i))}function vf(i,e){return(i%e+e)%e}function cl(i,e,t){return(1-t)*i+t*e}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var XM={DEG2RAD:Is,RAD2DEG:Xa,generateUUID:Fn,clamp:It,euclideanModulo:vf,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:cl,damp:function(i,e,t,n){return cl(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(vf(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(Sg=i);let e=Sg+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*Is},radToDeg:function(i){return i*Xa},isPowerOfTwo:function(i){return(i&i-1)==0&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*f,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*f,o*c);break;case"ZYZ":i.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Ve,denormalize:bn},te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],g=r[0],m=r[3],v=r[6],x=r[1],y=r[4],_=r[7],S=r[2],b=r[5],T=r[8];return s[0]=a*g+o*x+l*S,s[3]=a*m+o*y+l*b,s[6]=a*v+o*_+l*T,s[1]=c*g+h*x+u*S,s[4]=c*m+h*y+u*b,s[7]=c*v+h*_+u*T,s[2]=d*g+p*x+f*S,s[5]=d*m+p*y+f*b,s[8]=d*v+p*_+f*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+n*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(r*c-h*n)*g,e[2]=(o*n-r*a)*g,e[3]=d*g,e[4]=(h*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ip.makeScale(e,t)),this}rotate(e){return this.premultiply(ip.makeRotation(-e)),this}translate(e,t){return this.premultiply(ip.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ip=new ze;function fv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var jM={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function ka(i,e){return new jM[i](e)}function Tl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mv(){let i=Tl("canvas");return i.style.display="block",i}var wg={};function gv(i){i in wg||(wg[i]=!0,console.warn(i))}var Tg=new ze().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Eg=new ze().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Gc={[dr]:{transfer:_l,primaries:Ml,toReference:i=>i,fromReference:i=>i},[In]:{transfer:_t,primaries:Ml,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[rc]:{transfer:_l,primaries:bl,toReference:i=>i.applyMatrix3(Eg),fromReference:i=>i.applyMatrix3(Tg)},[ed]:{transfer:_t,primaries:bl,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Eg),fromReference:i=>i.applyMatrix3(Tg).convertLinearToSRGB()}},qM=new Set([dr,rc]),pt={enabled:!0,_workingColorSpace:dr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!qM.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Gc[e].toReference;return(0,Gc[t].fromReference)(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Gc[i].primaries},getTransfer:function(i){return i===As?_l:Gc[i].transfer}};function Ha(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function rp(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var xa,Gh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xa===void 0&&(xa=Tl("canvas")),xa.width=e.width,xa.height=e.height;let n=xa.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=xa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Ha(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Ha(t[n]/255)):t[n]=Ha(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},YM=0,rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:YM++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(sp(r[a].image)):s.push(sp(r[a]))}else s=sp(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function sp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ZM=0,Wt=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ZM++}),this.uuid=Fn(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ml:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ml:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null,Wt.DEFAULT_MAPPING=Qu,Wt.DEFAULT_ANISOTROPY=1;var ft=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],g=l[2],m=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(p+1)/2,S=(v+1)/2,b=(h+d)/4,T=(u+g)/4,C=(f+m)/4;return y>_&&y>S?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=b/n,s=T/n):_>S?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=b/r,s=C/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=T/s,r=C/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+v-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wh=class extends yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Wt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new rr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Wh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ja=class extends Wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xf=class extends kn{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ja(null,e,t,n),this.texture.isRenderTargetTexture=!0}},El=class extends Wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yf=class extends kn{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new El(null,e,t,n),this.texture.isRenderTargetTexture=!0}},vn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(u!==g||l!==d||c!==p||h!==f){let m=1-o,v=l*d+c*p+h*f+u*g,x=v>=0?1:-1,y=1-v*v;if(y>Number.EPSILON){let S=Math.sqrt(y),b=Math.atan2(S,v*x);m=Math.sin(m*b)/S,o=Math.sin(o*b)/S}let _=o*x;if(l=l*m+d*_,c=c*m+p*_,h=h*m+f*_,u=u*m+g*_,m===1-o){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ag.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ag.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ap.copy(this).projectOnVector(e),this.sub(ap)}reflect(e){return this.sub(ap.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ap=new A,Ag=new vn,ln=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(s,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wc.copy(n.boundingBox)),Wc.applyMatrix4(e.matrixWorld),this.union(Wc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),Xc.subVectors(this.max,qo),ya.subVectors(e.a,qo),_a.subVectors(e.b,qo),Ma.subVectors(e.c,qo),Dr.subVectors(_a,ya),Ur.subVectors(Ma,_a),ps.subVectors(ya,Ma);let t=[0,-Dr.z,Dr.y,0,-Ur.z,Ur.y,0,-ps.z,ps.y,Dr.z,0,-Dr.x,Ur.z,0,-Ur.x,ps.z,0,-ps.x,-Dr.y,Dr.x,0,-Ur.y,Ur.x,0,-ps.y,ps.x,0];return!!op(t,ya,_a,Ma,Xc)&&(t=[1,0,0,0,1,0,0,0,1],!!op(t,ya,_a,Ma,Xc)&&(jc.crossVectors(Dr,Ur),t=[jc.x,jc.y,jc.z],op(t,ya,_a,Ma,Xc)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(mi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yi=[new A,new A,new A,new A,new A,new A,new A,new A],mi=new A,Wc=new ln,ya=new A,_a=new A,Ma=new A,Dr=new A,Ur=new A,ps=new A,qo=new A,Xc=new A,jc=new A,fs=new A;function op(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){fs.fromArray(i,s);let o=r.x*Math.abs(fs.x)+r.y*Math.abs(fs.y)+r.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var JM=new ln,Yo=new A,lp=new A,nn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):JM.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);let t=Yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Yo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(lp)),this.expandByPoint(Yo.copy(e.center).sub(lp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zi=new A,cp=new A,qc=new A,Nr=new A,hp=new A,Yc=new A,up=new A,Xr=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cp.copy(e).add(t).multiplyScalar(.5),qc.copy(t).sub(e).normalize(),Nr.copy(this.origin).sub(cp);let s=.5*e.distanceTo(t),a=-this.direction.dot(qc),o=Nr.dot(this.direction),l=-Nr.dot(qc),c=Nr.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cp).addScaledVector(qc,d),p}intersectSphere(e,t){Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),r=Zi.dot(Zi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,r,s){hp.subVectors(t,e),Yc.subVectors(n,e),up.crossVectors(hp,Yc);let a,o=this.direction.dot(up);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Nr.subVectors(this.origin,e);let l=a*this.direction.dot(Yc.crossVectors(Nr,Yc));if(l<0)return null;let c=a*this.direction.dot(hp.cross(Nr));if(c<0||l+c>o)return null;let h=-a*Nr.dot(up);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class i{constructor(e,t,n,r,s,a,o,l,c,h,u,d,p,f,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,d,p,f,g,m)}set(e,t,n,r,s,a,o,l,c,h,u,d,p,f,g,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=r,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ba.setFromMatrixColumn(e,0).length(),s=1/ba.setFromMatrixColumn(e,1).length(),a=1/ba.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d+g*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(KM,e,$M)}lookAt(e,t,n){let r=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Or.crossVectors(n,On),Or.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Or.crossVectors(n,On)),Or.normalize(),Zc.crossVectors(On,Or),r[0]=Or.x,r[4]=Zc.x,r[8]=On.x,r[1]=Or.y,r[5]=Zc.y,r[9]=On.y,r[2]=Or.z,r[6]=Zc.z,r[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],g=n[6],m=n[10],v=n[14],x=n[3],y=n[7],_=n[11],S=n[15],b=r[0],T=r[4],C=r[8],N=r[12],z=r[1],L=r[5],D=r[9],G=r[13],J=r[2],O=r[6],H=r[10],j=r[14],q=r[3],he=r[7],xe=r[11],$=r[15];return s[0]=a*b+o*z+l*J+c*q,s[4]=a*T+o*L+l*O+c*he,s[8]=a*C+o*D+l*H+c*xe,s[12]=a*N+o*G+l*j+c*$,s[1]=h*b+u*z+d*J+p*q,s[5]=h*T+u*L+d*O+p*he,s[9]=h*C+u*D+d*H+p*xe,s[13]=h*N+u*G+d*j+p*$,s[2]=f*b+g*z+m*J+v*q,s[6]=f*T+g*L+m*O+v*he,s[10]=f*C+g*D+m*H+v*xe,s[14]=f*N+g*G+m*j+v*$,s[3]=x*b+y*z+_*J+S*q,s[7]=x*T+y*L+_*O+S*he,s[11]=x*C+y*D+_*H+S*xe,s[15]=x*N+y*G+_*j+S*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],g=e[13],m=e[14],v=e[15],x=u*m*c-g*d*c+g*l*p-o*m*p-u*l*v+o*d*v,y=f*d*c-h*m*c-f*l*p+a*m*p+h*l*v-a*d*v,_=h*g*c-f*u*c+f*o*p-a*g*p-h*o*v+a*u*v,S=f*u*l-h*g*l-f*o*d+a*g*d+h*o*m-a*u*m,b=t*x+n*y+r*_+s*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=x*T,e[1]=(g*d*s-u*m*s-g*r*p+n*m*p+u*r*v-n*d*v)*T,e[2]=(o*m*s-g*l*s+g*r*c-n*m*c-o*r*v+n*l*v)*T,e[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*p-n*l*p)*T,e[4]=y*T,e[5]=(h*m*s-f*d*s+f*r*p-t*m*p-h*r*v+t*d*v)*T,e[6]=(f*l*s-a*m*s-f*r*c+t*m*c+a*r*v-t*l*v)*T,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*p+t*l*p)*T,e[8]=_*T,e[9]=(f*u*s-h*g*s-f*n*p+t*g*p+h*n*v-t*u*v)*T,e[10]=(a*g*s-f*o*s+f*n*c-t*g*c-a*n*v+t*o*v)*T,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*T,e[12]=S*T,e[13]=(h*g*r-f*u*r+f*n*d-t*g*d-h*n*m+t*u*m)*T,e[14]=(f*o*r-a*g*r-f*n*l+t*g*l+a*n*m-t*o*m)*T,e[15]=(a*u*r-h*o*r+h*n*l-t*u*l-a*n*d+t*o*d)*T,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,g=a*h,m=a*u,v=o*u,x=l*c,y=l*h,_=l*u,S=n.x,b=n.y,T=n.z;return r[0]=(1-(g+v))*S,r[1]=(p+_)*S,r[2]=(f-y)*S,r[3]=0,r[4]=(p-_)*b,r[5]=(1-(d+v))*b,r[6]=(m+x)*b,r[7]=0,r[8]=(f+y)*T,r[9]=(m-x)*T,r[10]=(1-(d+g))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ba.set(r[0],r[1],r[2]).length(),a=ba.set(r[4],r[5],r[6]).length(),o=ba.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],gi.copy(this);let l=1/s,c=1/a,h=1/o;return gi.elements[0]*=l,gi.elements[1]*=l,gi.elements[2]*=l,gi.elements[4]*=c,gi.elements[5]*=c,gi.elements[6]*=c,gi.elements[8]*=h,gi.elements[9]*=h,gi.elements[10]*=h,t.setFromRotationMatrix(gi),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),p,f;if(o===Us)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==wl)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(a-s),d=(t+e)*c,p=(n+r)*h,f,g;if(o===Us)f=(a+s)*u,g=-2*u;else{if(o!==wl)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,g=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ba=new A,gi=new Le,KM=new A(0,0,0),$M=new A(1,1,1),Or=new A,Zc=new A,On=new A,Rg=new Le,Cg=new vn,Vn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cg.setFromEuler(this),this.setFromQuaternion(Cg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},QM=0,Pg=new A,Sa=new vn,Ji=new Le,Jc=new A,Zo=new A,e2=new A,t2=new vn,Lg=new A(1,0,0),Ig=new A(0,1,0),Dg=new A(0,0,1),Ug={type:"added"},n2={type:"removed"},wa={type:"childadded",child:null},dp={type:"childremoved",child:null},ot=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:QM++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new Vn,n=new vn,r=new A(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Le},normalMatrix:{value:new ze}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sa.setFromAxisAngle(e,t),this.quaternion.multiply(Sa),this}rotateOnWorldAxis(e,t){return Sa.setFromAxisAngle(e,t),this.quaternion.premultiply(Sa),this}rotateX(e){return this.rotateOnAxis(Lg,e)}rotateY(e){return this.rotateOnAxis(Ig,e)}rotateZ(e){return this.rotateOnAxis(Dg,e)}translateOnAxis(e,t){return Pg.copy(e).applyQuaternion(this.quaternion),this.position.add(Pg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lg,e)}translateY(e){return this.translateOnAxis(Ig,e)}translateZ(e){return this.translateOnAxis(Dg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jc.copy(e):Jc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Zo,Jc,this.up):Ji.lookAt(Jc,Zo,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),Sa.setFromRotationMatrix(Ji),this.quaternion.premultiply(Sa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ug),wa.child=e,this.dispatchEvent(wa),wa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(n2),dp.child=e,this.dispatchEvent(dp),dp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ug),wa.child=e,this.dispatchEvent(wa),wa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,e,e2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,t2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++){let o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};ot.DEFAULT_UP=new A(0,1,0),ot.DEFAULT_MATRIX_AUTO_UPDATE=!0,ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new A,Ki=new A,pp=new A,$i=new A,Ta=new A,Ea=new A,Ng=new A,fp=new A,mp=new A,gp=new A,sr=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vi.subVectors(e,t),r.cross(vi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){vi.subVectors(r,t),Ki.subVectors(n,t),pp.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(Ki),l=vi.dot(pp),c=Ki.dot(Ki),h=Ki.dot(pp),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,$i)!==null&&$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$i.x),l.addScaledVector(a,$i.y),l.addScaledVector(o,$i.z),l)}static isFrontFacing(e,t,n,r){return vi.subVectors(n,t),Ki.subVectors(e,t),vi.cross(Ki).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),.5*vi.cross(Ki).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Ta.subVectors(r,n),Ea.subVectors(s,n),fp.subVectors(e,n);let l=Ta.dot(fp),c=Ea.dot(fp);if(l<=0&&c<=0)return t.copy(n);mp.subVectors(e,r);let h=Ta.dot(mp),u=Ea.dot(mp);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ta,a);gp.subVectors(e,s);let p=Ta.dot(gp),f=Ea.dot(gp);if(f>=0&&p<=f)return t.copy(s);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Ea,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Ng.subVectors(s,r),o=(u-h)/(u-h+(p-f)),t.copy(r).addScaledVector(Ng,o);let v=1/(m+g+d);return a=g*v,o=d*v,t.copy(n).addScaledVector(Ta,a).addScaledVector(Ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zr={h:0,s:0,l:0},Kc={h:0,s:0,l:0};function vp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=vf(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=vp(a,s,e+1/3),this.g=vp(a,s,e),this.b=vp(a,s,e-1/3)}return pt.toWorkingColorSpace(this,r),this}setStyle(e,t=In){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){let n=vv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ha(e.r),this.g=Ha(e.g),this.b=Ha(e.b),this}copyLinearToSRGB(e){return this.r=rp(e.r),this.g=rp(e.g),this.b=rp(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return pt.fromWorkingColorSpace(mn.copy(this),e),65536*Math.round(It(255*mn.r,0,255))+256*Math.round(It(255*mn.g,0,255))+Math.round(It(255*mn.b,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(mn.copy(this),t);let n=mn.r,r=mn.g,s=mn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=In){pt.fromWorkingColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,r=mn.b;return e!==In?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(zr),this.setHSL(zr.h+e,zr.s+t,zr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zr),e.getHSL(Kc);let n=cl(zr.h,Kc.h,t),r=cl(zr.s,Kc.s,t),s=cl(zr.l,Kc.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new ye;ye.NAMES=vv;var i2=0,rn=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i2++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=1,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vh,this.blendDst=Hh,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==cr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vh&&(n.blendSrc=this.blendSrc),this.blendDst!==Hh&&(n.blendDst=this.blendDst),this.blendEquation!==Vr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ni=class extends rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},er=r2();function r2(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Ln(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=It(i,-65504,65504),er.floatView[0]=i;let e=er.uint32View[0],t=e>>23&511;return er.baseTable[t]+((8388607&e)>>er.shiftTable[t])}function ol(i){let e=i>>10;return er.uint32View[0]=er.mantissaTable[er.offsetTable[e]+(1023&i)]+er.exponentTable[e],er.floatView[0]}var s2={toHalfFloat:Ln,fromHalfFloat:ol},Ht=new A,$c=new te,et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return gv("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$c.fromBufferAttribute(this,t),$c.applyMatrix3(e),this.setXY(t,$c.x,$c.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ve(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array),r=Ve(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array),r=Ve(r,this.array),s=Ve(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sl&&(e.usage=this.usage),e}},_f=class extends et{constructor(e,t,n){super(new Int8Array(e),t,n)}},Mf=class extends et{constructor(e,t,n){super(new Uint8Array(e),t,n)}},bf=class extends et{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Sf=class extends et{constructor(e,t,n){super(new Int16Array(e),t,n)}},Al=class extends et{constructor(e,t,n){super(new Uint16Array(e),t,n)}},wf=class extends et{constructor(e,t,n){super(new Int32Array(e),t,n)}},Rl=class extends et{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Tf=class extends et{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=ol(this.array[e*this.itemSize]);return this.normalized&&(t=bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize]=Ln(t),this}getY(e){let t=ol(this.array[e*this.itemSize+1]);return this.normalized&&(t=bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+1]=Ln(t),this}getZ(e){let t=ol(this.array[e*this.itemSize+2]);return this.normalized&&(t=bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+2]=Ln(t),this}getW(e){let t=ol(this.array[e*this.itemSize+3]);return this.normalized&&(t=bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+3]=Ln(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array)),this.array[e+0]=Ln(t),this.array[e+1]=Ln(n),this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array),r=Ve(r,this.array)),this.array[e+0]=Ln(t),this.array[e+1]=Ln(n),this.array[e+2]=Ln(r),this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array),r=Ve(r,this.array),s=Ve(s,this.array)),this.array[e+0]=Ln(t),this.array[e+1]=Ln(n),this.array[e+2]=Ln(r),this.array[e+3]=Ln(s),this}},Me=class extends et{constructor(e,t,n){super(new Float32Array(e),t,n)}},a2=0,Qn=new Le,xp=new ot,Aa=new A,zn=new ln,Jo=new ln,tn=new A,He=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a2++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fv(e)?Rl:Al)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return xp.lookAt(e),xp.updateMatrix(),this.applyMatrix4(xp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Aa).negate(),this.translate(Aa.x,Aa.y,Aa.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Me(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Jo.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(zn.min,Jo.min),zn.expandByPoint(tn),tn.addVectors(zn.max,Jo.max),zn.expandByPoint(tn)):(zn.expandByPoint(Jo.min),zn.expandByPoint(Jo.max))}zn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(tn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)tn.fromBufferAttribute(o,c),l&&(Aa.fromBufferAttribute(e,c),tn.add(Aa)),r=Math.max(r,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new A,l[C]=new A;let c=new A,h=new A,u=new A,d=new te,p=new te,f=new te,g=new A,m=new A;function v(C,N,z){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,z),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,N),f.fromBufferAttribute(s,z),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let L=1/(p.x*f.y-f.x*p.y);isFinite(L)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(L),o[C].add(g),o[N].add(g),o[z].add(g),l[C].add(m),l[N].add(m),l[z].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,N=x.length;C<N;++C){let z=x[C],L=z.start;for(let D=L,G=L+z.count;D<G;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new A,_=new A,S=new A,b=new A;function T(C){S.fromBufferAttribute(r,C),b.copy(S);let N=o[C];y.copy(N),y.sub(S.multiplyScalar(S.dot(N))).normalize(),_.crossVectors(b,N);let z=_.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,z)}for(let C=0,N=x.length;C<N;++C){let z=x[C],L=z.start;for(let D=L,G=L+z.count;D<G;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new et(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new A,s=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let v=0;v<h;v++)d[f++]=c[p++]}return new et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Og=new Le,ms=new Xr,Qc=new nn,zg=new A,Ra=new A,Ca=new A,Pa=new A,yp=new A,eh=new A,th=new te,nh=new te,ih=new te,Fg=new A,Bg=new A,kg=new A,rh=new A,sh=new A,Mt=class extends ot{constructor(e=new He,t=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){eh.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(yp.fromBufferAttribute(u,e),a?eh.addScaledVector(yp,h):eh.addScaledVector(yp.sub(t),h))}t.add(eh)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Qc.copy(n.boundingSphere),Qc.applyMatrix4(s),ms.copy(e.ray).recast(e.near),Qc.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Qc,zg)===null||ms.origin.distanceToSquared(zg)>(e.far-e.near)**2))return;Og.copy(s).invert(),ms.copy(e.ray).applyMatrix4(Og),n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,ms)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=a[m.materialIndex];for(let x=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));x<y;x+=3)r=ah(this,v,e,n,c,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)r=ah(this,a,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=a[m.materialIndex];for(let x=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<y;x+=3)r=ah(this,v,e,n,c,h,u,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)r=ah(this,a,e,n,c,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function ah(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Ra),i.getVertexPosition(l,Ca),i.getVertexPosition(c,Pa);let h=(function(u,d,p,f,g,m,v,x){let y;if(y=d.side===Sn?f.intersectTriangle(v,m,g,!0,x):f.intersectTriangle(g,m,v,d.side===cr,x),y===null)return null;sh.copy(x),sh.applyMatrix4(u.matrixWorld);let _=p.ray.origin.distanceTo(sh);return _<p.near||_>p.far?null:{distance:_,point:sh.clone(),object:u}})(i,e,t,n,Ra,Ca,Pa,rh);if(h){r&&(th.fromBufferAttribute(r,o),nh.fromBufferAttribute(r,l),ih.fromBufferAttribute(r,c),h.uv=sr.getInterpolation(rh,Ra,Ca,Pa,th,nh,ih,new te)),s&&(th.fromBufferAttribute(s,o),nh.fromBufferAttribute(s,l),ih.fromBufferAttribute(s,c),h.uv1=sr.getInterpolation(rh,Ra,Ca,Pa,th,nh,ih,new te)),a&&(Fg.fromBufferAttribute(a,o),Bg.fromBufferAttribute(a,l),kg.fromBufferAttribute(a,c),h.normal=sr.getInterpolation(rh,Ra,Ca,Pa,Fg,Bg,kg,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new A,materialIndex:0};sr.getNormal(Ra,Ca,Pa,u.normal),h.face=u}return h}var Ns=class i extends He{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(g,m,v,x,y,_,S,b,T,C,N){let z=_/T,L=S/C,D=_/2,G=S/2,J=b/2,O=T+1,H=C+1,j=0,q=0,he=new A;for(let xe=0;xe<H;xe++){let $=xe*L-G;for(let se=0;se<O;se++){let le=se*z-D;he[g]=le*x,he[m]=$*y,he[v]=J,c.push(he.x,he.y,he.z),he[g]=0,he[m]=0,he[v]=b>0?1:-1,h.push(he.x,he.y,he.z),u.push(se/T),u.push(1-xe/C),j+=1}}for(let xe=0;xe<C;xe++)for(let $=0;$<T;$++){let se=d+$+O*xe,le=d+$+O*(xe+1),w=d+($+1)+O*(xe+1),E=d+($+1)+O*xe;l.push(se,le,E),l.push(le,w,E),q+=6}o.addGroup(p,q,N),p+=q,d+=j}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,r,a,2),f("x","z","y",1,-1,e,n,-t,r,a,3),f("x","y","z",1,-1,e,t,n,r,s,4),f("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ya(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=Ya(i[t]);for(let r in n)e[r]=n[r]}return e}function xv(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var yv={clone:Ya,merge:Mn},wn=class extends rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ya(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Za=class extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Us}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fr=new A,Vg=new te,Hg=new te,Ot=class extends Za{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Xa*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Is*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Xa*Math.atan(Math.tan(.5*Is*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z),Fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z)}getViewSize(e,t){return this.getViewBounds(e,Vg,Hg),t.subVectors(Hg,Vg)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Is*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},La=-90,Xh=class extends ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot(La,1,e,t);r.layers=this.layers,this.add(r);let s=new Ot(La,1,e,t);s.layers=this.layers,this.add(s);let a=new Ot(La,1,e,t);a.layers=this.layers,this.add(a);let o=new Ot(La,1,e,t);o.layers=this.layers,this.add(o);let l=new Ot(La,1,e,t);l.layers=this.layers,this.add(l);let c=new Ot(La,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Us)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==wl)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Os=class extends Wt{constructor(e,t,n,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:hr,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jh=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Os(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ns(5,5,5),s=new wn({name:"CubemapFromEquirect",uniforms:Ya(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:0});s.uniforms.tEquirect.value=t;let a=new Mt(r,s),o=t.minFilter;return t.minFilter===ir&&(t.minFilter=Yt),new Xh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},_p=new A,o2=new A,l2=new ze,Ii=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_p.subVectors(n,t).cross(o2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_p),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||l2.getNormalMatrix(e),r=this.coplanarPoint(_p).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new nn,oh=new A,ur=class{constructor(e=new Ii,t=new Ii,n=new Ii,r=new Ii,s=new Ii,a=new Ii){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],f=r[9],g=r[10],m=r[11],v=r[12],x=r[13],y=r[14],_=r[15];if(n[0].setComponents(l-s,d-c,m-p,_-v).normalize(),n[1].setComponents(l+s,d+c,m+p,_+v).normalize(),n[2].setComponents(l+a,d+h,m+f,_+x).normalize(),n[3].setComponents(l-a,d-h,m-f,_-x).normalize(),n[4].setComponents(l-o,d-u,m-g,_-y).normalize(),t===Us)n[5].setComponents(l+o,d+u,m+g,_+y).normalize();else{if(t!==wl)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,g,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(oh.x=r.normal.x>0?e.max.x:e.min.x,oh.y=r.normal.y>0?e.max.y:e.min.y,oh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _v(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function c2(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}t.isInterleavedBufferAttribute&&(t=t.data);let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a._updateRange,h=a.updateRanges;if(i.bindBuffer(o,s),c.count===-1&&h.length===0&&i.bufferSubData(o,0,l),h.length!==0){for(let u=0,d=h.length;u<d;u++){let p=h[u];i.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}c.count!==-1&&(i.bufferSubData(o,c.offset*l.BYTES_PER_ELEMENT,l,c.offset,c.count),c.count=-1),a.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var jr=class i extends He{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],g=[],m=[];for(let v=0;v<h;v++){let x=v*d-a;for(let y=0;y<c;y++){let _=y*u-s;f.push(_,-x,0),g.push(0,0,1),m.push(y/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let x=0;x<o;x++){let y=x+c*v,_=x+c*(v+1),S=x+1+c*(v+1),b=x+1+c*v;p.push(y,_,b),p.push(_,S,b)}this.setIndex(p),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(g,3)),this.setAttribute("uv",new Me(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},je={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},pe={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},xi={basic:{uniforms:Mn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Mn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new ye(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Mn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Mn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Mn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new ye(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Mn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Mn([pe.points,pe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Mn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Mn([pe.common,pe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Mn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Mn([pe.sprite,pe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Mn([pe.common,pe.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Mn([pe.lights,pe.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};xi.physical={uniforms:Mn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var lh={r:0,b:0,g:0},vs=new Vn,h2=new Le;function u2(i,e,t,n,r,s,a){let o=new ye(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function g(m,v){m.getRGB(lh,xv(i)),n.buffers.color.setClear(lh.r,lh.g,lh.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let v=!1,x=f(m);x===null?g(o,h):x&&x.isColor&&(g(x,1),v=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil)},addToRenderList:function(m,v){let x=f(v);x&&(x.isCubeTexture||x.mapping===no)?(c===void 0&&(c=new Mt(new Ns(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Ya(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),vs.copy(v.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h2.makeRotationFromEuler(vs)),c.material.toneMapped=pt.getTransfer(x.colorSpace)!==_t,u===x&&d===x.version&&p===i.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Mt(new jr(2,2),new wn({name:"BackgroundMaterial",uniforms:Ya(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=pt.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function d2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(v){return i.bindVertexArray(v)}function l(v){return i.deleteVertexArray(v)}function c(v){let x=[],y=[],_=[];for(let S=0;S<t;S++)x[S]=0,y[S]=0,_[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:y,attributeDivisors:_,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let x=0,y=v.length;x<y;x++)v[x]=0}function u(v){d(v,0)}function d(v,x){let y=s.newAttributes,_=s.enabledAttributes,S=s.attributeDivisors;y[v]=1,_[v]===0&&(i.enableVertexAttribArray(v),_[v]=1),S[v]!==x&&(i.vertexAttribDivisor(v,x),S[v]=x)}function p(){let v=s.newAttributes,x=s.enabledAttributes;for(let y=0,_=x.length;y<_;y++)x[y]!==v[y]&&(i.disableVertexAttribArray(y),x[y]=0)}function f(v,x,y,_,S,b,T){T===!0?i.vertexAttribIPointer(v,x,y,S,b):i.vertexAttribPointer(v,x,y,_,S,b)}function g(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(v,x,y,_,S){let b=!1,T=(function(C,N,z){let L=z.wireframe===!0,D=n[C.id];D===void 0&&(D={},n[C.id]=D);let G=D[N.id];G===void 0&&(G={},D[N.id]=G);let J=G[L];return J===void 0&&(J=c(i.createVertexArray()),G[L]=J),J})(_,y,x);s!==T&&(s=T,o(s.object)),b=(function(C,N,z,L){let D=s.attributes,G=N.attributes,J=0,O=z.getAttributes();for(let H in O)if(O[H].location>=0){let j=D[H],q=G[H];if(q===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),j===void 0||j.attribute!==q||q&&j.data!==q.data)return!0;J++}return s.attributesNum!==J||s.index!==L})(v,_,y,S),b&&(function(C,N,z,L){let D={},G=N.attributes,J=0,O=z.getAttributes();for(let H in O)if(O[H].location>=0){let j=G[H];j===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(j=C.instanceColor));let q={};q.attribute=j,j&&j.data&&(q.data=j.data),D[H]=q,J++}s.attributes=D,s.attributesNum=J,s.index=L})(v,_,y,S),S!==null&&e.update(S,i.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,(function(C,N,z,L){h();let D=L.attributes,G=z.getAttributes(),J=N.defaultAttributeValues;for(let O in G){let H=G[O];if(H.location>=0){let j=D[O];if(j===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let q=j.normalized,he=j.itemSize,xe=e.get(j);if(xe===void 0)continue;let $=xe.buffer,se=xe.type,le=xe.bytesPerElement,w=se===i.INT||se===i.UNSIGNED_INT||j.gpuType===Nm;if(j.isInterleavedBufferAttribute){let E=j.data,B=E.stride,Y=j.offset;if(E.isInstancedInterleavedBuffer){for(let U=0;U<H.locationSize;U++)d(H.location+U,E.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=E.meshPerAttribute*E.count)}else for(let U=0;U<H.locationSize;U++)u(H.location+U);i.bindBuffer(i.ARRAY_BUFFER,$);for(let U=0;U<H.locationSize;U++)f(H.location+U,he/H.locationSize,se,q,B*le,(Y+he/H.locationSize*U)*le,w)}else{if(j.isInstancedBufferAttribute){for(let E=0;E<H.locationSize;E++)d(H.location+E,j.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let E=0;E<H.locationSize;E++)u(H.location+E);i.bindBuffer(i.ARRAY_BUFFER,$);for(let E=0;E<H.locationSize;E++)f(H.location+E,he/H.locationSize,se,q,he*le,he/H.locationSize*E*le,w)}}else if(J!==void 0){let q=J[O];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(H.location,q);break;case 3:i.vertexAttrib3fv(H.location,q);break;case 4:i.vertexAttrib4fv(H.location,q);break;default:i.vertexAttrib1fv(H.location,q)}}}}p()})(v,x,y,_),S!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let v in n){let x=n[v];for(let y in x){let _=x[y];for(let S in _)l(_[S].object),delete _[S];delete x[y]}delete n[v]}},releaseStatesOfGeometry:function(v){if(n[v.id]===void 0)return;let x=n[v.id];for(let y in x){let _=x[y];for(let S in _)l(_[S].object),delete _[S];delete x[y]}delete n[v.id]},releaseStatesOfProgram:function(v){for(let x in n){let y=n[x];if(y[v.id]===void 0)continue;let _=y[v.id];for(let S in _)l(_[S].object),delete _[S];delete y[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function p2(i,e,t){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let c=0;c<o;c++)this.render(s[c],a[c]);else{l.multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let h=0;h<o;h++)c+=a[h];t.update(c,n,1)}},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u];for(let u=0;u<l.length;u++)t.update(h,n,l[u])}}}function f2(i,e,t,n){let r;function s(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(u){return u===ti||n.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let d=u===ic&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Wr&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==ei&&!d)},precision:a,logarithmicDepthBuffer:l,maxTextures:c,maxVertexTextures:h,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:h>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function m2(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Ii,o=new ze,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=d+4*f,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,y=d;x!==f;++x,y+=4)a.copy(h[x]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!r||p===null||p.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let v=s?0:n,x=4*v,y=m.clippingState||null;l.value=y,y=c(p,u,x,d);for(let _=0;_!==x;++_)y[_]=t[_];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function g2(i){let e=new WeakMap;function t(r,s){return s===pl?r.mapping=hr:s===fl&&(r.mapping=Gr),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===pl||s===fl){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new jh(a.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var Ja=class extends Za{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gg=[.125,.215,.35,.446,.526,.582],Ko=20,Mp=new Ja,Wg=new ye,bp=null,Sp=0,wp=0,Tp=!1,Es=(1+Math.sqrt(5))/2,Ia=1/Es,Xg=[new A(-Es,Ia,0),new A(Es,Ia,0),new A(-Ia,0,Es),new A(Ia,0,Es),new A(0,Es,-Ia),new A(0,Es,Ia),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Cl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){bp=this._renderer.getRenderTarget(),Sp=this._renderer.getActiveCubeFace(),wp=this._renderer.getActiveMipmapLevel(),Tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bp,Sp,wp),this._renderer.xr.enabled=Tp,e.scissorTest=!1,ch(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===Gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bp=this._renderer.getRenderTarget(),Sp=this._renderer.getActiveCubeFace(),wp=this._renderer.getActiveMipmapLevel(),Tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:ic,format:ti,colorSpace:dr,depthBuffer:!1},r=jg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jg(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+Gg.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=Gg[d-a+4-1]:d===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,v=1+g,x=[m,m,v,m,v,v,m,m,v,v,m,v],y=6,_=6,S=3,b=2,T=1,C=new Float32Array(S*_*y),N=new Float32Array(b*_*y),z=new Float32Array(T*_*y);for(let D=0;D<y;D++){let G=D%3*2/3-1,J=D>2?0:-1,O=[G,J,0,G+2/3,J,0,G+2/3,J+1,0,G,J,0,G+2/3,J+1,0,G,J+1,0];C.set(O,S*_*D),N.set(x,b*_*D);let H=[D,D,D,D,D,D];z.set(H,T*_*D)}let L=new He;L.setAttribute("position",new et(C,S)),L.setAttribute("uv",new et(N,b)),L.setAttribute("faceIndex",new et(z,T)),o.push(L),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ko),h=new A(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Ko,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Gm(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,Mp)}_sceneToCubeUV(e,t,n,r){let s=new Ot(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Wg),l.toneMapping=or,l.autoClear=!1;let u=new ni({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),d=new Mt(new Ns,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(Wg),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(s.up.set(0,a[g],0),s.lookAt(o[g],0,0)):m===1?(s.up.set(0,0,a[g]),s.lookAt(0,o[g],0)):(s.up.set(0,a[g],0),s.lookAt(0,0,o[g]));let v=this._cubeSize;ch(r,m*v,g>2?v:0,v,v),l.setRenderTarget(r),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===hr||e.mapping===Gr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qg());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Mt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;ch(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Mp)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Xg[(r-s-1)%Xg.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Mt(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):Ko;g>Ko&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],v=0;for(let _=0;_<Ko;++_){let S=_/f,b=Math.exp(-S*S/2);m.push(b),_===0?v+=b:_<g&&(v+=2*b)}for(let _=0;_<m.length;_++)m[_]=m[_]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;let y=this._sizeLods[r];ch(t,3*y*(r>x-4?r-x+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,Mp)}};function jg(i,e,t){let n=new kn(i,e,t);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ch(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function qg(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gm(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yg(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Gm(){return`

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
	`}function v2(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===pl||s===fl,o=s===hr||s===Gr;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Cl(i)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Cl(i)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",n),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function x2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function y2(i,e,t,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let m=0,v=g.length;m<v;m+=3){let x=g[m+0],y=g[m+1],_=g[m+2];c.push(x,y,y,_,_,x)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,v=g.length/3-1;m<v;m+=3){let x=m+0,y=m+1,_=m+2;c.push(x,y,y,_,_,x)}}}let p=new(fv(c)?Rl:Al)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],i.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function _2(i,e,t){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let u=0;u<c;u++)this.render(o[u]/s,l[u]);else{h.multiDrawElementsWEBGL(n,l,0,r,o,0,c);let u=0;for(let d=0;d<c;d++)u+=l[d];t.update(u,n,1)}},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p];for(let p=0;p<h.length;p++)t.update(d,n,h[p])}}}function M2(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function b2(i,e,t){let n=new WeakMap,r=new ft;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let C=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),f===!0&&(x=3);let y=a.attributes.position.count*x,_=1;y>e.maxTextureSize&&(_=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*_*4*h),b=new ja(S,y,_,h);b.type=ei,b.needsUpdate=!0;let T=4*x;for(let N=0;N<h;N++){let z=g[N],L=m[N],D=v[N],G=y*_*4*N;for(let J=0;J<z.count;J++){let O=J*T;d===!0&&(r.fromBufferAttribute(z,J),S[G+O+0]=r.x,S[G+O+1]=r.y,S[G+O+2]=r.z,S[G+O+3]=0),p===!0&&(r.fromBufferAttribute(L,J),S[G+O+4]=r.x,S[G+O+5]=r.y,S[G+O+6]=r.z,S[G+O+7]=0),f===!0&&(r.fromBufferAttribute(D,J),S[G+O+8]=r.x,S[G+O+9]=r.y,S[G+O+10]=r.z,S[G+O+11]=D.itemSize===4?r.w:1)}}u={count:h,texture:b,size:new te(y,_)},n.set(a,u),a.addEventListener("dispose",C)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function S2(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Pl=class extends Wt{constructor(e,t,n,r,s,a,o,l,c,h){if((h=h!==void 0?h:Ls)!==Ls&&h!==Wa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ls&&(n=Ds),n===void 0&&h===Wa&&(n=io),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Gt,this.minFilter=l!==void 0?l:Gt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mv=new Wt,bv=new Pl(1,1);bv.compareFunction=515;var Sv=new ja,wv=new El,Tv=new Os,Zg=[],Jg=[],Kg=new Float32Array(16),$g=new Float32Array(9),Qg=new Float32Array(4);function ro(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Zg[r];if(s===void 0&&(s=new Float32Array(r),Zg[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function td(i,e){let t=Jg[e];t===void 0&&(t=new Int32Array(e),Jg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function w2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function T2(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function E2(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function A2(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function R2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Qg.set(n),i.uniformMatrix2fv(this.addr,!1,Qg),Jt(t,n)}}function C2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;$g.set(n),i.uniformMatrix3fv(this.addr,!1,$g),Jt(t,n)}}function P2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Kg.set(n),i.uniformMatrix4fv(this.addr,!1,Kg),Jt(t,n)}}function L2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function I2(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function D2(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function U2(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function N2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function O2(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function z2(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function F2(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function B2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s=this.type===i.SAMPLER_2D_SHADOW?bv:Mv;t.setTexture2D(e||s,r)}function k2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||wv,r)}function V2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Tv,r)}function H2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Sv,r)}function G2(i,e){i.uniform1fv(this.addr,e)}function W2(i,e){let t=ro(e,this.size,2);i.uniform2fv(this.addr,t)}function X2(i,e){let t=ro(e,this.size,3);i.uniform3fv(this.addr,t)}function j2(i,e){let t=ro(e,this.size,4);i.uniform4fv(this.addr,t)}function q2(i,e){let t=ro(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Y2(i,e){let t=ro(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Z2(i,e){let t=ro(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function J2(i,e){i.uniform1iv(this.addr,e)}function K2(i,e){i.uniform2iv(this.addr,e)}function $2(i,e){i.uniform3iv(this.addr,e)}function Q2(i,e){i.uniform4iv(this.addr,e)}function eb(i,e){i.uniform1uiv(this.addr,e)}function tb(i,e){i.uniform2uiv(this.addr,e)}function nb(i,e){i.uniform3uiv(this.addr,e)}function ib(i,e){i.uniform4uiv(this.addr,e)}function rb(i,e,t){let n=this.cache,r=e.length,s=td(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Mv,s[a])}function sb(i,e,t){let n=this.cache,r=e.length,s=td(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||wv,s[a])}function ab(i,e,t){let n=this.cache,r=e.length,s=td(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Tv,s[a])}function ob(i,e,t){let n=this.cache,r=e.length,s=td(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Jt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Sv,s[a])}var Ef=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return w2;case 35664:return T2;case 35665:return E2;case 35666:return A2;case 35674:return R2;case 35675:return C2;case 35676:return P2;case 5124:case 35670:return L2;case 35667:case 35671:return I2;case 35668:case 35672:return D2;case 35669:case 35673:return U2;case 5125:return N2;case 36294:return O2;case 36295:return z2;case 36296:return F2;case 35678:case 36198:case 36298:case 36306:case 35682:return B2;case 35679:case 36299:case 36307:return k2;case 35680:case 36300:case 36308:case 36293:return V2;case 36289:case 36303:case 36311:case 36292:return H2}})(t.type)}},Af=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return G2;case 35664:return W2;case 35665:return X2;case 35666:return j2;case 35674:return q2;case 35675:return Y2;case 35676:return Z2;case 5124:case 35670:return J2;case 35667:case 35671:return K2;case 35668:case 35672:return $2;case 35669:case 35673:return Q2;case 5125:return eb;case 36294:return tb;case 36295:return nb;case 36296:return ib;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return sb;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return ob}})(t.type)}},Rf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Ep=/(\w+)(\])?(\[|\.)?/g;function e1(i,e){i.seq.push(e),i.map[e.id]=e}function lb(i,e,t){let n=i.name,r=n.length;for(Ep.lastIndex=0;;){let s=Ep.exec(n),a=Ep.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){e1(t,c===void 0?new Ef(o,i,e):new Af(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new Rf(o),e1(t,h)),t=h}}}var Ga=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);lb(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function t1(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cb=37297,hb=0;function n1(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(i.getShaderSource(e),a)}return r}function ub(i,e){let t=(function(n){let r=pt.getPrimaries(pt.workingColorSpace),s=pt.getPrimaries(n),a;switch(r===s?a="":r===bl&&s===Ml?a="LinearDisplayP3ToLinearSRGB":r===Ml&&s===bl&&(a="LinearSRGBToLinearDisplayP3"),n){case dr:case rc:return[a,"LinearTransferOETF"];case In:case ed:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function db(i,e){let t;switch(e){case sv:t="Linear";break;case av:t="Reinhard";break;case ov:t="OptimizedCineon";break;case lv:t="ACESFilmic";break;case hv:t="AgX";break;case uv:t="Neutral";break;case cv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function $o(i){return i!==""}function i1(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function r1(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cf(i){return i.replace(pb,mb)}var fb=new Map;function mb(i,e){let t=je[e];if(t===void 0){let n=fb.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Cf(t)}var gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s1(i){return i.replace(gb,vb)}function vb(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function a1(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function xb(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(L){let D="SHADOWMAP_TYPE_BASIC";return L.shadowMapType===Im?D="SHADOWMAP_TYPE_PCF":L.shadowMapType===nv?D="SHADOWMAP_TYPE_PCF_SOFT":L.shadowMapType===Li&&(D="SHADOWMAP_TYPE_VSM"),D})(t),c=(function(L){let D="ENVMAP_TYPE_CUBE";if(L.envMap)switch(L.envMapMode){case hr:case Gr:D="ENVMAP_TYPE_CUBE";break;case no:D="ENVMAP_TYPE_CUBE_UV"}return D})(t),h=(function(L){let D="ENVMAP_MODE_REFLECTION";return L.envMap&&L.envMapMode===Gr&&(D="ENVMAP_MODE_REFRACTION"),D})(t),u=(function(L){let D="ENVMAP_BLENDING_NONE";if(L.envMap)switch(L.combine){case nc:D="ENVMAP_BLENDING_MULTIPLY";break;case iv:D="ENVMAP_BLENDING_MIX";break;case rv:D="ENVMAP_BLENDING_ADD"}return D})(t),d=(function(L){let D=L.envMapCubeUVHeight;if(D===null)return null;let G=Math.log2(D)-2,J=1/D;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:J,maxMip:G}})(t),p=(function(L){return[L.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",L.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)})(t),f=(function(L){let D=[];for(let G in L){let J=L[G];J!==!1&&D.push("#define "+G+" "+J)}return D.join(`
`)})(s),g=r.createProgram(),m,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($o).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($o).join(`
`),v.length>0&&(v+=`
`)):(m=[a1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),v=[a1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==or?"#define TONE_MAPPING":"",t.toneMapping!==or?je.tonemapping_pars_fragment:"",t.toneMapping!==or?db("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,ub("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),a=Cf(a),a=i1(a,t),a=r1(a,t),o=Cf(o),o=i1(o,t),o=r1(o,t),a=s1(a),o=s1(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=x+m+a,_=x+v+o,S=t1(r,r.VERTEX_SHADER,y),b=t1(r,r.FRAGMENT_SHADER,_);function T(L){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(g).trim(),G=r.getShaderInfoLog(S).trim(),J=r.getShaderInfoLog(b).trim(),O=!0,H=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,S,b);else{let j=n1(r,S,"vertex"),q=n1(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+j+`
`+q)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):G!==""&&J!==""||(H=!1);H&&(L.diagnostics={runnable:O,programLog:D,vertexShader:{log:G,prefix:m},fragmentShader:{log:J,prefix:v}})}r.deleteShader(S),r.deleteShader(b),C=new Ga(r,g),N=(function(D,G){let J={},O=D.getProgramParameter(G,D.ACTIVE_ATTRIBUTES);for(let H=0;H<O;H++){let j=D.getActiveAttrib(G,H),q=j.name,he=1;j.type===D.FLOAT_MAT2&&(he=2),j.type===D.FLOAT_MAT3&&(he=3),j.type===D.FLOAT_MAT4&&(he=4),J[q]={type:j.type,location:D.getAttribLocation(G,q),locationSize:he}}return J})(r,g)}let C,N;r.attachShader(g,S),r.attachShader(g,b),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g),this.getUniforms=function(){return C===void 0&&T(this),C},this.getAttributes=function(){return N===void 0&&T(this),N};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(g,cb)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=b,this}var yb=0,Pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lf(e),t.set(e,n)),n}},Lf=class{constructor(e){this.id=yb++,this.code=e,this.usedTimes=0}};function _b(i,e,t,n,r,s,a){let o=new qa,l=new Pf,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,x,y,_){let S=y.fog,b=_.geometry,T=m.isMeshStandardMaterial?y.environment:null,C=(m.isMeshStandardMaterial?t:e).get(m.envMap||T),N=C&&C.mapping===no?C.image.height:null,z=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let L=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,D=L!==void 0?L.length:0,G,J,O,H,j=0;if(b.morphAttributes.position!==void 0&&(j=1),b.morphAttributes.normal!==void 0&&(j=2),b.morphAttributes.color!==void 0&&(j=3),z){let hs=xi[z];G=hs.vertexShader,J=hs.fragmentShader}else G=m.vertexShader,J=m.fragmentShader,l.update(m),O=l.getVertexShaderID(m),H=l.getFragmentShaderID(m);let q=i.getRenderTarget(),he=_.isInstancedMesh===!0,xe=_.isBatchedMesh===!0,$=!!m.map,se=!!m.matcap,le=!!C,w=!!m.aoMap,E=!!m.lightMap,B=!!m.bumpMap,Y=!!m.normalMap,U=!!m.displacementMap,P=!!m.emissiveMap,k=!!m.metalnessMap,M=!!m.roughnessMap,I=m.anisotropy>0,V=m.clearcoat>0,F=m.dispersion>0,W=m.iridescence>0,ae=m.sheen>0,re=m.transmission>0,ie=I&&!!m.anisotropyMap,be=V&&!!m.clearcoatMap,fe=V&&!!m.clearcoatNormalMap,we=V&&!!m.clearcoatRoughnessMap,Ne=W&&!!m.iridescenceMap,qe=W&&!!m.iridescenceThicknessMap,Ee=ae&&!!m.sheenColorMap,Oe=ae&&!!m.sheenRoughnessMap,Ye=!!m.specularMap,yt=!!m.specularColorMap,Ce=!!m.specularIntensityMap,rt=re&&!!m.transmissionMap,Ze=re&&!!m.thicknessMap,Ct=!!m.gradientMap,Ut=!!m.alphaMap,Ci=m.alphaTest>0,Z=!!m.alphaHash,Lr=!!m.extensions,Zn=or;m.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(Zn=i.toneMapping));let mt={shaderID:z,shaderType:m.type,shaderName:m.name,vertexShader:G,fragmentShader:J,defines:m.defines,customVertexShaderID:O,customFragmentShaderID:H,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:xe,instancing:he,instancingColor:he&&_.instanceColor!==null,instancingMorph:he&&_.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:dr,alphaToCoverage:!!m.alphaToCoverage,map:$,matcap:se,envMap:le,envMapMode:le&&C.mapping,envMapCubeUVHeight:N,aoMap:w,lightMap:E,bumpMap:B,normalMap:Y,displacementMap:d&&U,emissiveMap:P,normalMapObjectSpace:Y&&m.normalMapType===1,normalMapTangentSpace:Y&&m.normalMapType===0,metalnessMap:k,roughnessMap:M,anisotropy:I,anisotropyMap:ie,clearcoat:V,clearcoatMap:be,clearcoatNormalMap:fe,clearcoatRoughnessMap:we,dispersion:F,iridescence:W,iridescenceMap:Ne,iridescenceThicknessMap:qe,sheen:ae,sheenColorMap:Ee,sheenRoughnessMap:Oe,specularMap:Ye,specularColorMap:yt,specularIntensityMap:Ce,transmission:re,transmissionMap:rt,thicknessMap:Ze,gradientMap:Ct,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Ut,alphaTest:Ci,alphaHash:Z,combine:m.combine,mapUv:$&&g(m.map.channel),aoMapUv:w&&g(m.aoMap.channel),lightMapUv:E&&g(m.lightMap.channel),bumpMapUv:B&&g(m.bumpMap.channel),normalMapUv:Y&&g(m.normalMap.channel),displacementMapUv:U&&g(m.displacementMap.channel),emissiveMapUv:P&&g(m.emissiveMap.channel),metalnessMapUv:k&&g(m.metalnessMap.channel),roughnessMapUv:M&&g(m.roughnessMap.channel),anisotropyMapUv:ie&&g(m.anisotropyMap.channel),clearcoatMapUv:be&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:fe&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&g(m.sheenRoughnessMap.channel),specularMapUv:Ye&&g(m.specularMap.channel),specularColorMapUv:yt&&g(m.specularColorMap.channel),specularIntensityMapUv:Ce&&g(m.specularIntensityMap.channel),transmissionMapUv:rt&&g(m.transmissionMap.channel),thicknessMapUv:Ze&&g(m.thicknessMap.channel),alphaMapUv:Ut&&g(m.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(Y||I),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!b.attributes.uv&&($||Ut),fog:!!S,useFog:m.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:_.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:j,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zn,useLegacyLights:i._useLegacyLights,decodeVideoTexture:$&&m.map.isVideoTexture===!0&&pt.getTransfer(m.map.colorSpace)===_t,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Sn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Lr&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Lr&&m.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)v.push(x),v.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)})(v,m),(function(x,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.skinning&&o.enable(4),y.morphTargets&&o.enable(5),y.morphNormals&&o.enable(6),y.morphColors&&o.enable(7),y.premultipliedAlpha&&o.enable(8),y.shadowMapEnabled&&o.enable(9),y.useLegacyLights&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.alphaToCoverage&&o.enable(20),x.push(o.mask)})(v,m),v.push(i.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],x;if(v){let y=xi[v];x=yv.clone(y.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,v){let x;for(let y=0,_=h.length;y<_;y++){let S=h[y];if(S.cacheKey===v){x=S,++x.usedTimes;break}}return x===void 0&&(x=new xb(i,v,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Mb(){let i=new WeakMap;return{get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function bb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function o1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function l1(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,l,c,h,u){let d=i[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},i[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=i.length;a<o;a++){let l=i[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||bb),n.length>1&&n.sort(o||o1),r.length>1&&r.sort(o||o1)}}}function Sb(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new l1,i.set(e,[r])):t>=n.length?(r=new l1,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function wb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new ye};break;case"SpotLight":t={position:new A,direction:new A,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new A,halfWidth:new A,halfHeight:new A}}return i[e.id]=t,t}}}var Tb=0;function Eb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ab(i){let e=new wb,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":c={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new A);let r=new A,s=new Le,a=new Le;return{setup:function(o,l){let c=0,h=0,u=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,p=0,f=0,g=0,m=0,v=0,x=0,y=0,_=0,S=0,b=0;o.sort(Eb);let T=l===!0?Math.PI:1;for(let N=0,z=o.length;N<z;N++){let L=o[N],D=L.color,G=L.intensity,J=L.distance,O=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)c+=D.r*G*T,h+=D.g*G*T,u+=D.b*G*T;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],G);b++}else if(L.isDirectionalLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity*T),L.castShadow){let j=L.shadow,q=t.get(L);q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=L.shadow.matrix,v++}n.directional[d]=H,d++}else if(L.isSpotLight){let H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(D).multiplyScalar(G*T),H.distance=J,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[f]=H;let j=L.shadow;if(L.map&&(n.spotLightMap[_]=L.map,_++,j.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[f]=j.matrix,L.castShadow){let q=t.get(L);q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.spotShadow[f]=q,n.spotShadowMap[f]=O,y++}f++}else if(L.isRectAreaLight){let H=e.get(L);H.color.copy(D).multiplyScalar(G),H.halfWidth.set(.5*L.width,0,0),H.halfHeight.set(0,.5*L.height,0),n.rectArea[g]=H,g++}else if(L.isPointLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity*T),H.distance=L.distance,H.decay=L.decay,L.castShadow){let j=L.shadow,q=t.get(L);q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=L.shadow.matrix,x++}n.point[p]=H,p++}else if(L.isHemisphereLight){let H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(G*T),H.groundColor.copy(L.groundColor).multiplyScalar(G*T),n.hemi[m]=H,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=u;let C=n.hash;C.directionalLength===d&&C.pointLength===p&&C.spotLength===f&&C.rectAreaLength===g&&C.hemiLength===m&&C.numDirectionalShadows===v&&C.numPointShadows===x&&C.numSpotShadows===y&&C.numSpotMaps===_&&C.numLightProbes===b||(n.directional.length=d,n.spot.length=f,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+_-S,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=b,C.directionalLength=d,C.pointLength=p,C.spotLength=f,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=v,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=_,C.numLightProbes=b,n.version=Tb++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let v=o[g];if(v.isDirectionalLight){let x=n.directional[c];x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),c++}else if(v.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),u++}else if(v.isRectAreaLight){let x=n.rectArea[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),a.identity(),s.copy(v.matrixWorld),s.premultiply(f),a.extractRotation(s),x.halfWidth.set(.5*v.width,0,0),x.halfHeight.set(0,.5*v.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(f),p++}}},state:n}}function c1(i){let e=new Ab(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(s){e.setup(t,s)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Rb(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new c1(i),e.set(t,[s])):n>=r.length?(s=new c1(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}var Ll=class extends rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Il=class extends rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cb(i,e,t){let n=new ur,r=new te,s=new te,a=new ft,o=new Ll({depthPacking:3201}),l=new Il,c={},h=t.maxTextureSize,u={[cr]:Sn,[Sn]:cr,2:2},d=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new He;f.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Mt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Im;let v=this.type;function x(b,T){let C=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new kn(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,C,d,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,C,p,g,null)}function y(b,T,C,N){let z=null,L=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)z=L;else if(z=C.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let D=z.uuid,G=T.uuid,J=c[D];J===void 0&&(J={},c[D]=J);let O=J[G];O===void 0&&(O=z.clone(),J[G]=O,T.addEventListener("dispose",S)),z=O}return z.visible=T.visible,z.wireframe=T.wireframe,z.side=N===Li?T.shadowSide!==null?T.shadowSide:T.side:T.shadowSide!==null?T.shadowSide:u[T.side],z.alphaMap=T.alphaMap,z.alphaTest=T.alphaTest,z.map=T.map,z.clipShadows=T.clipShadows,z.clippingPlanes=T.clippingPlanes,z.clipIntersection=T.clipIntersection,z.displacementMap=T.displacementMap,z.displacementScale=T.displacementScale,z.displacementBias=T.displacementBias,z.wireframeLinewidth=T.wireframeLinewidth,z.linewidth=T.linewidth,C.isPointLight===!0&&z.isMeshDistanceMaterial===!0&&(i.properties.get(z).light=C),z}function _(b,T,C,N,z){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&z===Li)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let D=e.update(b),G=b.material;if(Array.isArray(G)){let J=D.groups;for(let O=0,H=J.length;O<H;O++){let j=J[O],q=G[j.materialIndex];if(q&&q.visible){let he=y(b,q,N,z);b.onBeforeShadow(i,b,T,C,D,he,j),i.renderBufferDirect(C,null,D,he,b,j),b.onAfterShadow(i,b,T,C,D,he,j)}}}else if(G.visible){let J=y(b,G,N,z);b.onBeforeShadow(i,b,T,C,D,J,null),i.renderBufferDirect(C,null,D,J,b,null),b.onAfterShadow(i,b,T,C,D,J,null)}}let L=b.children;for(let D=0,G=L.length;D<G;D++)_(L[D],T,C,N,z)}function S(b){b.target.removeEventListener("dispose",S);for(let T in c){let C=c[T],N=b.target.uuid;N in C&&(C[N].dispose(),delete C[N])}}this.render=function(b,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let N=i.getRenderTarget(),z=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(0),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let G=v!==Li&&this.type===Li,J=v===Li&&this.type!==Li;for(let O=0,H=b.length;O<H;O++){let j=b[O],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let he=q.getFrameExtents();if(r.multiply(he),s.copy(q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/he.x),r.x=s.x*he.x,q.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/he.y),r.y=s.y*he.y,q.mapSize.y=s.y)),q.map===null||G===!0||J===!0){let $=this.type!==Li?{minFilter:Gt,magFilter:Gt}:{};q.map!==null&&q.map.dispose(),q.map=new kn(r.x,r.y,$),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let xe=q.getViewportCount();for(let $=0;$<xe;$++){let se=q.getViewport($);a.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),D.viewport(a),q.updateMatrices(j,$),n=q.getFrustum(),_(T,C,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===Li&&x(q,C),q.needsUpdate=!1}v=this.type,m.needsUpdate=!1,i.setRenderTarget(N,z,L)}}function Pb(i){let e=new function(){let M=!1,I=new ft,V=null,F=new ft(0,0,0,0);return{setMask:function(W){V===W||M||(i.colorMask(W,W,W,W),V=W)},setLocked:function(W){M=W},setClear:function(W,ae,re,ie,be){be===!0&&(W*=ie,ae*=ie,re*=ie),I.set(W,ae,re,ie),F.equals(I)===!1&&(i.clearColor(W,ae,re,ie),F.copy(I))},reset:function(){M=!1,V=null,F.set(-1,0,0,0)}}},t=new function(){let M=!1,I=null,V=null,F=null;return{setTest:function(W){W?le(i.DEPTH_TEST):w(i.DEPTH_TEST)},setMask:function(W){I===W||M||(i.depthMask(W),I=W)},setFunc:function(W){if(V!==W){switch(W){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}V=W}},setLocked:function(W){M=W},setClear:function(W){F!==W&&(i.clearDepth(W),F=W)},reset:function(){M=!1,I=null,V=null,F=null}}},n=new function(){let M=!1,I=null,V=null,F=null,W=null,ae=null,re=null,ie=null,be=null;return{setTest:function(fe){M||(fe?le(i.STENCIL_TEST):w(i.STENCIL_TEST))},setMask:function(fe){I===fe||M||(i.stencilMask(fe),I=fe)},setFunc:function(fe,we,Ne){V===fe&&F===we&&W===Ne||(i.stencilFunc(fe,we,Ne),V=fe,F=we,W=Ne)},setOp:function(fe,we,Ne){ae===fe&&re===we&&ie===Ne||(i.stencilOp(fe,we,Ne),ae=fe,re=we,ie=Ne)},setLocked:function(fe){M=fe},setClear:function(fe){be!==fe&&(i.clearStencil(fe),be=fe)},reset:function(){M=!1,I=null,V=null,F=null,W=null,ae=null,re=null,ie=null,be=null}}},r=new WeakMap,s=new WeakMap,a={},o={},l=new WeakMap,c=[],h=null,u=!1,d=null,p=null,f=null,g=null,m=null,v=null,x=null,y=new ye(0,0,0),_=0,S=!1,b=null,T=null,C=null,N=null,z=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,G=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(J)[1]),D=G>=1):J.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),D=G>=2);let O=null,H={},j=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),he=new ft().fromArray(j),xe=new ft().fromArray(q);function $(M,I,V,F){let W=new Uint8Array(4),ae=i.createTexture();i.bindTexture(M,ae),i.texParameteri(M,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(M,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<V;re++)M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?i.texImage3D(I,0,i.RGBA,1,1,F,0,i.RGBA,i.UNSIGNED_BYTE,W):i.texImage2D(I+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,W);return ae}let se={};function le(M){a[M]!==!0&&(i.enable(M),a[M]=!0)}function w(M){a[M]!==!1&&(i.disable(M),a[M]=!1)}se[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),e.setClear(0,0,0,1),t.setClear(1),n.setClear(0),le(i.DEPTH_TEST),t.setFunc(3),U(!1),P(1),le(i.CULL_FACE),Y(0);let E={[Vr]:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};E[103]=i.MIN,E[104]=i.MAX;let B={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,[Vh]:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,[Hh]:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function Y(M,I,V,F,W,ae,re,ie,be,fe){if(M!==0){if(u===!1&&(le(i.BLEND),u=!0),M===5)W=W||I,ae=ae||V,re=re||F,I===p&&W===m||(i.blendEquationSeparate(E[I],E[W]),p=I,m=W),V===f&&F===g&&ae===v&&re===x||(i.blendFuncSeparate(B[V],B[F],B[ae],B[re]),f=V,g=F,v=ae,x=re),ie.equals(y)!==!1&&be===_||(i.blendColor(ie.r,ie.g,ie.b,be),y.copy(ie),_=be),d=M,S=!1;else if(M!==d||fe!==S){if(p===Vr&&m===Vr||(i.blendEquation(i.FUNC_ADD),p=Vr,m=Vr),fe)switch(M){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}f=null,g=null,v=null,x=null,y.set(0,0,0),_=0,d=M,S=fe}}else u===!0&&(w(i.BLEND),u=!1)}function U(M){b!==M&&(M?i.frontFace(i.CW):i.frontFace(i.CCW),b=M)}function P(M){M!==0?(le(i.CULL_FACE),M!==T&&(M===1?i.cullFace(i.BACK):M===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):w(i.CULL_FACE),T=M}function k(M,I,V){M?(le(i.POLYGON_OFFSET_FILL),N===I&&z===V||(i.polygonOffset(I,V),N=I,z=V)):w(i.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:t,stencil:n},enable:le,disable:w,bindFramebuffer:function(M,I){return o[M]!==I&&(i.bindFramebuffer(M,I),o[M]=I,M===i.DRAW_FRAMEBUFFER&&(o[i.FRAMEBUFFER]=I),M===i.FRAMEBUFFER&&(o[i.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(M,I){let V=c,F=!1;if(M){V=l.get(I),V===void 0&&(V=[],l.set(I,V));let W=M.textures;if(V.length!==W.length||V[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,re=W.length;ae<re;ae++)V[ae]=i.COLOR_ATTACHMENT0+ae;V.length=W.length,F=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,F=!0);F&&i.drawBuffers(V)},useProgram:function(M){return h!==M&&(i.useProgram(M),h=M,!0)},setBlending:Y,setMaterial:function(M,I){M.side===2?w(i.CULL_FACE):le(i.CULL_FACE);let V=M.side===Sn;I&&(V=!V),U(V),M.blending===1&&M.transparent===!1?Y(0):Y(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),t.setFunc(M.depthFunc),t.setTest(M.depthTest),t.setMask(M.depthWrite),e.setMask(M.colorWrite);let F=M.stencilWrite;n.setTest(F),F&&(n.setMask(M.stencilWriteMask),n.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),n.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),k(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):w(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:U,setCullFace:P,setLineWidth:function(M){M!==C&&(D&&i.lineWidth(M),C=M)},setPolygonOffset:k,setScissorTest:function(M){M?le(i.SCISSOR_TEST):w(i.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=i.TEXTURE0+L-1),O!==M&&(i.activeTexture(M),O=M)},bindTexture:function(M,I,V){V===void 0&&(V=O===null?i.TEXTURE0+L-1:O);let F=H[V];F===void 0&&(F={type:void 0,texture:void 0},H[V]=F),F.type===M&&F.texture===I||(O!==V&&(i.activeTexture(V),O=V),i.bindTexture(M,I||se[M]),F.type=M,F.texture=I)},unbindTexture:function(){let M=H[O];M!==void 0&&M.type!==void 0&&(i.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,I){let V=s.get(I);V===void 0&&(V=new WeakMap,s.set(I,V));let F=V.get(M);F===void 0&&(F=i.getUniformBlockIndex(I,M.name),V.set(M,F))},uniformBlockBinding:function(M,I){let V=s.get(I).get(M);r.get(I)!==V&&(i.uniformBlockBinding(I,V,M.__bindingPointIndex),r.set(I,V))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){he.equals(M)===!1&&(i.scissor(M.x,M.y,M.z,M.w),he.copy(M))},viewport:function(M){xe.equals(M)===!1&&(i.viewport(M.x,M.y,M.z,M.w),xe.copy(M))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),a={},O=null,H={},o={},l=new WeakMap,c=[],h=null,u=!1,d=null,p=null,f=null,g=null,m=null,v=null,x=null,y=new ye(0,0,0),_=0,S=!1,b=null,T=null,C=null,N=null,z=null,he.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),e.reset(),t.reset(),n.reset()}}}function Lb(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,E){return p?new OffscreenCanvas(w,E):Tl("canvas")}function g(w,E,B){let Y=1,U=le(w);if((U.width>B||U.height>B)&&(Y=B/Math.max(U.width,U.height)),Y<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let P=Math.floor(Y*U.width),k=Math.floor(Y*U.height);u===void 0&&(u=f(P,k));let M=E?f(P,k):u;return M.width=P,M.height=k,M.getContext("2d").drawImage(w,0,0,P,k),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+P+"x"+k+")."),M}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),w}return w}function m(w){return w.generateMipmaps&&w.minFilter!==Gt&&w.minFilter!==Yt}function v(w){i.generateMipmap(w)}function x(w,E,B,Y,U=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let P=E;if(E===i.RED&&(B===i.FLOAT&&(P=i.R32F),B===i.HALF_FLOAT&&(P=i.R16F),B===i.UNSIGNED_BYTE&&(P=i.R8)),E===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(P=i.R8UI),B===i.UNSIGNED_SHORT&&(P=i.R16UI),B===i.UNSIGNED_INT&&(P=i.R32UI),B===i.BYTE&&(P=i.R8I),B===i.SHORT&&(P=i.R16I),B===i.INT&&(P=i.R32I)),E===i.RG&&(B===i.FLOAT&&(P=i.RG32F),B===i.HALF_FLOAT&&(P=i.RG16F),B===i.UNSIGNED_BYTE&&(P=i.RG8)),E===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(P=i.RG8UI),B===i.UNSIGNED_SHORT&&(P=i.RG16UI),B===i.UNSIGNED_INT&&(P=i.RG32UI),B===i.BYTE&&(P=i.RG8I),B===i.SHORT&&(P=i.RG16I),B===i.INT&&(P=i.RG32I)),E===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(P=i.RGB9_E5),E===i.RGBA){let k=U?_l:pt.getTransfer(Y);B===i.FLOAT&&(P=i.RGBA32F),B===i.HALF_FLOAT&&(P=i.RGBA16F),B===i.UNSIGNED_BYTE&&(P=k===_t?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(P=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(P=i.RGB5_A1)}return P!==i.R16F&&P!==i.R32F&&P!==i.RG16F&&P!==i.RG32F&&P!==i.RGBA16F&&P!==i.RGBA32F||e.get("EXT_color_buffer_float"),P}function y(w,E){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Gt&&w.minFilter!==Yt?Math.log2(Math.max(E.width,E.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?E.mipmaps.length:1}function _(w){let E=w.target;E.removeEventListener("dispose",_),(function(B){let Y=n.get(B);if(Y.__webglInit===void 0)return;let U=B.source,P=d.get(U);if(P){let k=P[Y.__cacheKey];k.usedTimes--,k.usedTimes===0&&b(B),Object.keys(P).length===0&&d.delete(U)}n.remove(B)})(E),E.isVideoTexture&&h.delete(E)}function S(w){let E=w.target;E.removeEventListener("dispose",S),(function(B){let Y=n.get(B);if(B.depthTexture&&B.depthTexture.dispose(),B.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(Y.__webglFramebuffer[P]))for(let k=0;k<Y.__webglFramebuffer[P].length;k++)i.deleteFramebuffer(Y.__webglFramebuffer[P][k]);else i.deleteFramebuffer(Y.__webglFramebuffer[P]);Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer[P])}else{if(Array.isArray(Y.__webglFramebuffer))for(let P=0;P<Y.__webglFramebuffer.length;P++)i.deleteFramebuffer(Y.__webglFramebuffer[P]);else i.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let P=0;P<Y.__webglColorRenderbuffer.length;P++)Y.__webglColorRenderbuffer[P]&&i.deleteRenderbuffer(Y.__webglColorRenderbuffer[P]);Y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}let U=B.textures;for(let P=0,k=U.length;P<k;P++){let M=n.get(U[P]);M.__webglTexture&&(i.deleteTexture(M.__webglTexture),a.memory.textures--),n.remove(U[P])}n.remove(B)})(E)}function b(w){let E=n.get(w);i.deleteTexture(E.__webglTexture);let B=w.source;delete d.get(B)[E.__cacheKey],a.memory.textures--}let T=0;function C(w,E){let B=n.get(w);if(w.isVideoTexture&&(function(Y){let U=a.render.frame;h.get(Y)!==U&&(h.set(Y,U),Y.update())})(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){let Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(Y.complete!==!1)return void J(B,w,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+E)}let N={[ml]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[gl]:i.MIRRORED_REPEAT},z={[Gt]:i.NEAREST,[Dm]:i.NEAREST_MIPMAP_NEAREST,[Ba]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[ll]:i.LINEAR_MIPMAP_NEAREST,[ir]:i.LINEAR_MIPMAP_LINEAR},L={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function D(w,E){if(E.type!==ei||e.has("OES_texture_float_linear")!==!1||E.magFilter!==Yt&&E.magFilter!==ll&&E.magFilter!==Ba&&E.magFilter!==ir&&E.minFilter!==Yt&&E.minFilter!==ll&&E.minFilter!==Ba&&E.minFilter!==ir||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,N[E.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,N[E.wrapT]),w!==i.TEXTURE_3D&&w!==i.TEXTURE_2D_ARRAY||i.texParameteri(w,i.TEXTURE_WRAP_R,N[E.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,z[E.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,z[E.minFilter]),E.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,L[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Gt||E.minFilter!==Ba&&E.minFilter!==ir||E.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function G(w,E){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,E.addEventListener("dispose",_));let Y=E.source,U=d.get(Y);U===void 0&&(U={},d.set(Y,U));let P=(function(k){let M=[];return M.push(k.wrapS),M.push(k.wrapT),M.push(k.wrapR||0),M.push(k.magFilter),M.push(k.minFilter),M.push(k.anisotropy),M.push(k.internalFormat),M.push(k.format),M.push(k.type),M.push(k.generateMipmaps),M.push(k.premultiplyAlpha),M.push(k.flipY),M.push(k.unpackAlignment),M.push(k.colorSpace),M.join()})(E);if(P!==w.__cacheKey){U[P]===void 0&&(U[P]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),U[P].usedTimes++;let k=U[w.__cacheKey];k!==void 0&&(U[w.__cacheKey].usedTimes--,k.usedTimes===0&&b(E)),w.__cacheKey=P,w.__webglTexture=U[P].texture}return B}function J(w,E,B){let Y=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Y=i.TEXTURE_3D);let U=G(w,E),P=E.source;t.bindTexture(Y,w.__webglTexture,i.TEXTURE0+B);let k=n.get(P);if(P.version!==k.__version||U===!0){t.activeTexture(i.TEXTURE0+B);let M=pt.getPrimaries(pt.workingColorSpace),I=E.colorSpace===As?null:pt.getPrimaries(E.colorSpace),V=E.colorSpace===As||M===I?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let F=g(E.image,!1,r.maxTextureSize);F=se(E,F);let W=s.convert(E.format,E.colorSpace),ae=s.convert(E.type),re,ie=x(E.internalFormat,W,ae,E.colorSpace,E.isVideoTexture);D(Y,E);let be=E.mipmaps,fe=E.isVideoTexture!==!0,we=k.__version===void 0||U===!0,Ne=P.dataReady,qe=y(E,F);if(E.isDepthTexture)ie=i.DEPTH_COMPONENT16,E.type===ei?ie=i.DEPTH_COMPONENT32F:E.type===Ds?ie=i.DEPTH_COMPONENT24:E.type===io&&(ie=i.DEPTH24_STENCIL8),we&&(fe?t.texStorage2D(i.TEXTURE_2D,1,ie,F.width,F.height):t.texImage2D(i.TEXTURE_2D,0,ie,F.width,F.height,0,W,ae,null));else if(E.isDataTexture)if(be.length>0){fe&&we&&t.texStorage2D(i.TEXTURE_2D,qe,ie,be[0].width,be[0].height);for(let Ee=0,Oe=be.length;Ee<Oe;Ee++)re=be[Ee],fe?Ne&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,re.width,re.height,W,ae,re.data):t.texImage2D(i.TEXTURE_2D,Ee,ie,re.width,re.height,0,W,ae,re.data);E.generateMipmaps=!1}else fe?(we&&t.texStorage2D(i.TEXTURE_2D,qe,ie,F.width,F.height),Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,W,ae,F.data)):t.texImage2D(i.TEXTURE_2D,0,ie,F.width,F.height,0,W,ae,F.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){fe&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,ie,be[0].width,be[0].height,F.depth);for(let Ee=0,Oe=be.length;Ee<Oe;Ee++)re=be[Ee],E.format!==ti?W!==null?fe?Ne&&t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,re.width,re.height,F.depth,W,re.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,ie,re.width,re.height,F.depth,0,re.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,re.width,re.height,F.depth,W,ae,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,ie,re.width,re.height,F.depth,0,W,ae,re.data)}else{fe&&we&&t.texStorage2D(i.TEXTURE_2D,qe,ie,be[0].width,be[0].height);for(let Ee=0,Oe=be.length;Ee<Oe;Ee++)re=be[Ee],E.format!==ti?W!==null?fe?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,re.width,re.height,W,re.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,ie,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Ne&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,re.width,re.height,W,ae,re.data):t.texImage2D(i.TEXTURE_2D,Ee,ie,re.width,re.height,0,W,ae,re.data)}else if(E.isDataArrayTexture)fe?(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,ie,F.width,F.height,F.depth),Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,W,ae,F.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,F.width,F.height,F.depth,0,W,ae,F.data);else if(E.isData3DTexture)fe?(we&&t.texStorage3D(i.TEXTURE_3D,qe,ie,F.width,F.height,F.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,W,ae,F.data)):t.texImage3D(i.TEXTURE_3D,0,ie,F.width,F.height,F.depth,0,W,ae,F.data);else if(E.isFramebufferTexture){if(we)if(fe)t.texStorage2D(i.TEXTURE_2D,qe,ie,F.width,F.height);else{let Ee=F.width,Oe=F.height;for(let Ye=0;Ye<qe;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,ie,Ee,Oe,0,W,ae,null),Ee>>=1,Oe>>=1}}else if(be.length>0){if(fe&&we){let Ee=le(be[0]);t.texStorage2D(i.TEXTURE_2D,qe,ie,Ee.width,Ee.height)}for(let Ee=0,Oe=be.length;Ee<Oe;Ee++)re=be[Ee],fe?Ne&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,W,ae,re):t.texImage2D(i.TEXTURE_2D,Ee,ie,W,ae,re);E.generateMipmaps=!1}else if(fe){if(we){let Ee=le(F);t.texStorage2D(i.TEXTURE_2D,qe,ie,Ee.width,Ee.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,W,ae,F)}else t.texImage2D(i.TEXTURE_2D,0,ie,W,ae,F);m(E)&&v(Y),k.__version=P.version,E.onUpdate&&E.onUpdate(E)}w.__version=E.version}function O(w,E,B,Y,U,P){let k=s.convert(B.format,B.colorSpace),M=s.convert(B.type),I=x(B.internalFormat,k,M,B.colorSpace);if(!n.get(E).__hasExternalTextures){let V=Math.max(1,E.width>>P),F=Math.max(1,E.height>>P);U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?t.texImage3D(U,P,I,V,F,E.depth,0,k,M,null):t.texImage2D(U,P,I,V,F,0,k,M,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),$(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,U,n.get(B).__webglTexture,0,xe(E)):(U===i.TEXTURE_2D||U>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,U,n.get(B).__webglTexture,P),t.bindFramebuffer(i.FRAMEBUFFER,null)}function H(w,E,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),E.depthBuffer&&!E.stencilBuffer){let Y=i.DEPTH_COMPONENT24;if(B||$(E)){let U=E.depthTexture;U&&U.isDepthTexture&&(U.type===ei?Y=i.DEPTH_COMPONENT32F:U.type===Ds&&(Y=i.DEPTH_COMPONENT24));let P=xe(E);$(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P,Y,E.width,E.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,P,Y,E.width,E.height)}else i.renderbufferStorage(i.RENDERBUFFER,Y,E.width,E.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,w)}else if(E.depthBuffer&&E.stencilBuffer){let Y=xe(E);B&&$(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,i.DEPTH24_STENCIL8,E.width,E.height):$(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y,i.DEPTH24_STENCIL8,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,w)}else{let Y=E.textures;for(let U=0;U<Y.length;U++){let P=Y[U],k=s.convert(P.format,P.colorSpace),M=s.convert(P.type),I=x(P.internalFormat,k,M,P.colorSpace),V=xe(E);B&&$(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,V,I,E.width,E.height):$(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V,I,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,I,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function j(w){let E=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");(function(Y,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,Y),!U.depthTexture||!U.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(U.depthTexture).__webglTexture&&U.depthTexture.image.width===U.width&&U.depthTexture.image.height===U.height||(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),C(U.depthTexture,0);let P=n.get(U.depthTexture).__webglTexture,k=xe(U);if(U.depthTexture.format===Ls)$(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,P,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,P,0);else{if(U.depthTexture.format!==Wa)throw new Error("Unknown depthTexture format");$(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,P,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,P,0)}})(E.__webglFramebuffer,w)}else if(B){E.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Y]),E.__webglDepthbuffer[Y]=i.createRenderbuffer(),H(E.__webglDepthbuffer[Y],w,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=i.createRenderbuffer(),H(E.__webglDepthbuffer,w,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}let q=[],he=[];function xe(w){return Math.min(r.maxSamples,w.samples)}function $(w){let E=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function se(w,E){let B=w.colorSpace,Y=w.format,U=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==dr&&B!==As&&(pt.getTransfer(B)===_t?Y===ti&&U===Wr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function le(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=function(){let w=T;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),T+=1,w},this.resetTextureUnits=function(){T=0},this.setTexture2D=C,this.setTexture2DArray=function(w,E){let B=n.get(w);w.version>0&&B.__version!==w.version?J(B,w,E):t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+E)},this.setTexture3D=function(w,E){let B=n.get(w);w.version>0&&B.__version!==w.version?J(B,w,E):t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=function(w,E){let B=n.get(w);w.version>0&&B.__version!==w.version?(function(Y,U,P){if(U.image.length!==6)return;let k=G(Y,U),M=U.source;t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+P);let I=n.get(M);if(M.version!==I.__version||k===!0){t.activeTexture(i.TEXTURE0+P);let V=pt.getPrimaries(pt.workingColorSpace),F=U.colorSpace===As?null:pt.getPrimaries(U.colorSpace),W=U.colorSpace===As||V===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let ae=U.isCompressedTexture||U.image[0].isCompressedTexture,re=U.image[0]&&U.image[0].isDataTexture,ie=[];for(let Ce=0;Ce<6;Ce++)ie[Ce]=ae||re?re?U.image[Ce].image:U.image[Ce]:g(U.image[Ce],!0,r.maxCubemapSize),ie[Ce]=se(U,ie[Ce]);let be=ie[0],fe=s.convert(U.format,U.colorSpace),we=s.convert(U.type),Ne=x(U.internalFormat,fe,we,U.colorSpace),qe=U.isVideoTexture!==!0,Ee=I.__version===void 0||k===!0,Oe=M.dataReady,Ye,yt=y(U,be);if(D(i.TEXTURE_CUBE_MAP,U),ae){qe&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Ne,be.width,be.height);for(let Ce=0;Ce<6;Ce++){Ye=ie[Ce].mipmaps;for(let rt=0;rt<Ye.length;rt++){let Ze=Ye[rt];U.format!==ti?fe!==null?qe?Oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt,0,0,Ze.width,Ze.height,fe,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt,Ne,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt,0,0,Ze.width,Ze.height,fe,we,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt,Ne,Ze.width,Ze.height,0,fe,we,Ze.data)}}}else{if(Ye=U.mipmaps,qe&&Ee){Ye.length>0&&yt++;let Ce=le(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Ne,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(re){qe?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ie[Ce].width,ie[Ce].height,fe,we,ie[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ne,ie[Ce].width,ie[Ce].height,0,fe,we,ie[Ce].data);for(let rt=0;rt<Ye.length;rt++){let Ze=Ye[rt].image[Ce].image;qe?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt+1,0,0,Ze.width,Ze.height,fe,we,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt+1,Ne,Ze.width,Ze.height,0,fe,we,Ze.data)}}else{qe?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,fe,we,ie[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ne,fe,we,ie[Ce]);for(let rt=0;rt<Ye.length;rt++){let Ze=Ye[rt];qe?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt+1,0,0,fe,we,Ze.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,rt+1,Ne,fe,we,Ze.image[Ce])}}}m(U)&&v(i.TEXTURE_CUBE_MAP),I.__version=M.version,U.onUpdate&&U.onUpdate(U)}Y.__version=U.version})(B,w,E):t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+E)},this.rebindTextures=function(w,E,B){let Y=n.get(w);E!==void 0&&O(Y.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&j(w)},this.setupRenderTarget=function(w){let E=w.texture,B=n.get(w),Y=n.get(E);w.addEventListener("dispose",S);let U=w.textures,P=w.isWebGLCubeRenderTarget===!0,k=U.length>1;if(k||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=E.version,a.memory.textures++),P){B.__webglFramebuffer=[];for(let M=0;M<6;M++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[M]=[];for(let I=0;I<E.mipmaps.length;I++)B.__webglFramebuffer[M][I]=i.createFramebuffer()}else B.__webglFramebuffer[M]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let M=0;M<E.mipmaps.length;M++)B.__webglFramebuffer[M]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(k)for(let M=0,I=U.length;M<I;M++){let V=n.get(U[M]);V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&$(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let M=0;M<U.length;M++){let I=U[M];B.__webglColorRenderbuffer[M]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[M]);let V=s.convert(I.format,I.colorSpace),F=s.convert(I.type),W=x(I.internalFormat,V,F,I.colorSpace,w.isXRRenderTarget===!0),ae=xe(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,W,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+M,i.RENDERBUFFER,B.__webglColorRenderbuffer[M])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),H(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(P){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),D(i.TEXTURE_CUBE_MAP,E);for(let M=0;M<6;M++)if(E.mipmaps&&E.mipmaps.length>0)for(let I=0;I<E.mipmaps.length;I++)O(B.__webglFramebuffer[M][I],w,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+M,I);else O(B.__webglFramebuffer[M],w,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+M,0);m(E)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(k){for(let M=0,I=U.length;M<I;M++){let V=U[M],F=n.get(V);t.bindTexture(i.TEXTURE_2D,F.__webglTexture),D(i.TEXTURE_2D,V),O(B.__webglFramebuffer,w,V,i.COLOR_ATTACHMENT0+M,i.TEXTURE_2D,0),m(V)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let M=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(M=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(M,Y.__webglTexture),D(M,E),E.mipmaps&&E.mipmaps.length>0)for(let I=0;I<E.mipmaps.length;I++)O(B.__webglFramebuffer[I],w,E,i.COLOR_ATTACHMENT0,M,I);else O(B.__webglFramebuffer,w,E,i.COLOR_ATTACHMENT0,M,0);m(E)&&v(M),t.unbindTexture()}w.depthBuffer&&j(w)},this.updateRenderTargetMipmap=function(w){let E=w.textures;for(let B=0,Y=E.length;B<Y;B++){let U=E[B];if(m(U)){let P=w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,k=n.get(U).__webglTexture;t.bindTexture(P,k),v(P),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if($(w)===!1){let E=w.textures,B=w.width,Y=w.height,U=i.COLOR_BUFFER_BIT,P=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=n.get(w),M=E.length>1;if(M)for(let I=0;I<E.length;I++)t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let I=0;I<E.length;I++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(U|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(U|=i.STENCIL_BUFFER_BIT)),M){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,k.__webglColorRenderbuffer[I]);let V=n.get(E[I]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,U,i.NEAREST),l===!0&&(q.length=0,he.length=0,q.push(i.COLOR_ATTACHMENT0+I),w.depthBuffer&&w.resolveDepthBuffer===!1&&(q.push(P),he.push(P),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,he)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),M)for(let I=0;I<E.length;I++){t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,k.__webglColorRenderbuffer[I]);let V=n.get(E[I]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let E=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=O,this.useMultisampledRTT=$}function Ev(i,e){return{convert:function(t,n=""){let r,s=pt.getTransfer(n);if(t===Wr)return i.UNSIGNED_BYTE;if(t===Om)return i.UNSIGNED_SHORT_4_4_4_4;if(t===zm)return i.UNSIGNED_SHORT_5_5_5_1;if(t===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===1010)return i.BYTE;if(t===1011)return i.SHORT;if(t===Um)return i.UNSIGNED_SHORT;if(t===Nm)return i.INT;if(t===Ds)return i.UNSIGNED_INT;if(t===ei)return i.FLOAT;if(t===ic)return i.HALF_FLOAT;if(t===1021)return i.ALPHA;if(t===1022)return i.RGB;if(t===ti)return i.RGBA;if(t===1024)return i.LUMINANCE;if(t===1025)return i.LUMINANCE_ALPHA;if(t===Ls)return i.DEPTH_COMPONENT;if(t===Wa)return i.DEPTH_STENCIL;if(t===Fm)return i.RED;if(t===Bm)return i.RED_INTEGER;if(t===1030)return i.RG;if(t===km)return i.RG_INTEGER;if(t===Vm)return i.RGBA_INTEGER;if(t===Nh||t===Oh||t===zh||t===Fh)if(s===_t){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Nh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Oh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===zh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Fh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Nh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Oh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===zh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Fh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Gp||t===Wp||t===Xp||t===jp){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Gp)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Wp)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Xp)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===jp)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===qp||t===Yp||t===Zp){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===qp||t===Yp)return s===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Zp)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Jp||t===Kp||t===$p||t===Qp||t===ef||t===tf||t===nf||t===rf||t===sf||t===af||t===of||t===lf||t===cf||t===hf){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Jp)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Kp)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===$p)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Qp)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===ef)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===tf)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===nf)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===rf)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===sf)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===af)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===of)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===lf)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===cf)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===hf)return s===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Bh||t===uf||t===df){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Bh)return s===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===uf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===df)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===36283||t===pf||t===ff||t===mf){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Bh)return r.COMPRESSED_RED_RGTC1_EXT;if(t===pf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ff)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===mf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===io?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var qh=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Di=class extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ib={type:"move"},hl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),v=this._getHandJoint(c,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ib)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},If=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Wt;e.properties.get(r).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}render(e,t){if(this.texture!==null){if(this.mesh===null){let n=t.cameras[0].viewport,r=new wn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Mt(new jr(20,20),r)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},Df=class extends yi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,g=new If,m=t.getContextAttributes(),v=null,x=null,y=[],_=[],S=new te,b=null,T=new Ot;T.layers.enable(1),T.viewport=new ft;let C=new Ot;C.layers.enable(2),C.viewport=new ft;let N=[T,C],z=new qh;z.layers.enable(1),z.layers.enable(2);let L=null,D=null;function G($){let se=_.indexOf($.inputSource);if(se===-1)return;let le=y[se];le!==void 0&&(le.update($.inputSource,$.frame,c||a),le.dispatchEvent({type:$.type,data:$.inputSource}))}function J(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",O);for(let $=0;$<y.length;$++){let se=_[$];se!==null&&(_[$]=null,y[$].disconnect(se))}L=null,D=null,g.reset(),e.setRenderTarget(v),p=null,d=null,u=null,r=null,x=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}function O($){for(let se=0;se<$.removed.length;se++){let le=$.removed[se],w=_.indexOf(le);w>=0&&(_[w]=null,y[w].disconnect(le))}for(let se=0;se<$.added.length;se++){let le=$.added[se],w=_.indexOf(le);if(w===-1){for(let B=0;B<y.length;B++){if(B>=_.length){_.push(le),w=B;break}if(_[B]===null){_[B]=le,w=B;break}}if(w===-1)break}let E=y[w];E&&E.connect(le)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=y[$];return se===void 0&&(se=new hl,y[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=y[$];return se===void 0&&(se=new hl,y[$]=se),se.getGripSpace()},this.getHand=function($){let se=y[$];return se===void 0&&(se=new hl,y[$]=se),se.getHandSpace()},this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",J),r.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(S),r.renderState.layers===void 0){let se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new kn(p.framebufferWidth,p.framebufferHeight,{format:ti,type:Wr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let se=null,le=null,w=null;m.depth&&(w=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?Wa:Ls,le=m.stencil?io:Ds);let E={colorFormat:t.RGBA8,depthFormat:w,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(E),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new kn(d.textureWidth,d.textureHeight,{format:ti,type:Wr,depthTexture:new Pl(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),xe.setContext(r),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let H=new A,j=new A;function q($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;g.texture!==null&&($.near=g.depthNear,$.far=g.depthFar),z.near=C.near=T.near=$.near,z.far=C.far=T.far=$.far,L===z.near&&D===z.far||(r.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,D=z.far,T.near=L,T.far=D,C.near=L,C.far=D,T.updateProjectionMatrix(),C.updateProjectionMatrix(),$.updateProjectionMatrix());let se=$.parent,le=z.cameras;q(z,se);for(let w=0;w<le.length;w++)q(le[w],se);le.length===2?(function(w,E,B){H.setFromMatrixPosition(E.matrixWorld),j.setFromMatrixPosition(B.matrixWorld);let Y=H.distanceTo(j),U=E.projectionMatrix.elements,P=B.projectionMatrix.elements,k=U[14]/(U[10]-1),M=U[14]/(U[10]+1),I=(U[9]+1)/U[5],V=(U[9]-1)/U[5],F=(U[8]-1)/U[0],W=(P[8]+1)/P[0],ae=k*F,re=k*W,ie=Y/(-F+W),be=ie*-F;E.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(be),w.translateZ(ie),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert();let fe=k+ie,we=M+ie,Ne=ae-be,qe=re+(Y-be),Ee=I*M/we*fe,Oe=V*M/we*fe;w.projectionMatrix.makePerspective(Ne,qe,Ee,Oe,fe,we),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()})(z,T,C):z.projectionMatrix.copy(T.projectionMatrix),(function(w,E,B){B===null?w.matrix.copy(E.matrixWorld):(w.matrix.copy(B.matrixWorld),w.matrix.invert(),w.matrix.multiply(E.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(E.projectionMatrix),w.projectionMatrixInverse.copy(E.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*Xa*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})($,z,se)},this.getCamera=function(){return z},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null};let he=null,xe=new _v;xe.setAnimationLoop((function($,se){if(h=se.getViewerPose(c||a),f=se,h!==null){let le=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let w=!1;le.length!==z.cameras.length&&(z.cameras.length=0,w=!0);for(let B=0;B<le.length;B++){let Y=le[B],U=null;if(p!==null)U=p.getViewport(Y);else{let k=u.getViewSubImage(d,Y);U=k.viewport,B===0&&(e.setRenderTargetTextures(x,k.colorTexture,d.ignoreDepthValues?void 0:k.depthStencilTexture),e.setRenderTarget(x))}let P=N[B];P===void 0&&(P=new Ot,P.layers.enable(B),P.viewport=new ft,N[B]=P),P.matrix.fromArray(Y.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(Y.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(U.x,U.y,U.width,U.height),B===0&&(z.matrix.copy(P.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),w===!0&&z.cameras.push(P)}let E=r.enabledFeatures;if(E&&E.includes("depth-sensing")){let B=u.getDepthInformation(le[0]);B&&B.isValid&&B.texture&&g.init(e,B,r.renderState)}}for(let le=0;le<y.length;le++){let w=_[le],E=y[le];w!==null&&E!==void 0&&E.update(w,se,c||a)}g.render(e,z),he&&he($,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),f=null})),this.setAnimationLoop=function($){he=$},this.dispose=function(){}}},xs=new Vn,Db=new Le;function Ub(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===Sn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===Sn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;if(o&&(r.envMap.value=o,xs.copy(l),xs.x*=-1,xs.y*=-1,xs.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),r.envMapRotation.value.setFromMatrix4(Db.makeRotationFromEuler(xs)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap){r.lightMap.value=s.lightMap;let c=i._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=s.lightMapIntensity*c,t(s.lightMap,r.lightMapTransform)}s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,xv(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Sn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Nb(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=f[m];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return f[m]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(m){let v=m.uniforms,x=0,y=16;for(let S=0,b=v.length;S<b;S++){let T=Array.isArray(v[S])?v[S]:[v[S]];for(let C=0,N=T.length;C<N;C++){let z=T[C],L=Array.isArray(z.value)?z.value:[z.value];for(let D=0,G=L.length;D<G;D++){let J=c(L[D]),O=x%y;O!==0&&y-O<J.boundary&&(x+=y-O),z.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=J.storage}}}let _=x%y;_>0&&(x+=y-_),m.__size=x,m.__cache={}})(u),p=(function(m){let v=(function(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let x=i.createBuffer(),y=m.__size,_=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x})(u),r[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let g=e.render.frame;s[u.id]!==g&&((function(m){let v=r[m.id],x=m.uniforms,y=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let _=0,S=x.length;_<S;_++){let b=Array.isArray(x[_])?x[_]:[x[_]];for(let T=0,C=b.length;T<C;T++){let N=b[T];if(l(N,_,T,y)===!0){let z=N.__offset,L=Array.isArray(N.value)?N.value:[N.value],D=0;for(let G=0;G<L.length;G++){let J=L[G],O=c(J);typeof J=="number"||typeof J=="boolean"?(N.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,z+D,N.__data)):J.isMatrix3?(N.__data[0]=J.elements[0],N.__data[1]=J.elements[1],N.__data[2]=J.elements[2],N.__data[3]=0,N.__data[4]=J.elements[3],N.__data[5]=J.elements[4],N.__data[6]=J.elements[5],N.__data[7]=0,N.__data[8]=J.elements[6],N.__data[9]=J.elements[7],N.__data[10]=J.elements[8],N.__data[11]=0):(J.toArray(N.__data,D),D+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var Dl=class{constructor(e={}){let{canvas:t=mv(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),f=new Int32Array(4),g=null,m=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=In,this._useLegacyLights=!1,this.toneMapping=or,this.toneMappingExposure=1;let y=this,_=!1,S=0,b=0,T=null,C=-1,N=null,z=new ft,L=new ft,D=null,G=new ye(0),J=0,O=t.width,H=t.height,j=1,q=null,he=null,xe=new ft(0,0,O,H),$=new ft(0,0,O,H),se=!1,le=new ur,w=!1,E=!1,B=new Le,Y=new A,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function P(){return T===null?j:1}let k,M,I,V,F,W,ae,re,ie,be,fe,we,Ne,qe,Ee,Oe,Ye,yt,Ce,rt,Ze,Ct,Ut,Ci,Z=n;function Lr(R,X){return t.getContext(R,X)}try{let R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r164"),t.addEventListener("webglcontextlost",hs,!1),t.addEventListener("webglcontextrestored",Bc,!1),t.addEventListener("webglcontextcreationerror",ag,!1),Z===null){let X="webgl2";if(Z=Lr(X,R),Z===null)throw Lr(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}function Zn(){k=new x2(Z),k.init(),Ct=new Ev(Z,k),M=new f2(Z,k,e,Ct),I=new Pb(Z),V=new M2(Z),F=new Mb,W=new Lb(Z,k,I,F,M,Ct,V),ae=new g2(y),re=new v2(y),ie=new c2(Z),Ut=new d2(Z,ie),be=new y2(Z,ie,V,Ut),fe=new S2(Z,be,ie,V),Ce=new b2(Z,M,W),Oe=new m2(F),we=new _b(y,ae,re,k,M,Ut,Oe),Ne=new Ub(y,F),qe=new Sb,Ee=new Rb(k),yt=new u2(y,ae,re,I,fe,d,l),Ye=new Cb(y,fe,M),Ci=new Nb(Z,V,M,I),rt=new p2(Z,k,V),Ze=new _2(Z,k,V),V.programs=we.programs,y.capabilities=M,y.extensions=k,y.properties=F,y.renderLists=qe,y.shadowMap=Ye,y.state=I,y.info=V}Zn();let mt=new Df(y,Z);function hs(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Bc(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let R=V.autoReset,X=Ye.enabled,K=Ye.autoUpdate,ee=Ye.needsUpdate,Q=Ye.type;Zn(),V.autoReset=R,Ye.enabled=X,Ye.autoUpdate=K,Ye.needsUpdate=ee,Ye.type=Q}function ag(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function og(R){let X=R.target;X.removeEventListener("dispose",og),(function(K){(function(ee){let Q=F.get(ee).programs;Q!==void 0&&(Q.forEach((function(de){we.releaseProgram(de)})),ee.isShaderMaterial&&we.releaseShaderCache(ee))})(K),F.remove(K)})(X)}function lg(R,X,K){R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=Sn,R.needsUpdate=!0,Vc(R,X,K),R.side=cr,R.needsUpdate=!0,Vc(R,X,K),R.side=2):Vc(R,X,K)}this.xr=mt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let R=k.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=k.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(R){R!==void 0&&(j=R,this.setSize(O,H,!1))},this.getSize=function(R){return R.set(O,H)},this.setSize=function(R,X,K=!0){mt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(O=R,H=X,t.width=Math.floor(R*j),t.height=Math.floor(X*j),K===!0&&(t.style.width=R+"px",t.style.height=X+"px"),this.setViewport(0,0,R,X))},this.getDrawingBufferSize=function(R){return R.set(O*j,H*j).floor()},this.setDrawingBufferSize=function(R,X,K){O=R,H=X,j=K,t.width=Math.floor(R*K),t.height=Math.floor(X*K),this.setViewport(0,0,R,X)},this.getCurrentViewport=function(R){return R.copy(z)},this.getViewport=function(R){return R.copy(xe)},this.setViewport=function(R,X,K,ee){R.isVector4?xe.set(R.x,R.y,R.z,R.w):xe.set(R,X,K,ee),I.viewport(z.copy(xe).multiplyScalar(j).round())},this.getScissor=function(R){return R.copy($)},this.setScissor=function(R,X,K,ee){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,X,K,ee),I.scissor(L.copy($).multiplyScalar(j).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(R){I.setScissorTest(se=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){he=R},this.getClearColor=function(R){return R.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor.apply(yt,arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha.apply(yt,arguments)},this.clear=function(R=!0,X=!0,K=!0){let ee=0;if(R){let Q=!1;if(T!==null){let de=T.texture.format;Q=de===Vm||de===km||de===Bm}if(Q){let de=T.texture.type,De=de===Wr||de===Ds||de===Um||de===io||de===Om||de===zm,Pe=yt.getClearColor(),ke=yt.getClearAlpha(),Je=Pe.r,nt=Pe.g,$e=Pe.b;De?(p[0]=Je,p[1]=nt,p[2]=$e,p[3]=ke,Z.clearBufferuiv(Z.COLOR,0,p)):(f[0]=Je,f[1]=nt,f[2]=$e,f[3]=ke,Z.clearBufferiv(Z.COLOR,0,f))}else ee|=Z.COLOR_BUFFER_BIT}X&&(ee|=Z.DEPTH_BUFFER_BIT),K&&(ee|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",hs,!1),t.removeEventListener("webglcontextrestored",Bc,!1),t.removeEventListener("webglcontextcreationerror",ag,!1),qe.dispose(),Ee.dispose(),F.dispose(),ae.dispose(),re.dispose(),fe.dispose(),Ut.dispose(),Ci.dispose(),we.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",cg),mt.removeEventListener("sessionend",hg),us.stop()},this.renderBufferDirect=function(R,X,K,ee,Q,de){X===null&&(X=U);let De=Q.isMesh&&Q.matrixWorld.determinant()<0,Pe=(function(Vt,qi,di,Ke,at){qi.isScene!==!0&&(qi=U),W.resetTextureUnits();let Qd=qi.fog,qy=Ke.isMeshStandardMaterial?qi.environment:null,Yy=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:dr,Hc=(Ke.isMeshStandardMaterial?re:ae).get(Ke.envMap||qy),Zy=Ke.vertexColors===!0&&!!di.attributes.color&&di.attributes.color.itemSize===4,Jy=!!di.attributes.tangent&&(!!Ke.normalMap||Ke.anisotropy>0),Ky=!!di.morphAttributes.position,$y=!!di.morphAttributes.normal,Qy=!!di.morphAttributes.color,vg=or;Ke.toneMapped&&(T!==null&&T.isXRRenderTarget!==!0||(vg=y.toneMapping));let xg=di.morphAttributes.position||di.morphAttributes.normal||di.morphAttributes.color,e_=xg!==void 0?xg.length:0,Qe=F.get(Ke),t_=m.state.lights;if(w===!0&&(E===!0||Vt!==N)){let $n=Vt===N&&Ke.id===C;Oe.setState(Ke,Vt,$n)}let pi=!1;Ke.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==t_.state.version||Qe.outputColorSpace!==Yy||at.isBatchedMesh&&Qe.batching===!1?pi=!0:at.isBatchedMesh||Qe.batching!==!0?at.isInstancedMesh&&Qe.instancing===!1?pi=!0:at.isInstancedMesh||Qe.instancing!==!0?at.isSkinnedMesh&&Qe.skinning===!1?pi=!0:at.isSkinnedMesh||Qe.skinning!==!0?at.isInstancedMesh&&Qe.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Qe.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Qe.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Qe.instancingMorph===!1&&at.morphTexture!==null||Qe.envMap!==Hc||Ke.fog===!0&&Qe.fog!==Qd?pi=!0:Qe.numClippingPlanes===void 0||Qe.numClippingPlanes===Oe.numPlanes&&Qe.numIntersection===Oe.numIntersection?(Qe.vertexAlphas!==Zy||Qe.vertexTangents!==Jy||Qe.morphTargets!==Ky||Qe.morphNormals!==$y||Qe.morphColors!==Qy||Qe.toneMapping!==vg||Qe.morphTargetsCount!==e_)&&(pi=!0):pi=!0:pi=!0:pi=!0:pi=!0:(pi=!0,Qe.__version=Ke.version);let ds=Qe.currentProgram;pi===!0&&(ds=Vc(Ke,qi,at));let yg=!1,jo=!1,ep=!1,pn=ds.getUniforms(),Ir=Qe.uniforms;if(I.useProgram(ds.program)&&(yg=!0,jo=!0,ep=!0),Ke.id!==C&&(C=Ke.id,jo=!0),yg||N!==Vt){pn.setValue(Z,"projectionMatrix",Vt.projectionMatrix),pn.setValue(Z,"viewMatrix",Vt.matrixWorldInverse);let $n=pn.map.cameraPosition;$n!==void 0&&$n.setValue(Z,Y.setFromMatrixPosition(Vt.matrixWorld)),M.logarithmicDepthBuffer&&pn.setValue(Z,"logDepthBufFC",2/(Math.log(Vt.far+1)/Math.LN2)),(Ke.isMeshPhongMaterial||Ke.isMeshToonMaterial||Ke.isMeshLambertMaterial||Ke.isMeshBasicMaterial||Ke.isMeshStandardMaterial||Ke.isShaderMaterial)&&pn.setValue(Z,"isOrthographic",Vt.isOrthographicCamera===!0),N!==Vt&&(N=Vt,jo=!0,ep=!0)}if(at.isSkinnedMesh){pn.setOptional(Z,at,"bindMatrix"),pn.setOptional(Z,at,"bindMatrixInverse");let $n=at.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),pn.setValue(Z,"boneTexture",$n.boneTexture,W))}at.isBatchedMesh&&(pn.setOptional(Z,at,"batchingTexture"),pn.setValue(Z,"batchingTexture",at._matricesTexture,W));let tp=di.morphAttributes;tp.position===void 0&&tp.normal===void 0&&tp.color===void 0||Ce.update(at,di,ds),(jo||Qe.receiveShadow!==at.receiveShadow)&&(Qe.receiveShadow=at.receiveShadow,pn.setValue(Z,"receiveShadow",at.receiveShadow)),Ke.isMeshGouraudMaterial&&Ke.envMap!==null&&(Ir.envMap.value=Hc,Ir.flipEnvMap.value=Hc.isCubeTexture&&Hc.isRenderTargetTexture===!1?-1:1),Ke.isMeshStandardMaterial&&Ke.envMap===null&&qi.environment!==null&&(Ir.envMapIntensity.value=qi.environmentIntensity),jo&&(pn.setValue(Z,"toneMappingExposure",y.toneMappingExposure),Qe.needsLights&&(fi=ep,(Pi=Ir).ambientLightColor.needsUpdate=fi,Pi.lightProbe.needsUpdate=fi,Pi.directionalLights.needsUpdate=fi,Pi.directionalLightShadows.needsUpdate=fi,Pi.pointLights.needsUpdate=fi,Pi.pointLightShadows.needsUpdate=fi,Pi.spotLights.needsUpdate=fi,Pi.spotLightShadows.needsUpdate=fi,Pi.rectAreaLights.needsUpdate=fi,Pi.hemisphereLights.needsUpdate=fi),Qd&&Ke.fog===!0&&Ne.refreshFogUniforms(Ir,Qd),Ne.refreshMaterialUniforms(Ir,Ke,j,H,m.state.transmissionRenderTarget[Vt.id]),Ga.upload(Z,mg(Qe),Ir,W));var Pi,fi;if(Ke.isShaderMaterial&&Ke.uniformsNeedUpdate===!0&&(Ga.upload(Z,mg(Qe),Ir,W),Ke.uniformsNeedUpdate=!1),Ke.isSpriteMaterial&&pn.setValue(Z,"center",at.center),pn.setValue(Z,"modelViewMatrix",at.modelViewMatrix),pn.setValue(Z,"normalMatrix",at.normalMatrix),pn.setValue(Z,"modelMatrix",at.matrixWorld),Ke.isShaderMaterial||Ke.isRawShaderMaterial){let $n=Ke.uniformsGroups;for(let np=0,n_=$n.length;np<n_;np++){let _g=$n[np];Ci.update(_g,ds),Ci.bind(_g,ds)}}return ds})(R,X,K,ee,Q);I.setMaterial(ee,De);let ke=K.index,Je=1;if(ee.wireframe===!0){if(ke=be.getWireframeAttribute(K),ke===void 0)return;Je=2}let nt=K.drawRange,$e=K.attributes.position,wt=nt.start*Je,Jn=(nt.start+nt.count)*Je;de!==null&&(wt=Math.max(wt,de.start*Je),Jn=Math.min(Jn,(de.start+de.count)*Je)),ke!==null?(wt=Math.max(wt,0),Jn=Math.min(Jn,ke.count)):$e!=null&&(wt=Math.max(wt,0),Jn=Math.min(Jn,$e.count));let ji=Jn-wt;if(ji<0||ji===1/0)return;let Kn;Ut.setup(Q,ee,Pe,K,ke);let Pt=rt;if(ke!==null&&(Kn=ie.get(ke),Pt=Ze,Pt.setIndex(Kn)),Q.isMesh)ee.wireframe===!0?(I.setLineWidth(ee.wireframeLinewidth*P()),Pt.setMode(Z.LINES)):Pt.setMode(Z.TRIANGLES);else if(Q.isLine){let Vt=ee.linewidth;Vt===void 0&&(Vt=1),I.setLineWidth(Vt*P()),Q.isLineSegments?Pt.setMode(Z.LINES):Q.isLineLoop?Pt.setMode(Z.LINE_LOOP):Pt.setMode(Z.LINE_STRIP)}else Q.isPoints?Pt.setMode(Z.POINTS):Q.isSprite&&Pt.setMode(Z.TRIANGLES);if(Q.isBatchedMesh)Q._multiDrawInstances!==null?Pt.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances):Pt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else if(Q.isInstancedMesh)Pt.renderInstances(wt,ji,Q.count);else if(K.isInstancedBufferGeometry){let Vt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,qi=Math.min(K.instanceCount,Vt);Pt.renderInstances(wt,ji,qi)}else Pt.render(wt,ji)},this.compile=function(R,X,K=null){K===null&&(K=R),m=Ee.get(K),m.init(X),x.push(m),K.traverseVisible((function(Q){Q.isLight&&Q.layers.test(X.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))})),R!==K&&R.traverseVisible((function(Q){Q.isLight&&Q.layers.test(X.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))})),m.setupLights(y._useLegacyLights);let ee=new Set;return R.traverse((function(Q){let de=Q.material;if(de)if(Array.isArray(de))for(let De=0;De<de.length;De++){let Pe=de[De];lg(Pe,K,Q),ee.add(Pe)}else lg(de,K,Q),ee.add(de)})),x.pop(),m=null,ee},this.compileAsync=function(R,X,K=null){let ee=this.compile(R,X,K);return new Promise((Q=>{function de(){ee.forEach((function(De){F.get(De).currentProgram.isReady()&&ee.delete(De)})),ee.size!==0?setTimeout(de,10):Q(R)}k.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)}))};let $d=null;function cg(){us.stop()}function hg(){us.start()}let us=new _v;function ug(R,X,K,ee){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||le.intersectsSprite(R)){ee&&Y.setFromMatrixPosition(R.matrixWorld).applyMatrix4(B);let de=fe.update(R),De=R.material;De.visible&&g.push(R,de,De,K,Y.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||le.intersectsObject(R))){let de=fe.update(R),De=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Y.copy(R.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Y.copy(de.boundingSphere.center)),Y.applyMatrix4(R.matrixWorld).applyMatrix4(B)),Array.isArray(De)){let Pe=de.groups;for(let ke=0,Je=Pe.length;ke<Je;ke++){let nt=Pe[ke],$e=De[nt.materialIndex];$e&&$e.visible&&g.push(R,de,$e,K,Y.z,nt)}}else De.visible&&g.push(R,de,De,K,Y.z,null)}}let Q=R.children;for(let de=0,De=Q.length;de<De;de++)ug(Q[de],X,K,ee)}function dg(R,X,K,ee){let Q=R.opaque,de=R.transmissive,De=R.transparent;m.setupLightsView(K),w===!0&&Oe.setGlobalState(y.clippingPlanes,K),ee&&I.viewport(z.copy(ee)),Q.length>0&&kc(Q,X,K),de.length>0&&kc(de,X,K),De.length>0&&kc(De,X,K),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function pg(R,X,K,ee){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ee.id]===void 0&&(m.state.transmissionRenderTarget[ee.id]=new kn(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?ic:Wr,minFilter:ir,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1}));let Q=m.state.transmissionRenderTarget[ee.id],de=ee.viewport||z;Q.setSize(de.z,de.w);let De=y.getRenderTarget();y.setRenderTarget(Q),y.getClearColor(G),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear();let Pe=y.toneMapping;y.toneMapping=or;let ke=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),m.setupLightsView(ee),w===!0&&Oe.setGlobalState(y.clippingPlanes,ee),kc(R,K,ee),W.updateMultisampleRenderTarget(Q),W.updateRenderTargetMipmap(Q),k.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let nt=0,$e=X.length;nt<$e;nt++){let wt=X[nt],Jn=wt.object,ji=wt.geometry,Kn=wt.material,Pt=wt.group;if(Kn.side===2&&Jn.layers.test(ee.layers)){let Vt=Kn.side;Kn.side=Sn,Kn.needsUpdate=!0,fg(Jn,K,ee,ji,Kn,Pt),Kn.side=Vt,Kn.needsUpdate=!0,Je=!0}}Je===!0&&(W.updateMultisampleRenderTarget(Q),W.updateRenderTargetMipmap(Q))}y.setRenderTarget(De),y.setClearColor(G,J),ke!==void 0&&(ee.viewport=ke),y.toneMapping=Pe}function kc(R,X,K){let ee=X.isScene===!0?X.overrideMaterial:null;for(let Q=0,de=R.length;Q<de;Q++){let De=R[Q],Pe=De.object,ke=De.geometry,Je=ee===null?De.material:ee,nt=De.group;Pe.layers.test(K.layers)&&fg(Pe,X,K,ke,Je,nt)}}function fg(R,X,K,ee,Q,de){R.onBeforeRender(y,X,K,ee,Q,de),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(y,X,K,ee,R,de),Q.transparent===!0&&Q.side===2&&Q.forceSinglePass===!1?(Q.side=Sn,Q.needsUpdate=!0,y.renderBufferDirect(K,X,ee,Q,R,de),Q.side=cr,Q.needsUpdate=!0,y.renderBufferDirect(K,X,ee,Q,R,de),Q.side=2):y.renderBufferDirect(K,X,ee,Q,R,de),R.onAfterRender(y,X,K,ee,Q,de)}function Vc(R,X,K){X.isScene!==!0&&(X=U);let ee=F.get(R),Q=m.state.lights,de=m.state.shadowsArray,De=Q.state.version,Pe=we.getParameters(R,Q.state,de,X,K),ke=we.getProgramCacheKey(Pe),Je=ee.programs;ee.environment=R.isMeshStandardMaterial?X.environment:null,ee.fog=X.fog,ee.envMap=(R.isMeshStandardMaterial?re:ae).get(R.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",og),Je=new Map,ee.programs=Je);let nt=Je.get(ke);if(nt!==void 0){if(ee.currentProgram===nt&&ee.lightsStateVersion===De)return gg(R,Pe),nt}else Pe.uniforms=we.getUniforms(R),R.onBuild(K,Pe,y),R.onBeforeCompile(Pe,y),nt=we.acquireProgram(Pe,ke),Je.set(ke,nt),ee.uniforms=Pe.uniforms;let $e=ee.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||($e.clippingPlanes=Oe.uniform),gg(R,Pe),ee.needsLights=(function(wt){return wt.isMeshLambertMaterial||wt.isMeshToonMaterial||wt.isMeshPhongMaterial||wt.isMeshStandardMaterial||wt.isShadowMaterial||wt.isShaderMaterial&&wt.lights===!0})(R),ee.lightsStateVersion=De,ee.needsLights&&($e.ambientLightColor.value=Q.state.ambient,$e.lightProbe.value=Q.state.probe,$e.directionalLights.value=Q.state.directional,$e.directionalLightShadows.value=Q.state.directionalShadow,$e.spotLights.value=Q.state.spot,$e.spotLightShadows.value=Q.state.spotShadow,$e.rectAreaLights.value=Q.state.rectArea,$e.ltc_1.value=Q.state.rectAreaLTC1,$e.ltc_2.value=Q.state.rectAreaLTC2,$e.pointLights.value=Q.state.point,$e.pointLightShadows.value=Q.state.pointShadow,$e.hemisphereLights.value=Q.state.hemi,$e.directionalShadowMap.value=Q.state.directionalShadowMap,$e.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,$e.spotShadowMap.value=Q.state.spotShadowMap,$e.spotLightMatrix.value=Q.state.spotLightMatrix,$e.spotLightMap.value=Q.state.spotLightMap,$e.pointShadowMap.value=Q.state.pointShadowMap,$e.pointShadowMatrix.value=Q.state.pointShadowMatrix),ee.currentProgram=nt,ee.uniformsList=null,nt}function mg(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=Ga.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function gg(R,X){let K=F.get(R);K.outputColorSpace=X.outputColorSpace,K.batching=X.batching,K.instancing=X.instancing,K.instancingColor=X.instancingColor,K.instancingMorph=X.instancingMorph,K.skinning=X.skinning,K.morphTargets=X.morphTargets,K.morphNormals=X.morphNormals,K.morphColors=X.morphColors,K.morphTargetsCount=X.morphTargetsCount,K.numClippingPlanes=X.numClippingPlanes,K.numIntersection=X.numClipIntersection,K.vertexAlphas=X.vertexAlphas,K.vertexTangents=X.vertexTangents,K.toneMapping=X.toneMapping}us.setAnimationLoop((function(R){$d&&$d(R)})),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(R){$d=R,mt.setAnimationLoop(R),R===null?us.stop():us.start()},mt.addEventListener("sessionstart",cg),mt.addEventListener("sessionend",hg),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(_===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(X),X=mt.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,X,T),m=Ee.get(R,x.length),m.init(X),x.push(m),B.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),le.setFromProjectionMatrix(B),E=this.localClippingEnabled,w=Oe.init(this.clippingPlanes,E),g=qe.get(R,v.length),g.init(),v.push(g),ug(R,X,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(q,he);let K=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1;K&&yt.addToRenderList(g,R),this.info.render.frame++,w===!0&&Oe.beginShadows();let ee=m.state.shadowsArray;Ye.render(ee,R,X),w===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=g.opaque,de=g.transmissive;if(m.setupLights(y._useLegacyLights),X.isArrayCamera){let De=X.cameras;if(de.length>0)for(let Pe=0,ke=De.length;Pe<ke;Pe++)pg(Q,de,R,De[Pe]);K&&yt.render(R);for(let Pe=0,ke=De.length;Pe<ke;Pe++){let Je=De[Pe];dg(g,R,Je,Je.viewport)}}else de.length>0&&pg(Q,de,R,X),K&&yt.render(R),dg(g,R,X);T!==null&&(W.updateMultisampleRenderTarget(T),W.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(y,R,X),Ut.resetDefaultState(),C=-1,N=null,x.pop(),x.length>0?(m=x[x.length-1],w===!0&&Oe.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),g=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,X,K){F.get(R.texture).__webglTexture=X,F.get(R.depthTexture).__webglTexture=K;let ee=F.get(R);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=K===void 0,ee.__autoAllocateDepthBuffer||k.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,X){let K=F.get(R);K.__webglFramebuffer=X,K.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,K=0){T=R,S=X,b=K;let ee=!0,Q=null,de=!1,De=!1;if(R){let Pe=F.get(R);Pe.__useDefaultFramebuffer!==void 0?(I.bindFramebuffer(Z.FRAMEBUFFER,null),ee=!1):Pe.__webglFramebuffer===void 0?W.setupRenderTarget(R):Pe.__hasExternalTextures&&W.rebindTextures(R,F.get(R.texture).__webglTexture,F.get(R.depthTexture).__webglTexture);let ke=R.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(De=!0);let Je=F.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Q=Array.isArray(Je[X])?Je[X][K]:Je[X],de=!0):Q=R.samples>0&&W.useMultisampledRTT(R)===!1?F.get(R).__webglMultisampledFramebuffer:Array.isArray(Je)?Je[K]:Je,z.copy(R.viewport),L.copy(R.scissor),D=R.scissorTest}else z.copy(xe).multiplyScalar(j).floor(),L.copy($).multiplyScalar(j).floor(),D=se;if(I.bindFramebuffer(Z.FRAMEBUFFER,Q)&&ee&&I.drawBuffers(R,Q),I.viewport(z),I.scissor(L),I.setScissorTest(D),de){let Pe=F.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pe.__webglTexture,K)}else if(De){let Pe=F.get(R.texture),ke=X||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Pe.__webglTexture,K||0,ke)}C=-1},this.readRenderTargetPixels=function(R,X,K,ee,Q,de,De){if(!R||!R.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=F.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Pe=Pe[De]),Pe){I.bindFramebuffer(Z.FRAMEBUFFER,Pe);try{let ke=R.texture,Je=ke.format,nt=ke.type;if(!M.textureFormatReadable(Je))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!M.textureTypeReadable(nt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");X>=0&&X<=R.width-ee&&K>=0&&K<=R.height-Q&&Z.readPixels(X,K,ee,Q,Ct.convert(Je),Ct.convert(nt),de)}finally{let ke=T!==null?F.get(T).__webglFramebuffer:null;I.bindFramebuffer(Z.FRAMEBUFFER,ke)}}},this.copyFramebufferToTexture=function(R,X,K=0){let ee=Math.pow(2,-K),Q=Math.floor(X.image.width*ee),de=Math.floor(X.image.height*ee);W.setTexture2D(X,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,K,0,0,R.x,R.y,Q,de),I.unbindTexture()},this.copyTextureToTexture=function(R,X,K,ee=0){let Q=X.image.width,de=X.image.height,De=Ct.convert(K.format),Pe=Ct.convert(K.type);W.setTexture2D(K,0),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,K.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,K.unpackAlignment),X.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,ee,R.x,R.y,Q,de,De,Pe,X.image.data):X.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,ee,R.x,R.y,X.mipmaps[0].width,X.mipmaps[0].height,De,X.mipmaps[0].data):Z.texSubImage2D(Z.TEXTURE_2D,ee,R.x,R.y,De,Pe,X.image),ee===0&&K.generateMipmaps&&Z.generateMipmap(Z.TEXTURE_2D),I.unbindTexture()},this.copyTextureToTexture3D=function(R,X,K,ee,Q=0){let de=R.max.x-R.min.x,De=R.max.y-R.min.y,Pe=R.max.z-R.min.z,ke=Ct.convert(ee.format),Je=Ct.convert(ee.type),nt;if(ee.isData3DTexture)W.setTexture3D(ee,0),nt=Z.TEXTURE_3D;else{if(!ee.isDataArrayTexture&&!ee.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");W.setTexture2DArray(ee,0),nt=Z.TEXTURE_2D_ARRAY}Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,ee.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,ee.unpackAlignment);let $e=Z.getParameter(Z.UNPACK_ROW_LENGTH),wt=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),Jn=Z.getParameter(Z.UNPACK_SKIP_PIXELS),ji=Z.getParameter(Z.UNPACK_SKIP_ROWS),Kn=Z.getParameter(Z.UNPACK_SKIP_IMAGES),Pt=K.isCompressedTexture?K.mipmaps[Q]:K.image;Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Pt.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Pt.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,R.min.x),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,R.min.y),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,R.min.z),K.isDataTexture||K.isData3DTexture?Z.texSubImage3D(nt,Q,X.x,X.y,X.z,de,De,Pe,ke,Je,Pt.data):ee.isCompressedArrayTexture?Z.compressedTexSubImage3D(nt,Q,X.x,X.y,X.z,de,De,Pe,ke,Pt.data):Z.texSubImage3D(nt,Q,X.x,X.y,X.z,de,De,Pe,ke,Je,Pt),Z.pixelStorei(Z.UNPACK_ROW_LENGTH,$e),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,wt),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Jn),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,ji),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Kn),Q===0&&ee.generateMipmaps&&Z.generateMipmap(nt),I.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?W.setTextureCube(R,0):R.isData3DTexture?W.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?W.setTexture2DArray(R,0):W.setTexture2D(R,0),I.unbindTexture()},this.resetState=function(){S=0,b=0,T=null,I.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ed?"display-p3":"srgb",t.unpackColorSpace=pt.workingColorSpace===rc?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Yh=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Zh=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ye(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ka=class extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},$a=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return gv("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new A,zs=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ve(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array),r=Ve(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ve(t,this.array),n=Ve(n,this.array),r=Ve(r,this.array),s=Ve(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new et(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ul=class extends rn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Da,Qo=new A,Ua=new A,Na=new A,Oa=new te,el=new te,Av=new Le,hh=new A,tl=new A,uh=new A,h1=new te,Ap=new te,u1=new te,Jh=class extends ot{constructor(e=new Ul){if(super(),this.isSprite=!0,this.type="Sprite",Da===void 0){Da=new He;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $a(t,5);Da.setIndex([0,1,2,0,2,3]),Da.setAttribute("position",new zs(n,3,0,!1)),Da.setAttribute("uv",new zs(n,2,3,!1))}this.geometry=Da,this.material=e,this.center=new te(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ua.setFromMatrixScale(this.matrixWorld),Av.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Na.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ua.multiplyScalar(-Na.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;dh(hh.set(-.5,-.5,0),Na,a,Ua,r,s),dh(tl.set(.5,-.5,0),Na,a,Ua,r,s),dh(uh.set(.5,.5,0),Na,a,Ua,r,s),h1.set(0,0),Ap.set(1,0),u1.set(1,1);let o=e.ray.intersectTriangle(hh,tl,uh,!1,Qo);if(o===null&&(dh(tl.set(-.5,.5,0),Na,a,Ua,r,s),Ap.set(0,1),o=e.ray.intersectTriangle(hh,uh,tl,!1,Qo),o===null))return;let l=e.ray.origin.distanceTo(Qo);l<e.near||l>e.far||t.push({distance:l,point:Qo.clone(),uv:sr.getInterpolation(Qo,hh,tl,uh,h1,Ap,u1,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function dh(i,e,t,n,r,s){Oa.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(el.x=s*Oa.x-r*Oa.y,el.y=r*Oa.x+s*Oa.y):el.copy(Oa),i.copy(e),i.x+=el.x,i.y+=el.y,i.applyMatrix4(Av)}var ph=new A,d1=new A,Kh=class extends ot{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,r=t.length;n<r;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,s;for(s=0;s<r.length&&!(t<r[s].distance);s++);return r.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){ph.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(ph);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){ph.setFromMatrixPosition(e.matrixWorld),d1.setFromMatrixPosition(this.matrixWorld);let n=ph.distanceTo(d1)/e.zoom,r,s;for(t[0].object.visible=!0,r=1,s=t.length;r<s;r++){let a=t[r].distance;if(t[r].object.visible&&(a-=a*t[r].hysteresis),!(n>=a))break;t[r-1].object.visible=!1,t[r].object.visible=!0}for(this._currentLevel=r-1;r<s;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let r=0,s=n.length;r<s;r++){let a=n[r];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},p1=new A,f1=new ft,m1=new ft,Ob=new A,g1=new Le,fh=new A,Rp=new nn,v1=new Le,Cp=new Xr,$h=class extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hp,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fh),this.boundingBox.expandByPoint(fh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fh),this.boundingSphere.expandByPoint(fh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rp.copy(this.boundingSphere),Rp.applyMatrix4(r),e.ray.intersectsSphere(Rp)!==!1&&(v1.copy(r).invert(),Cp.copy(e.ray).applyMatrix4(v1),this.boundingBox!==null&&Cp.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Cp)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dv?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;f1.fromBufferAttribute(r.attributes.skinIndex,e),m1.fromBufferAttribute(r.attributes.skinWeight,e),p1.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=m1.getComponent(s);if(a!==0){let o=f1.getComponent(s);g1.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Ob.copy(p1).applyMatrix4(g1),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Nl=class extends ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ui=class extends Wt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},x1=new Le,zb=new Le,Qh=class i{constructor(e=[],t=[]){this.uuid=Fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Le;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:zb;x1.multiplyMatrices(o,t[s]),x1.toArray(n,16*s)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ui(t,e,e,ti,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Nl),this.bones.push(a),this.boneInverses.push(new Le().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},qr=class extends et{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},za=new Le,y1=new Le,mh=[],_1=new ln,Fb=new Le,nl=new Mt,il=new nn,eu=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Fb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,za),_1.copy(e.boundingBox).applyMatrix4(za),this.boundingBox.union(_1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,za),il.copy(e.boundingSphere).applyMatrix4(za),this.boundingSphere.union(il)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=r[s+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nl.geometry=this.geometry,nl.material=this.material,nl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(n),e.ray.intersectsSphere(il)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,za),y1.multiplyMatrices(n,za),nl.matrixWorld=y1,nl.raycast(e,mh);for(let a=0,o=mh.length;a<o;a++){let l=mh[a];l.instanceId=s,l.object=this,t.push(l)}mh.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(r*this.count),r,this.count,Fm,ei));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function Bb(i,e){return i.z-e.z}function kb(i,e){return e.z-i.z}var Uf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,r=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];r.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}},Fa="batchId",Br=new Le,M1=new Le,Vb=new Le,b1=new Le,Pp=new ur,gh=new ln,ys=new nn,rl=new A,Lp=new Uf,gn=new Mt,vh=[];function Hb(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let r=i.count;for(let s=0;s<r;s++)for(let a=0;a<n;a++)e.setComponent(s+t,a,i.getComponent(s,a))}else e.array.set(i.array,t*n);e.needsUpdate=!0}var tu=class extends Mt{get maxGeometryCount(){return this._maxGeometryCount}constructor(e,t,n=2*t,r){super(new He,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawRanges=[],this._reservedRanges=[],this._visibility=[],this._active=[],this._bounds=[],this._maxGeometryCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._visibilityChanged=!0,this._matricesTexture=null,this._initMatricesTexture()}_initMatricesTexture(){let e=Math.sqrt(4*this._maxGeometryCount);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Ui(t,e,e,ti,ei);this._matricesTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxGeometryCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let o in e.attributes){let l=e.getAttribute(o),{array:c,itemSize:h,normalized:u}=l,d=new c.constructor(n*h),p=new et(d,h,u);t.setAttribute(o,p)}if(e.getIndex()!==null){let o=n>65536?new Uint32Array(s):new Uint16Array(s);t.setIndex(new et(o,1))}let a=r>65536?new Uint32Array(n):new Uint16Array(n);t.setAttribute(Fa,new et(a,1)),this._geometryInitialized=!0}}_validateGeometry(e){if(e.getAttribute(Fa))throw new Error(`BatchedMesh: Geometry cannot use attribute "${Fa}"`);let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(n===Fa)continue;if(!e.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),s=t.getAttribute(n);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this._geometryCount,t=this.boundingBox,n=this._active;t.makeEmpty();for(let r=0;r<e;r++)n[r]!==!1&&(this.getMatrixAt(r,Br),this.getBoundingBoxAt(r,gh).applyMatrix4(Br),t.union(gh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this._geometryCount,t=this.boundingSphere,n=this._active;t.makeEmpty();for(let r=0;r<e;r++)n[r]!==!1&&(this.getMatrixAt(r,Br),this.getBoundingSphereAt(r,ys).applyMatrix4(Br),t.union(ys))}addGeometry(e,t=-1,n=-1){if(this._initializeGeometry(e),this._validateGeometry(e),this._geometryCount>=this._maxGeometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");let r={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1},s=null,a=this._reservedRanges,o=this._drawRanges,l=this._bounds;this._geometryCount!==0&&(s=a[a.length-1]),r.vertexCount=t===-1?e.getAttribute("position").count:t,r.vertexStart=s===null?0:s.vertexStart+s.vertexCount;let c=e.getIndex(),h=c!==null;if(h&&(r.indexCount=n===-1?c.count:n,r.indexStart=s===null?0:s.indexStart+s.indexCount),r.indexStart!==-1&&r.indexStart+r.indexCount>this._maxIndexCount||r.vertexStart+r.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let u=this._visibility,d=this._active,p=this._matricesTexture,f=this._matricesTexture.image.data;u.push(!0),d.push(!0);let g=this._geometryCount;this._geometryCount++,Vb.toArray(f,16*g),p.needsUpdate=!0,a.push(r),o.push({start:h?r.indexStart:r.vertexStart,count:-1}),l.push({boxInitialized:!1,box:new ln,sphereInitialized:!1,sphere:new nn});let m=this.geometry.getAttribute(Fa);for(let v=0;v<r.vertexCount;v++)m.setX(r.vertexStart+v,g);return m.needsUpdate=!0,this.setGeometryAt(g,e),g}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,s=n.getIndex(),a=t.getIndex(),o=this._reservedRanges[e];if(r&&a.count>o.indexCount||t.attributes.position.count>o.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.vertexCount;for(let p in n.attributes){if(p===Fa)continue;let f=t.getAttribute(p),g=n.getAttribute(p);Hb(f,g,l);let m=f.itemSize;for(let v=f.count,x=c;v<x;v++){let y=l+v;for(let _=0;_<m;_++)g.setComponent(y,_,0)}g.needsUpdate=!0,g.addUpdateRange(l*m,c*m)}if(r){let p=o.indexStart;for(let f=0;f<a.count;f++)s.setX(p+f,l+a.getX(f));for(let f=a.count,g=o.indexCount;f<g;f++)s.setX(p+f,l);s.needsUpdate=!0,s.addUpdateRange(p,o.indexCount)}let h=this._bounds[e];t.boundingBox!==null?(h.box.copy(t.boundingBox),h.boxInitialized=!0):h.boxInitialized=!1,t.boundingSphere!==null?(h.sphere.copy(t.boundingSphere),h.sphereInitialized=!0):h.sphereInitialized=!1;let u=this._drawRanges[e],d=t.getAttribute("position");return u.count=r?a.count:d.count,this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._active;return e>=t.length||t[e]===!1||(t[e]=!1,this._visibilityChanged=!0),this}getInstanceCountAt(e){return this._multiDrawInstances===null?null:this._multiDrawInstances[e]}setInstanceCountAt(e,t){return this._multiDrawInstances===null&&(this._multiDrawInstances=new Int32Array(this._maxGeometryCount).fill(1)),this._multiDrawInstances[e]=t,e}getBoundingBoxAt(e,t){if(this._active[e]===!1)return null;let n=this._bounds[e],r=n.box,s=this.geometry;if(n.boxInitialized===!1){r.makeEmpty();let a=s.index,o=s.attributes.position,l=this._drawRanges[e];for(let c=l.start,h=l.start+l.count;c<h;c++){let u=c;a&&(u=a.getX(u)),r.expandByPoint(rl.fromBufferAttribute(o,u))}n.boxInitialized=!0}return t.copy(r),t}getBoundingSphereAt(e,t){if(this._active[e]===!1)return null;let n=this._bounds[e],r=n.sphere,s=this.geometry;if(n.sphereInitialized===!1){r.makeEmpty(),this.getBoundingBoxAt(e,gh),gh.getCenter(r.center);let a=s.index,o=s.attributes.position,l=this._drawRanges[e],c=0;for(let h=l.start,u=l.start+l.count;h<u;h++){let d=h;a&&(d=a.getX(d)),rl.fromBufferAttribute(o,d),c=Math.max(c,r.center.distanceToSquared(rl))}r.radius=Math.sqrt(c),n.sphereInitialized=!0}return t.copy(r),t}setMatrixAt(e,t){let n=this._active,r=this._matricesTexture,s=this._matricesTexture.image.data;return e>=this._geometryCount||n[e]===!1||(t.toArray(s,16*e),r.needsUpdate=!0),this}getMatrixAt(e,t){let n=this._active,r=this._matricesTexture.image.data;return e>=this._geometryCount||n[e]===!1?null:t.fromArray(r,16*e)}setVisibleAt(e,t){let n=this._visibility,r=this._active;return e>=this._geometryCount||r[e]===!1||n[e]===t||(n[e]=t,this._visibilityChanged=!0),this}getVisibleAt(e){let t=this._visibility,n=this._active;return!(e>=this._geometryCount||n[e]===!1)&&t[e]}raycast(e,t){let n=this._visibility,r=this._active,s=this._drawRanges,a=this._geometryCount,o=this.matrixWorld,l=this.geometry;gn.material=this.material,gn.geometry.index=l.index,gn.geometry.attributes=l.attributes,gn.geometry.boundingBox===null&&(gn.geometry.boundingBox=new ln),gn.geometry.boundingSphere===null&&(gn.geometry.boundingSphere=new nn);for(let c=0;c<a;c++){if(!n[c]||!r[c])continue;let h=s[c];gn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(c,gn.matrixWorld).premultiply(o),this.getBoundingBoxAt(c,gn.geometry.boundingBox),this.getBoundingSphereAt(c,gn.geometry.boundingSphere),gn.raycast(e,vh);for(let u=0,d=vh.length;u<d;u++){let p=vh[u];p.object=this,p.batchId=c,t.push(p)}vh.length=0}gn.material=null,gn.geometry.index=null,gn.geometry.attributes={},gn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._drawRanges=e._drawRanges.map((t=>({...t}))),this._reservedRanges=e._reservedRanges.map((t=>({...t}))),this._visibility=e._visibility.slice(),this._active=e._active.slice(),this._bounds=e._bounds.map((t=>({boxInitialized:t.boxInitialized,box:t.box.clone(),sphereInitialized:t.sphereInitialized,sphere:t.sphere.clone()}))),this._maxGeometryCount=e._maxGeometryCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.slice(),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this}onBeforeRender(e,t,n,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=r.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=this._active,c=this._visibility,h=this._multiDrawStarts,u=this._multiDrawCounts,d=this._drawRanges,p=this.perObjectFrustumCulled;p&&(b1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Pp.setFromProjectionMatrix(b1,e.coordinateSystem));let f=0;if(this.sortObjects){M1.copy(this.matrixWorld).invert(),rl.setFromMatrixPosition(n.matrixWorld).applyMatrix4(M1);for(let v=0,x=c.length;v<x;v++)if(c[v]&&l[v]){this.getMatrixAt(v,Br),this.getBoundingSphereAt(v,ys).applyMatrix4(Br);let y=!1;if(p&&(y=!Pp.intersectsSphere(ys)),!y){let _=rl.distanceTo(ys.center);Lp.push(d[v],_)}}let g=Lp.list,m=this.customSort;m===null?g.sort(s.transparent?kb:Bb):m.call(this,g,n);for(let v=0,x=g.length;v<x;v++){let y=g[v];h[f]=y.start*o,u[f]=y.count,f++}Lp.reset()}else for(let g=0,m=c.length;g<m;g++)if(c[g]&&l[g]){let v=!1;if(p&&(this.getMatrixAt(g,Br),this.getBoundingSphereAt(g,ys).applyMatrix4(Br),v=!Pp.intersectsSphere(ys)),!v){let x=d[g];h[f]=x.start*o,u[f]=x.count,f++}}this._multiDrawCount=f,this._visibilityChanged=!1}onBeforeShadow(e,t,n,r,s,a){this.onBeforeRender(e,null,r,s,a)}},cn=class extends rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nu=new A,iu=new A,S1=new Le,sl=new Xr,xh=new nn,Ip=new A,w1=new A,zi=class extends ot{constructor(e=new He,t=new cn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)nu.fromBufferAttribute(t,r-1),iu.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=nu.distanceTo(iu);e.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xh.copy(n.boundingSphere),xh.applyMatrix4(r),xh.radius+=s,e.ray.intersectsSphere(xh)===!1)return;S1.copy(r).invert(),sl.copy(e.ray).applyMatrix4(S1);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let f=d,g=p-1;f<g;f+=c){let m=h.getX(f),v=h.getX(f+1),x=yh(this,e,sl,l,m,v);x&&t.push(x)}if(this.isLineLoop){let f=h.getX(p-1),g=h.getX(d),m=yh(this,e,sl,l,f,g);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,g=p-1;f<g;f+=c){let m=yh(this,e,sl,l,f,f+1);m&&t.push(m)}if(this.isLineLoop){let f=yh(this,e,sl,l,p-1,d);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yh(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(nu.fromBufferAttribute(a,r),iu.fromBufferAttribute(a,s),t.distanceSqToSegment(nu,iu,Ip,w1)>n)return;Ip.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(Ip);return o<e.near||o>e.far?void 0:{distance:o,point:w1.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,object:i}}var T1=new A,E1=new A,ii=class extends zi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)T1.fromBufferAttribute(t,r),E1.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+T1.distanceTo(E1);e.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ru=class extends zi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ol=class extends rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},A1=new Le,Nf=new Xr,_h=new nn,Mh=new A,su=class extends ot{constructor(e=new He,t=new Ol){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_h.copy(n.boundingSphere),_h.applyMatrix4(r),_h.radius+=s,e.ray.intersectsSphere(_h)===!1)return;A1.copy(r).invert(),Nf.copy(e.ray).applyMatrix4(A1);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);Mh.fromBufferAttribute(h,p),R1(Mh,p,l,r,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Mh.fromBufferAttribute(h,u),R1(Mh,u,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function R1(i,e,t,n,r,s,a){let o=Nf.distanceSqToPoint(i);if(o<t){let l=new A;Nf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Of=class extends Wt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Yt,this.magFilter=s!==void 0?s:Yt,this.generateMipmaps=!1;let h=this;"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback((function u(){h.needsUpdate=!0,e.requestVideoFrameCallback(u)}))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!("requestVideoFrameCallback"in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},zf=class extends Wt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Gt,this.minFilter=Gt,this.generateMipmaps=!1,this.needsUpdate=!0}},Qa=class extends Wt{constructor(e,t,n,r,s,a,o,l,c,h,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Ff=class extends Qa{constructor(e,t,n,r,s,a){super(e,t,n,s,a),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=Oi}},Bf=class extends Qa{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,hr),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Fs=class extends Wt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new te:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new A,r=[],s=[],a=[],o=new A,l=new Le;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new A)}s[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(It(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(It(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},eo=class extends Hn{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new te){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},au=class extends eo{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wm(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,r(a,o,d,p)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}var bh=new A,Dp=new Wm,Up=new Wm,Np=new Wm,ou=class extends Hn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new A){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(bh.subVectors(r[0],r[1]).add(r[0]),o=bh);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(bh.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=bh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),Dp.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,g,m),Up.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,g,m),Np.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(Dp.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Up.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Np.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Dp.calc(h),Up.calc(h),Np.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new A().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function C1(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function ul(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function dl(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var zl=class extends Hn{constructor(e=new te,t=new te,n=new te,r=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new te){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(dl(e,r.x,s.x,a.x,o.x),dl(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lu=class extends Hn{constructor(e=new A,t=new A,n=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new A){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(dl(e,r.x,s.x,a.x,o.x),dl(e,r.y,s.y,a.y,o.y),dl(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fl=class extends Hn{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cu=class extends Hn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends Hn{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ul(e,r.x,s.x,a.x),ul(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends Hn{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ul(e,r.x,s.x,a.x),ul(e,r.y,s.y,a.y),ul(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(C1(o,l.x,c.x,h.x,u.x),C1(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new te().fromArray(r))}return this}},hu=Object.freeze({__proto__:null,ArcCurve:au,CatmullRomCurve3:ou,CubicBezierCurve:zl,CubicBezierCurve3:lu,EllipseCurve:eo,LineCurve:Fl,LineCurve3:cu,QuadraticBezierCurve:Bl,QuadraticBezierCurve3:kl,SplineCurve:Vl}),uu=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new hu[r.type]().fromJSON(r))}return this}},Bs=class extends uu{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fl(this.currentPoint.clone(),new te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Bl(this.currentPoint.clone(),new te(e,t),new te(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new zl(this.currentPoint.clone(),new te(e,t),new te(n,r),new te(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Vl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new eo(e,t,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hl=class i extends He{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=It(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new A,d=new te,p=new A,f=new A,g=new A,m=0,v=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let x=0;x<=t;x++){let y=n+x*h*r,_=Math.sin(y),S=Math.cos(y);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*_,u.y=e[b].y,u.z=e[b].x*S,a.push(u.x,u.y,u.z),d.x=x/t,d.y=b/(e.length-1),o.push(d.x,d.y);let T=l[3*b+0]*_,C=l[3*b+1],N=l[3*b+0]*S;c.push(T,C,N)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,S=_,b=_+e.length,T=_+e.length+1,C=_+1;s.push(S,b,C),s.push(T,C,b)}this.setIndex(s),this.setAttribute("position",new Me(a,3)),this.setAttribute("uv",new Me(o,2)),this.setAttribute("normal",new Me(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},du=class i extends Hl{constructor(e=1,t=1,n=4,r=8){let s=new Bs;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},pu=class i extends He{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new A,h=new te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},to=class i extends He{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,g=[],m=n/2,v=0;function x(y){let _=f,S=new te,b=new A,T=0,C=y===!0?e:t,N=y===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,m*N,0),d.push(0,N,0),p.push(.5,.5),f++;let z=f;for(let L=0;L<=r;L++){let D=L/r*l+o,G=Math.cos(D),J=Math.sin(D);b.x=C*J,b.y=m*N,b.z=C*G,u.push(b.x,b.y,b.z),d.push(0,N,0),S.x=.5*G+.5,S.y=.5*J*N+.5,p.push(S.x,S.y),f++}for(let L=0;L<r;L++){let D=_+L,G=z+L;y===!0?h.push(G,G+1,D):h.push(G+1,G,D),T+=3}c.addGroup(v,T,y===!0?1:2),v+=T}(function(){let y=new A,_=new A,S=0,b=(t-e)/n;for(let T=0;T<=s;T++){let C=[],N=T/s,z=N*(t-e)+e;for(let L=0;L<=r;L++){let D=L/r,G=D*l+o,J=Math.sin(G),O=Math.cos(G);_.x=z*J,_.y=-N*n+m,_.z=z*O,u.push(_.x,_.y,_.z),y.set(J,b,O).normalize(),d.push(y.x,y.y,y.z),p.push(D,1-N),C.push(f++)}g.push(C)}for(let T=0;T<r;T++)for(let C=0;C<s;C++){let N=g[C][T],z=g[C+1][T],L=g[C+1][T+1],D=g[C][T+1];h.push(N,z,D),h.push(z,L,D),S+=6}c.addGroup(v,S,0),v+=S})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fu=class i extends to{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yr=class i extends He{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(d,p,f,g){let m=g+1,v=[];for(let x=0;x<=m;x++){v[x]=[];let y=d.clone().lerp(f,x/m),_=p.clone().lerp(f,x/m),S=m-x;for(let b=0;b<=S;b++)v[x][b]=b===0&&x===m?y:y.clone().lerp(_,b/S)}for(let x=0;x<m;x++)for(let y=0;y<2*(m-x)-1;y++){let _=Math.floor(y/2);y%2==0?(l(v[x][_+1]),l(v[x+1][_]),l(v[x][_])):(l(v[x][_+1]),l(v[x+1][_+1]),l(v[x+1][_]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,g){g<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new A,f=new A,g=new A;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],g),o(p,f,g,d)})(r),(function(d){let p=new A;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let d=new A;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let g=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-m)}var p;(function(){let f=new A,g=new A,m=new A,v=new A,x=new te,y=new te,_=new te;for(let S=0,b=0;S<s.length;S+=9,b+=6){f.set(s[S+0],s[S+1],s[S+2]),g.set(s[S+3],s[S+4],s[S+5]),m.set(s[S+6],s[S+7],s[S+8]),x.set(a[b+0],a[b+1]),y.set(a[b+2],a[b+3]),_.set(a[b+4],a[b+5]),v.copy(f).add(g).add(m).divideScalar(3);let T=u(v);h(x,b+0,f,T),h(y,b+2,g,T),h(_,b+4,m,T)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],v=a[f+4],x=Math.max(g,m,v),y=Math.min(g,m,v);x>.9&&y<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Me(s,3)),this.setAttribute("normal",new Me(s.slice(),3)),this.setAttribute("uv",new Me(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},mu=class i extends Yr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Sh=new A,wh=new A,Op=new A,Th=new sr,gu=class extends He{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Is*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:v}=Th;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),Th.getNormal(Op),u[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let y=(x+1)%3,_=u[x],S=u[y],b=Th[h[x]],T=Th[h[y]],C=`${_}_${S}`,N=`${S}_${_}`;N in d&&d[N]?(Op.dot(d[N].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(T.x,T.y,T.z)),d[N]=null):C in d||(d[C]={index0:c[x],index1:c[y],normal:Op.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];Sh.fromBufferAttribute(o,g),wh.fromBufferAttribute(o,m),p.push(Sh.x,Sh.y,Sh.z),p.push(wh.x,wh.y,wh.z)}this.setAttribute("position",new Me(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},lr=class extends Bs{constructor(e){super(e),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Bs().fromJSON(r))}return this}},Gb=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=P1(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(n&&(s=(function(f,g,m,v){let x=[],y,_,S,b,T;for(y=0,_=g.length;y<_;y++)S=g[y]*v,b=y<_-1?g[y+1]*v:f.length,T=P1(f,S,b,v,!1),T===T.next&&(T.steiner=!0),x.push(Kb(T));for(x.sort(Yb),y=0;y<x.length;y++)m=Zb(x[y],m);return m})(i,e,s,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let f=t;f<r;f+=t)u=i[f],d=i[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Gl(s,a,t,o,l,p,0),a};function P1(i,e,t,n,r){let s,a;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(i,e,t,n)>0)for(s=e;s<t;s+=n)a=L1(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=L1(s,i[s],i[s+1],a);return a&&nd(a,a.next)&&(Xl(a),a=a.next),a}function ks(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!nd(n,n.next)&&Rt(n.prev,n,n.next)!==0)n=n.next;else{if(Xl(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Gl(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=kf(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(g){let m,v,x,y,_,S,b,T,C=1;do{for(v=g,g=null,_=null,S=0;v;){for(S++,x=v,b=0,m=0;m<C&&(b++,x=x.nextZ,x);m++);for(T=C;b>0||T>0&&x;)b!==0&&(T===0||!x||v.z<=x.z)?(y=v,v=v.nextZ,b--):(y=x,x=x.nextZ,T--),_?_.nextZ=y:g=y,y.prevZ=_,_=y;v=x}_.nextZ=null,C*=2}while(S>1)})(f)})(i,n,r,s);let o,l,c=i;for(;i.prev!==i.next;)if(o=i.prev,l=i.next,s?Xb(i,n,r,s):Wb(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Xl(i),i=l.next,c=l.next;else if((i=l)===c){a?a===1?Gl(i=jb(ks(i),e,t),e,t,n,r,s,2):a===2&&qb(i,e,t,n,r,s):Gl(ks(i),e,t,n,r,s,1);break}}function Wb(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Va(r,o,s,l,a,c,f.x,f.y)&&Rt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Xb(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Rt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,v=kf(p,f,e,t,n),x=kf(g,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=v&&_&&_.z<=x;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&Va(o,h,l,u,c,d,y.x,y.y)&&Rt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Va(o,h,l,u,c,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=v;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&Va(o,h,l,u,c,d,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Va(o,h,l,u,c,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function jb(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!nd(r,s)&&Rv(r,n,n.next,s)&&Wl(r,s)&&Wl(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Xl(n),Xl(n.next),n=i=s),n=n.next}while(n!==i);return ks(n)}function qb(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$b(a,o)){let l=Cv(a,o);return a=ks(a,a.next),l=ks(l,l.next),Gl(a,e,t,n,r,s,0),void Gl(l,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function Yb(i,e){return i.x-e.x}function Zb(i,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,g=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&Va(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Wl(o,r)&&(f<g||f===g&&(o.x>a.x||o.x===a.x&&Jb(a,o)))&&(a=o,g=f)),o=o.next;while(o!==u);return a})(i,e);if(!t)return e;let n=Cv(t,i);return ks(n,n.next),ks(t,t.next)}function Jb(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function kf(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Kb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Va(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function $b(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&Rv(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(Wl(i,e)&&Wl(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||nd(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function nd(i,e){return i.x===e.x&&i.y===e.y}function Rv(i,e,t,n){let r=Ah(Rt(i,e,t)),s=Ah(Rt(i,e,n)),a=Ah(Rt(t,n,i)),o=Ah(Rt(t,n,e));return r!==s&&a!==o||!(r!==0||!Eh(i,t,e))||!(s!==0||!Eh(i,n,e))||!(a!==0||!Eh(t,i,n))||!(o!==0||!Eh(t,e,n))}function Eh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ah(i){return i>0?1:i<0?-1:0}function Wl(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function Cv(i,e){let t=new Vf(i.i,i.x,i.y),n=new Vf(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function L1(i,e,t,n){let r=new Vf(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Xl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vf(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ni=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];I1(e),D1(n,e);let a=e.length;t.forEach(I1);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,D1(n,t[l]);let o=Gb(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function I1(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function D1(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var vu=class i extends He{constructor(e=new lr([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Qb,y,_,S,b,T,C=!1;v&&(y=v.getSpacedPoints(h),C=!0,d=!1,_=v.computeFrenetFrames(h,!1),S=new A,b=new A,T=new A),d||(m=0,p=0,f=0,g=0);let N=o.extractPoints(c),z=N.shape,L=N.holes;if(!Ni.isClockWise(z)){z=z.reverse();for(let P=0,k=L.length;P<k;P++){let M=L[P];Ni.isClockWise(M)&&(L[P]=M.reverse())}}let D=Ni.triangulateShape(z,L),G=z;for(let P=0,k=L.length;P<k;P++){let M=L[P];z=z.concat(M)}function J(P,k,M){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(k,M)}let O=z.length,H=D.length;function j(P,k,M){let I,V,F,W=P.x-k.x,ae=P.y-k.y,re=M.x-P.x,ie=M.y-P.y,be=W*W+ae*ae,fe=W*ie-ae*re;if(Math.abs(fe)>Number.EPSILON){let we=Math.sqrt(be),Ne=Math.sqrt(re*re+ie*ie),qe=k.x-ae/we,Ee=k.y+W/we,Oe=((M.x-ie/Ne-qe)*ie-(M.y+re/Ne-Ee)*re)/(W*ie-ae*re);I=qe+W*Oe-P.x,V=Ee+ae*Oe-P.y;let Ye=I*I+V*V;if(Ye<=2)return new te(I,V);F=Math.sqrt(Ye/2)}else{let we=!1;W>Number.EPSILON?re>Number.EPSILON&&(we=!0):W<-Number.EPSILON?re<-Number.EPSILON&&(we=!0):Math.sign(ae)===Math.sign(ie)&&(we=!0),we?(I=-ae,V=W,F=Math.sqrt(be)):(I=W,V=ae,F=Math.sqrt(be/2))}return new te(I/F,V/F)}let q=[];for(let P=0,k=G.length,M=k-1,I=P+1;P<k;P++,M++,I++)M===k&&(M=0),I===k&&(I=0),q[P]=j(G[P],G[M],G[I]);let he=[],xe,$=q.concat();for(let P=0,k=L.length;P<k;P++){let M=L[P];xe=[];for(let I=0,V=M.length,F=V-1,W=I+1;I<V;I++,F++,W++)F===V&&(F=0),W===V&&(W=0),xe[I]=j(M[I],M[F],M[W]);he.push(xe),$=$.concat(xe)}for(let P=0;P<m;P++){let k=P/m,M=p*Math.cos(k*Math.PI/2),I=f*Math.sin(k*Math.PI/2)+g;for(let V=0,F=G.length;V<F;V++){let W=J(G[V],q[V],I);w(W.x,W.y,-M)}for(let V=0,F=L.length;V<F;V++){let W=L[V];xe=he[V];for(let ae=0,re=W.length;ae<re;ae++){let ie=J(W[ae],xe[ae],I);w(ie.x,ie.y,-M)}}}let se=f+g;for(let P=0;P<O;P++){let k=d?J(z[P],$[P],se):z[P];C?(b.copy(_.normals[0]).multiplyScalar(k.x),S.copy(_.binormals[0]).multiplyScalar(k.y),T.copy(y[0]).add(b).add(S),w(T.x,T.y,T.z)):w(k.x,k.y,0)}for(let P=1;P<=h;P++)for(let k=0;k<O;k++){let M=d?J(z[k],$[k],se):z[k];C?(b.copy(_.normals[P]).multiplyScalar(M.x),S.copy(_.binormals[P]).multiplyScalar(M.y),T.copy(y[P]).add(b).add(S),w(T.x,T.y,T.z)):w(M.x,M.y,u/h*P)}for(let P=m-1;P>=0;P--){let k=P/m,M=p*Math.cos(k*Math.PI/2),I=f*Math.sin(k*Math.PI/2)+g;for(let V=0,F=G.length;V<F;V++){let W=J(G[V],q[V],I);w(W.x,W.y,u+M)}for(let V=0,F=L.length;V<F;V++){let W=L[V];xe=he[V];for(let ae=0,re=W.length;ae<re;ae++){let ie=J(W[ae],xe[ae],I);C?w(ie.x,ie.y+y[h-1].y,y[h-1].x+M):w(ie.x,ie.y,u+M)}}}function le(P,k){let M=P.length;for(;--M>=0;){let I=M,V=M-1;V<0&&(V=P.length-1);for(let F=0,W=h+2*m;F<W;F++){let ae=O*F,re=O*(F+1);B(k+I+ae,k+V+ae,k+V+re,k+I+re)}}}function w(P,k,M){l.push(P),l.push(k),l.push(M)}function E(P,k,M){Y(P),Y(k),Y(M);let I=r.length/3,V=x.generateTopUV(n,r,I-3,I-2,I-1);U(V[0]),U(V[1]),U(V[2])}function B(P,k,M,I){Y(P),Y(k),Y(I),Y(k),Y(M),Y(I);let V=r.length/3,F=x.generateSideWallUV(n,r,V-6,V-3,V-2,V-1);U(F[0]),U(F[1]),U(F[3]),U(F[1]),U(F[2]),U(F[3])}function Y(P){r.push(l[3*P+0]),r.push(l[3*P+1]),r.push(l[3*P+2])}function U(P){s.push(P.x),s.push(P.y)}(function(){let P=r.length/3;if(d){let k=0,M=O*k;for(let I=0;I<H;I++){let V=D[I];E(V[2]+M,V[1]+M,V[0]+M)}k=h+2*m,M=O*k;for(let I=0;I<H;I++){let V=D[I];E(V[0]+M,V[1]+M,V[2]+M)}}else{for(let k=0;k<H;k++){let M=D[k];E(M[2],M[1],M[0])}for(let k=0;k<H;k++){let M=D[k];E(M[0]+O*h,M[1]+O*h,M[2]+O*h)}}n.addGroup(P,r.length/3-P,0)})(),(function(){let P=r.length/3,k=0;le(G,k),k+=G.length;for(let M=0,I=L.length;M<I;M++){let V=L[M];le(V,k),k+=V.length}n.addGroup(P,r.length/3-P,1)})()}this.setAttribute("position",new Me(r,3)),this.setAttribute("uv",new Me(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new hu[r.type]().fromJSON(r)),new i(n,e.options)}},Qb={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new te(s,a),new te(o,l),new te(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*r],p=e[3*r+1],f=e[3*r+2],g=e[3*s],m=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new te(a,1-l),new te(c,1-u),new te(d,1-f),new te(g,1-v)]:[new te(o,1-l),new te(h,1-u),new te(p,1-f),new te(m,1-v)]}},xu=class i extends Yr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},jl=class i extends Yr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yu=class i extends He{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new A,f=new te;for(let g=0;g<=r;g++){for(let m=0;m<=n;m++){let v=s+m/n*a;p.x=u*Math.cos(v),p.y=u*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<r;g++){let m=g*(n+1);for(let v=0;v<n;v++){let x=v+m,y=x,_=x+n+1,S=x+n+2,b=x+1;o.push(y,_,b),o.push(_,S,b)}}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},_u=class i extends He{constructor(e=new lr([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Ni.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let x=f[m];Ni.isClockWise(x)===!0&&(f[m]=x.reverse())}let g=Ni.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let x=f[m];p=p.concat(x)}for(let m=0,v=p.length;m<v;m++){let x=p[m];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,v=g.length;m<v;m++){let x=g[m],y=x[0]+u,_=x[1]+u,S=x[2]+u;n.push(y,_,S),l+=3}}this.setIndex(n),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(s,3)),this.setAttribute("uv",new Me(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},ql=class i extends He{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,d=new A,p=[],f=[],g=[],m=[];for(let v=0;v<=n;v++){let x=[],y=v/n,_=0;v===0&&a===0?_=.5/t:v===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let b=S/t;u.x=-e*Math.cos(r+b*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(r+b*s)*Math.sin(a+y*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(b+_,1-y),x.push(c++)}h.push(x)}for(let v=0;v<n;v++)for(let x=0;x<t;x++){let y=h[v][x+1],_=h[v][x],S=h[v+1][x],b=h[v+1][x+1];(v!==0||a>0)&&p.push(y,_,b),(v!==n-1||l<Math.PI)&&p.push(_,S,b)}this.setIndex(p),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(g,3)),this.setAttribute("uv",new Me(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Mu=class i extends Yr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},bu=class i extends He{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new A,u=new A,d=new A;for(let p=0;p<=n;p++)for(let f=0;f<=r;f++){let g=f/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=r;f++){let g=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,v=(r+1)*(p-1)+f,x=(r+1)*p+f;a.push(g,m,x),a.push(m,v,x)}this.setIndex(a),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Su=class i extends He{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new A,d=new A,p=new A,f=new A,g=new A,m=new A,v=new A;for(let y=0;y<=n;++y){let _=y/n*s*Math.PI*2;x(_,s,a,e,p),x(_+.01,s,a,e,f),m.subVectors(f,p),v.addVectors(f,p),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let S=0;S<=r;++S){let b=S/r*Math.PI*2,T=-t*Math.cos(b),C=t*Math.sin(b);u.x=p.x+(T*v.x+C*g.x),u.y=p.y+(T*v.y+C*g.y),u.z=p.z+(T*v.z+C*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(y/n),h.push(S/r)}}for(let y=1;y<=n;y++)for(let _=1;_<=r;_++){let S=(r+1)*(y-1)+(_-1),b=(r+1)*y+(_-1),T=(r+1)*y+_,C=(r+1)*(y-1)+_;o.push(S,b,C),o.push(b,T,C)}function x(y,_,S,b,T){let C=Math.cos(y),N=Math.sin(y),z=S/_*y,L=Math.cos(z);T.x=b*(2+L)*.5*C,T.y=b*(2+L)*N*.5,T.z=b*Math.sin(z)*.5}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},wu=class i extends He{constructor(e=new kl(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new te,h=new A,u=[],d=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let v=a.normals[m],x=a.binormals[m];for(let y=0;y<=r;y++){let _=y/r*Math.PI*2,S=Math.sin(_),b=-Math.cos(_);l.x=b*v.x+S*x.x,l.y=b*v.y+S*x.y,l.z=b*v.z+S*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=r;v++)c.x=m/t,c.y=v/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=r;v++){let x=(r+1)*(m-1)+(v-1),y=(r+1)*m+(v-1),_=(r+1)*m+v,S=(r+1)*(m-1)+v;f.push(x,y,S),f.push(y,_,S)}})()})(),this.setIndex(f),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new hu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Tu=class extends He{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new A,s=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),v=o.getX(p+(g+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),U1(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),U1(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Me(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function U1(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var N1=Object.freeze({__proto__:null,BoxGeometry:Ns,CapsuleGeometry:du,CircleGeometry:pu,ConeGeometry:fu,CylinderGeometry:to,DodecahedronGeometry:mu,EdgesGeometry:gu,ExtrudeGeometry:vu,IcosahedronGeometry:xu,LatheGeometry:Hl,OctahedronGeometry:jl,PlaneGeometry:jr,PolyhedronGeometry:Yr,RingGeometry:yu,ShapeGeometry:_u,SphereGeometry:ql,TetrahedronGeometry:Mu,TorusGeometry:bu,TorusKnotGeometry:Su,TubeGeometry:wu,WireframeGeometry:Tu}),Eu=class extends rn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ye(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Au=class extends wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yl=class extends rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ru=class extends Yl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Cu=class extends rn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ye(16777215),this.specular=new ye(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pu=class extends rn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ye(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lu=class extends rn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Iu=class extends rn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Du=class extends rn{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ye(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},Uu=class extends cn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Ps(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lv(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort((function(n,r){return i[n]-i[r]})),t}function Hf(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function Xm(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var eS={convertArray:Ps,isTypedArray:Pv,getKeyframeOrder:Lv,sortedArray:Hf,flattenJSON:Xm,subclip:function(i,e,t,n,r=30){let s=i.clone();s.name=e;let a=[];for(let l=0;l<s.tracks.length;++l){let c=s.tracks[l],h=c.getValueSize(),u=[],d=[];for(let p=0;p<c.times.length;++p){let f=c.times[p]*r;if(!(f<t||f>=n)){u.push(c.times[p]);for(let g=0;g<h;++g)d.push(c.values[p*h+g])}}u.length!==0&&(c.times=Ps(u,c.times.constructor),c.values=Ps(d,c.values.constructor),a.push(c))}s.tracks=a;let o=1/0;for(let l=0;l<s.tracks.length;++l)o>s.tracks[l].times[0]&&(o=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*o);return s.resetDuration(),s},makeClipAdditive:function(i,e=0,t=i,n=30){n<=0&&(n=30);let r=t.tracks.length,s=e/n;for(let a=0;a<r;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find((function(v){return v.name===o.name&&v.ValueTypeName===l}));if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=p/3);let f=o.times.length-1,g;if(s<=o.times[0]){let v=h,x=u-h;g=o.values.slice(v,x)}else if(s>=o.times[f]){let v=f*u+h,x=v+u-h;g=o.values.slice(v,x)}else{let v=o.createInterpolant(),x=h,y=u-h;v.evaluate(s),g=v.resultBuffer.slice(x,y)}l==="quaternion"&&new vn().fromArray(g).normalize().conjugate().toArray(g);let m=c.times.length;for(let v=0;v<m;++v){let x=v*p+d;if(l==="quaternion")vn.multiplyQuaternionsFlat(c.values,x,g,0,c.values,x);else{let y=p-2*d;for(let _=0;_<y;++_)c.values[x+_]-=g[_]}}}return i.blendMode=Hm,i}},Vs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(e>=s)break e;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nu=class extends Vs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rs,endingEnd:Rs}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cs:s=e,o=2*t-n;break;case yl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cs:a=e,l=2*n-t;break;case yl:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(r-t),g=f*f,m=g*f,v=-d*m+2*d*g-d*f,x=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,y=(-1-p)*m+(1.5+p)*g+.5*f,_=p*m-p*g;for(let S=0;S!==o;++S)s[S]=v*a[h+S]+x*a[c+S]+y*a[l+S]+_*a[u+S];return s}},Zl=class extends Vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Ou=class extends Vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ps(t,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ps(e.times,Array),values:Ps(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vl:t=this.InterpolantFactoryMethodDiscrete;break;case xl:t=this.InterpolantFactoryMethodLinear;break;case kh:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vl;case this.InterpolantFactoryMethodLinear:return xl;case this.InterpolantFactoryMethodSmooth:return kh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Pv(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===kh,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Bn.prototype.TimeBufferType=Float32Array,Bn.prototype.ValueBufferType=Float32Array,Bn.prototype.DefaultInterpolation=xl;var tr=class extends Bn{};tr.prototype.ValueTypeName="bool",tr.prototype.ValueBufferType=Array,tr.prototype.DefaultInterpolation=vl,tr.prototype.InterpolantFactoryMethodLinear=void 0,tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Bn{};Jl.prototype.ValueTypeName="color";var Hs=class extends Bn{};Hs.prototype.ValueTypeName="number";var zu=class extends Vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)vn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Hr=class extends Bn{InterpolantFactoryMethodLinear(e){return new zu(this.times,this.values,this.getValueSize(),e)}};Hr.prototype.ValueTypeName="quaternion",Hr.prototype.DefaultInterpolation=xl,Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends Bn{};nr.prototype.ValueTypeName="string",nr.prototype.ValueBufferType=Array,nr.prototype.DefaultInterpolation=vl,nr.prototype.InterpolantFactoryMethodLinear=void 0,nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends Bn{};Gs.prototype.ValueTypeName="vector";var Ws=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Fn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(tS(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(Bn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=Lv(l);l=Hf(l,1,h),c=Hf(c,1,h),r||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new Hs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=r[u];d||(r[u]=d=[]),d.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,f){if(d.length!==0){let g=[],m=[];Xm(d,g,m,p),g.length!==0&&f.push(new h(u,g,m))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let f=0;f<u[p].morphTargets.length;f++)d[u[p].morphTargets[f]]=-1;for(let f in d){let g=[],m=[];for(let v=0;v!==u[p].morphTargets.length;++v){let x=u[p];g.push(x.time),m.push(x.morphTarget===f?1:0)}r.push(new Hs(".morphTargetInfluence["+f+"]",g,m))}l=d.length*a}else{let d=".bones["+t[h].name+"]";n(Gs,d+".position",u,"pos",r),n(Hr,d+".quaternion",u,"rot",r),n(Gs,d+".scale",u,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function tS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hs;case"vector":case"vector2":case"vector3":case"vector4":return Gs;case"color":return Jl;case"quaternion":return Hr;case"bool":case"boolean":return tr;case"string":return nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(i.type);if(i.times===void 0){let t=[],n=[];Xm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ar={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Kl=class{constructor(e,t,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Iv=new Kl,xn=class{constructor(e){this.manager=e!==void 0?e:Iv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(r,s){n.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi={},Gf=class extends Error{constructor(e,t){super(e),this.response=t}},_i=class extends xn{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ar.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(s),this.manager.itemEnd(e)}),0),s;if(Qi[e]!==void 0)return void Qi[e].push({onLoad:t,onProgress:n,onError:r});Qi[e]=[],Qi[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then((c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Qi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,g=0,m=new ReadableStream({start(v){(function x(){u.read().then((({done:y,value:_})=>{if(y)v.close();else{g+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:f,loaded:g,total:p});for(let b=0,T=h.length;b<T;b++){let C=h[b];C.onProgress&&C.onProgress(S)}v.enqueue(_),x()}}))})()}});return new Response(m)}throw new Gf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)})).then((c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h=>new DOMParser().parseFromString(h,o)));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then((p=>d.decode(p)))}}})).then((c=>{ar.add(e,c);let h=Qi[e];delete Qi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}})).catch((c=>{let h=Qi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Qi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Wf=class extends xn{constructor(e){super(e)}load(e,t,n,r){let s=this,a=new _i(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,(function(o){try{t(s.parse(JSON.parse(o)))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}}),n,r)}parse(e){let t=[];for(let n=0;n<e.length;n++){let r=Ws.parse(e[n]);t.push(r)}return t}},Xf=class extends xn{constructor(e){super(e)}load(e,t,n,r){let s=this,a=[],o=new Qa,l=new _i(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(s.withCredentials);let c=0;function h(u){l.load(e[u],(function(d){let p=s.parse(d,!0);a[u]={width:p.width,height:p.height,format:p.format,mipmaps:p.mipmaps},c+=1,c===6&&(p.mipmapCount===1&&(o.minFilter=Yt),o.image=a,o.format=p.format,o.needsUpdate=!0,t&&t(o))}),n,r)}if(Array.isArray(e))for(let u=0,d=e.length;u<d;++u)h(u);else l.load(e,(function(u){let d=s.parse(u,!0);if(d.isCubemap){let p=d.mipmaps.length/d.mipmapCount;for(let f=0;f<p;f++){a[f]={mipmaps:[]};for(let g=0;g<d.mipmapCount;g++)a[f].mipmaps.push(d.mipmaps[f*d.mipmapCount+g]),a[f].format=d.format,a[f].width=d.width,a[f].height=d.height}o.image=a}else o.image.width=d.width,o.image.height=d.height,o.mipmaps=d.mipmaps;d.mipmapCount===1&&(o.minFilter=Yt),o.format=d.format,o.needsUpdate=!0,t&&t(o)}),n,r);return o}},Xs=class extends xn{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ar.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=Tl("img");function l(){h(),ar.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}},jf=class extends xn{constructor(e){super(e)}load(e,t,n,r){let s=new Os;s.colorSpace=In;let a=new Xs(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],(function(h){s.images[c]=h,o++,o===6&&(s.needsUpdate=!0,t&&t(s))}),void 0,r)}for(let c=0;c<e.length;++c)l(c);return s}},qf=class extends xn{constructor(e){super(e)}load(e,t,n,r){let s=this,a=new Ui,o=new _i(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,(function(l){let c;try{c=s.parse(l)}catch(h){if(r===void 0)return void console.error(h);r(h)}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:Oi,a.wrapT=c.wrapT!==void 0?c.wrapT:Oi,a.magFilter=c.magFilter!==void 0?c.magFilter:Yt,a.minFilter=c.minFilter!==void 0?c.minFilter:Yt,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=ir),c.mipmapCount===1&&(a.minFilter=Yt),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)}),n,r),a}},Yf=class extends xn{constructor(e){super(e)}load(e,t,n,r){let s=new Wt,a=new Xs(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),n,r),s}},Fi=class extends ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Fu=class extends Fi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zp=new Le,O1=new A,z1=new A,$l=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;O1.setFromMatrixPosition(e.matrixWorld),t.position.copy(O1),z1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(z1),t.updateMatrixWorld(),zp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zp),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zf=class extends $l{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*Xa*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;n===t.fov&&r===t.aspect&&s===t.far||(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Bu=class extends Fi{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Zf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},F1=new Le,al=new A,Fp=new A,Jf=class extends $l{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),al.setFromMatrixPosition(e.matrixWorld),n.position.copy(al),Fp.copy(n.position),Fp.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Fp),n.updateMatrixWorld(),r.makeTranslation(-al.x,-al.y,-al.z),F1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(F1)}},ku=class extends Fi{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Jf}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Kf=class extends $l{constructor(){super(new Ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vu=class extends Fi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new Kf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Hu=class extends Fi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Gu=class extends Fi{constructor(e,t,n=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Wu=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new A)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,r=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*r),t.addScaledVector(a[2],.488603*s),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],n*r*1.092548),t.addScaledVector(a[5],r*s*1.092548),t.addScaledVector(a[6],.315392*(3*s*s-1)),t.addScaledVector(a[7],n*s*1.092548),t.addScaledVector(a[8],.546274*(n*n-r*r)),t}getIrradianceAt(e,t){let n=e.x,r=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],1.023328*r),t.addScaledVector(a[2],1.023328*s),t.addScaledVector(a[3],1.023328*n),t.addScaledVector(a[4],.858086*n*r),t.addScaledVector(a[5],.858086*r*s),t.addScaledVector(a[6],.743125*s*s-.247708),t.addScaledVector(a[7],.858086*n*s),t.addScaledVector(a[8],.429043*(n*n-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let r=0;r<9;r++)n[r].fromArray(e,t+3*r);return this}toArray(e=[],t=0){let n=this.coefficients;for(let r=0;r<9;r++)n[r].toArray(e,t+3*r);return e}static getBasisAt(e,t){let n=e.x,r=e.y,s=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*r,t[5]=1.092548*r*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-r*r)}},Xu=class extends Fi{constructor(e=new Wu,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},ju=class i extends xn{constructor(e){super(e),this.textures={}}load(e,t,n,r){let s=this,a=new _i(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,(function(o){try{t(s.parse(JSON.parse(o)))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}}),n,r)}parse(e){let t=this.textures;function n(s){return t[s]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",s),t[s]}let r=i.createMaterialFromType(e.type);if(e.uuid!==void 0&&(r.uuid=e.uuid),e.name!==void 0&&(r.name=e.name),e.color!==void 0&&r.color!==void 0&&r.color.setHex(e.color),e.roughness!==void 0&&(r.roughness=e.roughness),e.metalness!==void 0&&(r.metalness=e.metalness),e.sheen!==void 0&&(r.sheen=e.sheen),e.sheenColor!==void 0&&(r.sheenColor=new ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(r.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&r.emissive!==void 0&&r.emissive.setHex(e.emissive),e.specular!==void 0&&r.specular!==void 0&&r.specular.setHex(e.specular),e.specularIntensity!==void 0&&(r.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&r.specularColor!==void 0&&r.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(r.shininess=e.shininess),e.clearcoat!==void 0&&(r.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(r.dispersion=e.dispersion),e.iridescence!==void 0&&(r.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(r.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(r.transmission=e.transmission),e.thickness!==void 0&&(r.thickness=e.thickness),e.attenuationDistance!==void 0&&(r.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&r.attenuationColor!==void 0&&r.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(r.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(r.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(r.fog=e.fog),e.flatShading!==void 0&&(r.flatShading=e.flatShading),e.blending!==void 0&&(r.blending=e.blending),e.combine!==void 0&&(r.combine=e.combine),e.side!==void 0&&(r.side=e.side),e.shadowSide!==void 0&&(r.shadowSide=e.shadowSide),e.opacity!==void 0&&(r.opacity=e.opacity),e.transparent!==void 0&&(r.transparent=e.transparent),e.alphaTest!==void 0&&(r.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(r.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(r.depthFunc=e.depthFunc),e.depthTest!==void 0&&(r.depthTest=e.depthTest),e.depthWrite!==void 0&&(r.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(r.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(r.blendSrc=e.blendSrc),e.blendDst!==void 0&&(r.blendDst=e.blendDst),e.blendEquation!==void 0&&(r.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(r.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(r.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(r.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&r.blendColor!==void 0&&r.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(r.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(r.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(r.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(r.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(r.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(r.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(r.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(r.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(r.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(r.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(r.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(r.rotation=e.rotation),e.linewidth!==void 0&&(r.linewidth=e.linewidth),e.dashSize!==void 0&&(r.dashSize=e.dashSize),e.gapSize!==void 0&&(r.gapSize=e.gapSize),e.scale!==void 0&&(r.scale=e.scale),e.polygonOffset!==void 0&&(r.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(r.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(r.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(r.dithering=e.dithering),e.alphaToCoverage!==void 0&&(r.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(r.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(r.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(r.visible=e.visible),e.toneMapped!==void 0&&(r.toneMapped=e.toneMapped),e.userData!==void 0&&(r.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?r.vertexColors=e.vertexColors>0:r.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let s in e.uniforms){let a=e.uniforms[s];switch(r.uniforms[s]={},a.type){case"t":r.uniforms[s].value=n(a.value);break;case"c":r.uniforms[s].value=new ye().setHex(a.value);break;case"v2":r.uniforms[s].value=new te().fromArray(a.value);break;case"v3":r.uniforms[s].value=new A().fromArray(a.value);break;case"v4":r.uniforms[s].value=new ft().fromArray(a.value);break;case"m3":r.uniforms[s].value=new ze().fromArray(a.value);break;case"m4":r.uniforms[s].value=new Le().fromArray(a.value);break;default:r.uniforms[s].value=a.value}}if(e.defines!==void 0&&(r.defines=e.defines),e.vertexShader!==void 0&&(r.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(r.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(r.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)r.extensions[s]=e.extensions[s];if(e.lights!==void 0&&(r.lights=e.lights),e.clipping!==void 0&&(r.clipping=e.clipping),e.size!==void 0&&(r.size=e.size),e.sizeAttenuation!==void 0&&(r.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(r.map=n(e.map)),e.matcap!==void 0&&(r.matcap=n(e.matcap)),e.alphaMap!==void 0&&(r.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(r.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(r.bumpScale=e.bumpScale),e.normalMap!==void 0&&(r.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(r.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),r.normalScale=new te().fromArray(s)}return e.displacementMap!==void 0&&(r.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(r.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(r.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(r.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(r.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(r.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(r.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(r.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(r.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(r.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(r.envMap=n(e.envMap)),e.envMapRotation!==void 0&&r.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(r.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(r.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(r.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(r.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(r.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(r.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(r.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(r.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(r.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(r.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(r.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(r.clearcoatNormalScale=new te().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(r.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(r.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(r.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(r.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(r.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(r.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(r.sheenRoughnessMap=n(e.sheenRoughnessMap)),r}setTextures(e){return this.textures=e,this}static createMaterialFromType(e){return new{ShadowMaterial:Eu,SpriteMaterial:Ul,RawShaderMaterial:Au,ShaderMaterial:wn,PointsMaterial:Ol,MeshPhysicalMaterial:Ru,MeshStandardMaterial:Yl,MeshPhongMaterial:Cu,MeshToonMaterial:Pu,MeshNormalMaterial:Lu,MeshLambertMaterial:Iu,MeshDepthMaterial:Ll,MeshDistanceMaterial:Il,MeshBasicMaterial:ni,MeshMatcapMaterial:Du,LineDashedMaterial:Uu,LineBasicMaterial:cn,Material:rn}[e]}},Ql=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},qu=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Yu=class extends xn{constructor(e){super(e)}load(e,t,n,r){let s=this,a=new _i(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,(function(o){try{t(s.parse(JSON.parse(o)))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}}),n,r)}parse(e){let t={},n={};function r(u,d){if(t[d]!==void 0)return t[d];let p=u.interleavedBuffers[d],f=(function(v,x){if(n[x]!==void 0)return n[x];let y=v.arrayBuffers,_=y[x],S=new Uint32Array(_).buffer;return n[x]=S,S})(u,p.buffer),g=ka(p.type,f),m=new $a(g,p.stride);return m.uuid=p.uuid,t[d]=m,m}let s=e.isInstancedBufferGeometry?new qu:new He,a=e.data.index;if(a!==void 0){let u=ka(a.type,a.array);s.setIndex(new et(u,1))}let o=e.data.attributes;for(let u in o){let d=o[u],p;if(d.isInterleavedBufferAttribute){let f=r(e.data,d.data);p=new zs(f,d.itemSize,d.offset,d.normalized)}else{let f=ka(d.type,d.array);p=new(d.isInstancedBufferAttribute?qr:et)(f,d.itemSize,d.normalized)}d.name!==void 0&&(p.name=d.name),d.usage!==void 0&&p.setUsage(d.usage),s.setAttribute(u,p)}let l=e.data.morphAttributes;if(l)for(let u in l){let d=l[u],p=[];for(let f=0,g=d.length;f<g;f++){let m=d[f],v;if(m.isInterleavedBufferAttribute){let x=r(e.data,m.data);v=new zs(x,m.itemSize,m.offset,m.normalized)}else{let x=ka(m.type,m.array);v=new et(x,m.itemSize,m.normalized)}m.name!==void 0&&(v.name=m.name),p.push(v)}s.morphAttributes[u]=p}e.data.morphTargetsRelative&&(s.morphTargetsRelative=!0);let c=e.data.groups||e.data.drawcalls||e.data.offsets;if(c!==void 0)for(let u=0,d=c.length;u!==d;++u){let p=c[u];s.addGroup(p.start,p.count,p.materialIndex)}let h=e.data.boundingSphere;if(h!==void 0){let u=new A;h.center!==void 0&&u.fromArray(h.center),s.boundingSphere=new nn(u,h.radius)}return e.name&&(s.name=e.name),e.userData&&(s.userData=e.userData),s}},$f=class extends xn{constructor(e){super(e)}load(e,t,n,r){let s=this,a=this.path===""?Ql.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new _i(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,(function(l){let c=null;try{c=JSON.parse(l)}catch(u){return r!==void 0&&r(u),void console.error("THREE:ObjectLoader: Can't parse "+e+".",u.message)}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry")return r!==void 0&&r(new Error("THREE.ObjectLoader: Can't load "+e)),void console.error("THREE.ObjectLoader: Can't load "+e);s.parse(c,t)}),n,r)}async loadAsync(e,t){let n=this.path===""?Ql.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||n;let r=new _i(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let s=await r.loadAsync(e,t),a=JSON.parse(s),o=a.metadata;if(o===void 0||o.type===void 0||o.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await this.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,r),a=this.parseImages(e.images,(function(){t!==void 0&&t(c)})),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,s,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),t!==void 0){let u=!1;for(let d in a)if(a[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,n),s=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,s),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,r,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),l}parseShapes(e){let t={};if(e!==void 0)for(let n=0,r=e.length;n<r;n++){let s=new lr().fromJSON(e[n]);t[s.uuid]=s}return t}parseSkeletons(e,t){let n={},r={};if(t.traverse((function(s){s.isBone&&(r[s.uuid]=s)})),e!==void 0)for(let s=0,a=e.length;s<a;s++){let o=new Qh().fromJSON(e[s],r);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let r=new Yu;for(let s=0,a=e.length;s<a;s++){let o,l=e[s];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=r.parse(l);break;default:l.type in N1?o=N1[l.type].fromJSON(l,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},r={};if(e!==void 0){let s=new ju;s.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=s.parse(l)),r[l.uuid]=n[l.uuid]}}return r}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let r=e[n],s=Ws.parse(r);t[s.uuid]=s}return t}parseImages(e,t){let n=this,r={},s;function a(o){if(typeof o=="string"){let l=o;return(function(c){return n.manager.itemStart(c),s.load(c,(function(){n.manager.itemEnd(c)}),void 0,(function(){n.manager.itemError(c),n.manager.itemEnd(c)}))})(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l)}return o.data?{data:ka(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){let o=new Kl(t);s=new Xs(o),s.setCrossOrigin(this.crossOrigin);for(let l=0,c=e.length;l<c;l++){let h=e[l],u=h.url;if(Array.isArray(u)){let d=[];for(let p=0,f=u.length;p<f;p++){let g=a(u[p]);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new Ui(g.data,g.width,g.height)))}r[h.uuid]=new rr(d)}else{let d=a(h.url);r[h.uuid]=new rr(d)}}}return r}async parseImagesAsync(e){let t=this,n={},r;async function s(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await r.loadAsync(l)}return a.data?{data:ka(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){r=new Xs(this.manager),r.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u],f=await s(p);f!==null&&(f instanceof HTMLImageElement?h.push(f):h.push(new Ui(f.data,f.width,f.height)))}n[l.uuid]=new rr(h)}else{let h=await s(l.url);n[l.uuid]=new rr(h)}}}return n}parseTextures(e,t){function n(s,a){return typeof s=="number"?s:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",s),a[s])}let r={};if(e!==void 0)for(let s=0,a=e.length;s<a;s++){let o=e[s];o.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new Os,c.length===6&&(h.needsUpdate=!0)):(h=c&&c.data?new Ui:new Wt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,nS)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],B1),h.wrapT=n(o.wrap[1],B1)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,k1)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,k1)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.userData!==void 0&&(h.userData=o.userData),r[o.uuid]=h}return r}parseObject(e,t,n,r,s){let a,o,l;function c(d){return t[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",d),t[d]}function h(d){if(d!==void 0){if(Array.isArray(d)){let p=[];for(let f=0,g=d.length;f<g;f++){let m=d[f];n[m]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",m),p.push(n[m])}return p}return n[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",d),n[d]}}function u(d){return r[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",d),r[d]}switch(e.type){case"Scene":a=new Ka,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new ye(e.background):a.background=u(e.background)),e.environment!==void 0&&(a.environment=u(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new Zh(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new Yh(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new Ot(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"OrthographicCamera":a=new Ja(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"AmbientLight":a=new Hu(e.color,e.intensity);break;case"DirectionalLight":a=new Vu(e.color,e.intensity);break;case"PointLight":a=new ku(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new Gu(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new Bu(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay);break;case"HemisphereLight":a=new Fu(e.color,e.groundColor,e.intensity);break;case"LightProbe":a=new Xu().fromJSON(e);break;case"SkinnedMesh":o=c(e.geometry),l=h(e.material),a=new $h(o,l),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":o=c(e.geometry),l=h(e.material),a=new Mt(o,l);break;case"InstancedMesh":o=c(e.geometry),l=h(e.material);let d=e.count,p=e.instanceMatrix,f=e.instanceColor;a=new eu(o,l,d),a.instanceMatrix=new qr(new Float32Array(p.array),16),f!==void 0&&(a.instanceColor=new qr(new Float32Array(f.array),f.itemSize));break;case"BatchedMesh":o=c(e.geometry),l=h(e.material),a=new tu(e.maxGeometryCount,e.maxVertexCount,e.maxIndexCount,l),a.geometry=o,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._visibility=e.visibility,a._active=e.active,a._bounds=e.bounds.map((g=>{let m=new ln;m.min.fromArray(g.boxMin),m.max.fromArray(g.boxMax);let v=new nn;return v.radius=g.sphereRadius,v.center.fromArray(g.sphereCenter),{boxInitialized:g.boxInitialized,box:m,sphereInitialized:g.sphereInitialized,sphere:v}})),a._maxGeometryCount=e.maxGeometryCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._geometryCount=e.geometryCount,a._matricesTexture=u(e.matricesTexture.uuid);break;case"LOD":a=new Kh;break;case"Line":a=new zi(c(e.geometry),h(e.material));break;case"LineLoop":a=new ru(c(e.geometry),h(e.material));break;case"LineSegments":a=new ii(c(e.geometry),h(e.material));break;case"PointCloud":case"Points":a=new su(c(e.geometry),h(e.material));break;case"Sprite":a=new Jh(h(e.material));break;case"Group":a=new Di;break;case"Bone":a=new Nl;break;default:a=new ot}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.up!==void 0&&a.up.fromArray(e.up),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let d=e.children;for(let p=0;p<d.length;p++)a.add(this.parseObject(d[p],t,n,r,s))}if(e.animations!==void 0){let d=e.animations;for(let p=0;p<d.length;p++){let f=d[p];a.animations.push(s[f])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate);let d=e.levels;for(let p=0;p<d.length;p++){let f=d[p],g=a.getObjectByProperty("uuid",f.object);g!==void 0&&a.addLevel(g,f.distance,f.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse((function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let r=t[n.skeleton];r===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(r,n.bindMatrix)}}))}},nS={UVMapping:Qu,CubeReflectionMapping:hr,CubeRefractionMapping:Gr,EquirectangularReflectionMapping:pl,EquirectangularRefractionMapping:fl,CubeUVReflectionMapping:no},B1={RepeatWrapping:ml,ClampToEdgeWrapping:Oi,MirroredRepeatWrapping:gl},k1={NearestFilter:Gt,NearestMipmapNearestFilter:Dm,NearestMipmapLinearFilter:Ba,LinearFilter:Yt,LinearMipmapNearestFilter:ll,LinearMipmapLinearFilter:ir},Qf=class extends xn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ar.get(e);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then((c=>{t&&t(c),s.manager.itemEnd(e)})).catch((c=>{r&&r(c)})):(setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then((function(c){return c.blob()})).then((function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))})).then((function(c){return ar.add(e,c),t&&t(c),s.manager.itemEnd(e),c})).catch((function(c){r&&r(c),ar.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)}));ar.add(e,l),s.manager.itemStart(e)}},Rh,ec=class{static getContext(){return Rh===void 0&&(Rh=new(window.AudioContext||window.webkitAudioContext)),Rh}static setContext(e){Rh=e}},em=class extends xn{constructor(e){super(e)}load(e,t,n,r){let s=this,a=new _i(this.manager);function o(l){r?r(l):console.error(l),s.manager.itemError(e)}a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,(function(l){try{let c=l.slice(0);ec.getContext().decodeAudioData(c,(function(h){t(h)})).catch(o)}catch(c){o(c)}}),n,r)}},V1=new Le,H1=new Le,_s=new Le,tm=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ot,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ot,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,_s.copy(e.projectionMatrix);let n=t.eyeSep/2,r=n*t.near/t.focus,s=t.near*Math.tan(Is*t.fov*.5)/t.zoom,a,o;H1.elements[12]=-n,V1.elements[12]=n,a=-s*t.aspect+r,o=s*t.aspect+r,_s.elements[0]=2*t.near/(o-a),_s.elements[8]=(o+a)/(o-a),this.cameraL.projectionMatrix.copy(_s),a=-s*t.aspect-r,o=s*t.aspect-r,_s.elements[0]=2*t.near/(o-a),_s.elements[8]=(o+a)/(o-a),this.cameraR.projectionMatrix.copy(_s)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(H1),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(V1)}},Zu=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=G1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=G1();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function G1(){return(typeof performance>"u"?Date:performance).now()}var Ms=new A,W1=new vn,iS=new A,bs=new A,nm=class extends ot{constructor(){super(),this.type="AudioListener",this.context=ec.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Zu}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Ms,W1,iS),bs.set(0,0,-1).applyQuaternion(W1),t.positionX){let r=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Ms.x,r),t.positionY.linearRampToValueAtTime(Ms.y,r),t.positionZ.linearRampToValueAtTime(Ms.z,r),t.forwardX.linearRampToValueAtTime(bs.x,r),t.forwardY.linearRampToValueAtTime(bs.y,r),t.forwardZ.linearRampToValueAtTime(bs.z,r),t.upX.linearRampToValueAtTime(n.x,r),t.upY.linearRampToValueAtTime(n.y,r),t.upZ.linearRampToValueAtTime(n.z,r)}else t.setPosition(Ms.x,Ms.y,Ms.z),t.setOrientation(bs.x,bs.y,bs.z,n.x,n.y,n.z)}},Ju=class extends ot{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0)return void console.warn("THREE.Audio: Audio is already playing.");if(this.hasPlaybackControl===!1)return void console.warn("THREE.Audio: this Audio has no playback control.");this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl!==!1)return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this;console.warn("THREE.Audio: this Audio has no playback control.")}stop(){if(this.hasPlaybackControl!==!1)return this._progress=0,this.source!==null&&(this.source.stop(),this.source.onended=null),this.isPlaying=!1,this;console.warn("THREE.Audio: this Audio has no playback control.")}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl!==!1)return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this;console.warn("THREE.Audio: this Audio has no playback control.")}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl!==!1)return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this;console.warn("THREE.Audio: this Audio has no playback control.")}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}},Ss=new A,X1=new vn,rS=new A,ws=new A,im=class extends Ju{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Ss,X1,rS),ws.set(0,0,1).applyQuaternion(X1);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Ss.x,n),t.positionY.linearRampToValueAtTime(Ss.y,n),t.positionZ.linearRampToValueAtTime(Ss.z,n),t.orientationX.linearRampToValueAtTime(ws.x,n),t.orientationY.linearRampToValueAtTime(ws.y,n),t.orientationZ.linearRampToValueAtTime(ws.z,n)}else t.setPosition(Ss.x,Ss.y,Ss.z),t.setOrientation(ws.x,ws.y,ws.z)}},rm=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Ku=class{constructor(e,t,n){let r,s,a;switch(this.binding=e,this.valueSize=n,t){case"quaternion":r=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:r=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==r;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,a=r;s!==a;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,r){vn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let a=this._workIndex*s;vn.multiplyQuaternionsFlat(e,a,e,t,e,n),vn.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,s){let a=1-r;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*r}}},jm="\\[\\]\\.:\\/",sS=new RegExp("["+jm+"]","g"),Bp="[^"+jm+"]",aS="[^"+jm.replace("\\.","")+"]",oS=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Bp)+/(WCOD+)?/.source.replace("WCOD",aS)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bp)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bp)+"$"),lS=["material","materials","bones","map"],dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sS,"")}static parseTrackName(e){let t=oS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);lS.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=class{constructor(i,e,t){let n=t||dt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray],dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sm=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Fn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,r=arguments.length;n!==r;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,r=this._parsedPaths,s=this._bindings,a=s.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],p=d.uuid,f=t[p];if(f===void 0){f=l++,t[p]=f,e.push(d);for(let g=0,m=a;g!==m;++g)s[g].push(new dt(d,n[g],r[g]))}else if(f<c){o=e[f];let g=--c,m=e[g];t[m.uuid]=f,e[f]=m,t[p]=g,e[g]=d;for(let v=0,x=a;v!==x;++v){let y=s[v],_=y[g],S=y[f];y[f]=_,S===void 0&&(S=new dt(d,n[v],r[v])),y[g]=S}}else e[f]!==o&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,r=n.length,s=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=s){let u=s++,d=e[u];t[d.uuid]=h,e[h]=d,t[c]=u,e[u]=l;for(let p=0,f=r;p!==f;++p){let g=n[p],m=g[u],v=g[h];g[h]=m,g[u]=v}}}this.nCachedObjects_=s}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,r=n.length,s=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o].uuid,h=t[c];if(h!==void 0)if(delete t[c],h<s){let u=--s,d=e[u],p=--a,f=e[p];t[d.uuid]=h,e[h]=d,t[f.uuid]=u,e[u]=f,e.pop();for(let g=0,m=r;g!==m;++g){let v=n[g],x=v[u],y=v[p];v[h]=x,v[u]=y,v.pop()}}else{let u=--a,d=e[u];u>0&&(t[d.uuid]=h),e[h]=d,e.pop();for(let p=0,f=r;p!==f;++p){let g=n[p];g[h]=g[u],g.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){let n=this._bindingsIndicesByPath,r=n[e],s=this._bindings;if(r!==void 0)return s[r];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);r=s.length,n[e]=r,a.push(e),o.push(t),s.push(u);for(let d=h,p=l.length;d!==p;++d){let f=l[d];u[d]=new dt(f,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let r=this._paths,s=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o];t[e[o]]=n,a[n]=l,a.pop(),s[n]=s[o],s.pop(),r[n]=r[o],r.pop()}}},$u=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:Rs,endingEnd:Rs};for(let c=0;c!==a;++c){let h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let r=this._clip.duration,s=e._clip.duration,a=s/r,o=r/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled)return void this._updateWeight(e);let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;if(this.blendMode===Hm)for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);else for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(r,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;n!==null&&(t*=n.evaluate(e)[0],e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,a=n===2202;if(e===0)return s===-1?r:a&&(1&s)==1?t-r:r;if(n===2200){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else{if(!(r<0)){this.time=r;break e}r=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let o=Math.floor(r/t);r-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=r;if(a&&(1&s)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Cs,r.endingEnd=Cs):(r.endingStart=e?this.zeroSlopeAtStart?Cs:Rs:yl,r.endingEnd=t?this.zeroSlopeAtEnd?Cs:Rs:yl)}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},cS=new Float32Array(1),am=class extends yi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let d=r[u],p=d.name,f=h[p];if(f!==void 0)++f.referenceCount,a[u]=f;else{if(f=a[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,l,p));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;f=new Ku(dt.create(n,p,g),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,l,p),a[u]=f}o[u].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++==0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount==0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null,delete o.actionByRoot[(e._localRoot||this._root).uuid],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount==0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Zl(new Float32Array(2),new Float32Array(2),1,cS),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,a=typeof e=="string"?Ws.findByName(r,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(n=a!==null?a.blendMode:pv),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new $u(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?Ws.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[r]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let s in n){let a=n[s].actionByRoot[t];a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let s in r){let a=r[s];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},om=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}},hS=0,lm=class extends yi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:hS++}),this.name="",this.usage=Sl,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,r=t.length;n<r;n++){let s=Array.isArray(t[n])?t[n]:[t[n]];for(let a=0;a<s.length;a++)this.uniforms.push(s[a].clone())}return this}clone(){return new this.constructor().copy(this)}},cm=class extends $a{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},hm=class{constructor(e,t,n,r,s){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=r,this.count=s,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},j1=new Le,um=class{constructor(e,t,n=0,r=1/0){this.ray=new Xr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return j1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(j1),this}intersectObject(e,t=!0,n=[]){return dm(e,this,n,t),n.sort(q1),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)dm(e[r],this,n,t);return n.sort(q1),n}};function q1(i,e){return i.distance-e.distance}function dm(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let r=i.children;for(let s=0,a=r.length;s<a;s++)dm(r[s],e,t,!0)}}var pm=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(It(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},fm=class{constructor(e=1,t=0,n=0){return this.radius=e,this.theta=t,this.y=n,this}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Y1=new te,mm=class{constructor(e=new te(1/0,1/0),t=new te(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Y1.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Y1).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Z1=new A,Ch=new A,gm=class{constructor(e=new A,t=new A){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Z1.subVectors(e,this.start),Ch.subVectors(this.end,this.start);let n=Ch.dot(Ch),r=Ch.dot(Z1)/n;return t&&(r=It(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},J1=new A,vm=class extends ot{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new He,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;r.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Me(r,3));let s=new cn({fog:!1,toneMapped:!1});this.cone=new ii(n,s),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),J1.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(J1),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},kr=new A,Ph=new Le,kp=new Le,xm=class extends ii{constructor(e){let t=Dv(e),n=new He,r=[],s=[],a=new ye(0,0,1),o=new ye(0,1,0);for(let l=0;l<t.length;l++){let c=t[l];c.parent&&c.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),s.push(a.r,a.g,a.b),s.push(o.r,o.g,o.b))}n.setAttribute("position",new Me(r,3)),n.setAttribute("color",new Me(s,3)),super(n,new cn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0})),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){let t=this.bones,n=this.geometry,r=n.getAttribute("position");kp.copy(this.root.matrixWorld).invert();for(let s=0,a=0;s<t.length;s++){let o=t[s];o.parent&&o.parent.isBone&&(Ph.multiplyMatrices(kp,o.matrixWorld),kr.setFromMatrixPosition(Ph),r.setXYZ(a,kr.x,kr.y,kr.z),Ph.multiplyMatrices(kp,o.parent.matrixWorld),kr.setFromMatrixPosition(Ph),r.setXYZ(a+1,kr.x,kr.y,kr.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}};function Dv(i){let e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push.apply(e,Dv(i.children[t]));return e}var ym=class extends Mt{constructor(e,t,n){super(new ql(t,4,2),new ni({wireframe:!0,fog:!1,toneMapped:!1})),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},uS=new A,K1=new ye,$1=new ye,_m=class extends ot{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let r=new jl(t);r.rotateY(.5*Math.PI),this.material=new ni({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let s=r.getAttribute("position"),a=new Float32Array(3*s.count);r.setAttribute("color",new et(a,3)),this.add(new Mt(r,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");K1.copy(this.light.color),$1.copy(this.light.groundColor);for(let n=0,r=t.count;n<r;n++){let s=n<r/2?K1:$1;t.setXYZ(n,s.r,s.g,s.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(uS.setFromMatrixPosition(this.light.matrixWorld).negate())}},Mm=class extends ii{constructor(e=10,t=10,n=4473924,r=8947848){n=new ye(n),r=new ye(r);let s=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,d=0,p=-o;u<=t;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let f=u===s?n:r;f.toArray(c,d),d+=3,f.toArray(c,d),d+=3,f.toArray(c,d),d+=3,f.toArray(c,d),d+=3}let h=new He;h.setAttribute("position",new Me(l,3)),h.setAttribute("color",new Me(c,3)),super(h,new cn({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},bm=class extends ii{constructor(e=10,t=16,n=8,r=64,s=4473924,a=8947848){s=new ye(s),a=new ye(a);let o=[],l=[];if(t>1)for(let h=0;h<t;h++){let u=h/t*(2*Math.PI),d=Math.sin(u)*e,p=Math.cos(u)*e;o.push(0,0,0),o.push(d,0,p);let f=1&h?s:a;l.push(f.r,f.g,f.b),l.push(f.r,f.g,f.b)}for(let h=0;h<n;h++){let u=1&h?s:a,d=e-e/n*h;for(let p=0;p<r;p++){let f=p/r*(2*Math.PI),g=Math.sin(f)*d,m=Math.cos(f)*d;o.push(g,0,m),l.push(u.r,u.g,u.b),f=(p+1)/r*(2*Math.PI),g=Math.sin(f)*d,m=Math.cos(f)*d,o.push(g,0,m),l.push(u.r,u.g,u.b)}}let c=new He;c.setAttribute("position",new Me(o,3)),c.setAttribute("color",new Me(l,3)),super(c,new cn({vertexColors:!0,toneMapped:!1})),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Q1=new A,Lh=new A,ev=new A,Sm=class extends ot{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let r=new He;r.setAttribute("position",new Me([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let s=new cn({fog:!1,toneMapped:!1});this.lightPlane=new zi(r,s),this.add(this.lightPlane),r=new He,r.setAttribute("position",new Me([0,0,0,0,0,1],3)),this.targetLine=new zi(r,s),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Q1.setFromMatrixPosition(this.light.matrixWorld),Lh.setFromMatrixPosition(this.light.target.matrixWorld),ev.subVectors(Lh,Q1),this.lightPlane.lookAt(Lh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Lh),this.targetLine.scale.z=ev.length()}},Ih=new A,Lt=new Za,wm=class extends ii{constructor(e){let t=new He,n=new cn({color:16777215,vertexColors:!0,toneMapped:!1}),r=[],s=[],a={};function o(f,g){l(f),l(g)}function l(f){r.push(0,0,0),s.push(0,0,0),a[f]===void 0&&(a[f]=[]),a[f].push(r.length/3-1)}o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4"),t.setAttribute("position",new Me(r,3)),t.setAttribute("color",new Me(s,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new ye(16755200),h=new ye(16711680),u=new ye(43775),d=new ye(16777215),p=new ye(3355443);this.setColors(c,h,u,d,p)}setColors(e,t,n,r,s){let a=this.geometry.getAttribute("color");a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,r.r,r.g,r.b),a.setXYZ(39,r.r,r.g,r.b),a.setXYZ(40,s.r,s.g,s.b),a.setXYZ(41,s.r,s.g,s.b),a.setXYZ(42,s.r,s.g,s.b),a.setXYZ(43,s.r,s.g,s.b),a.setXYZ(44,s.r,s.g,s.b),a.setXYZ(45,s.r,s.g,s.b),a.setXYZ(46,s.r,s.g,s.b),a.setXYZ(47,s.r,s.g,s.b),a.setXYZ(48,s.r,s.g,s.b),a.setXYZ(49,s.r,s.g,s.b),a.needsUpdate=!0}update(){let e=this.geometry,t=this.pointMap;Lt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),Nt("c",t,e,Lt,0,0,-1),Nt("t",t,e,Lt,0,0,1),Nt("n1",t,e,Lt,-1,-1,-1),Nt("n2",t,e,Lt,1,-1,-1),Nt("n3",t,e,Lt,-1,1,-1),Nt("n4",t,e,Lt,1,1,-1),Nt("f1",t,e,Lt,-1,-1,1),Nt("f2",t,e,Lt,1,-1,1),Nt("f3",t,e,Lt,-1,1,1),Nt("f4",t,e,Lt,1,1,1),Nt("u1",t,e,Lt,.7,1.1,-1),Nt("u2",t,e,Lt,-.7,1.1,-1),Nt("u3",t,e,Lt,0,2,-1),Nt("cf1",t,e,Lt,-1,0,1),Nt("cf2",t,e,Lt,1,0,1),Nt("cf3",t,e,Lt,0,-1,1),Nt("cf4",t,e,Lt,0,1,1),Nt("cn1",t,e,Lt,-1,0,-1),Nt("cn2",t,e,Lt,1,0,-1),Nt("cn3",t,e,Lt,0,-1,-1),Nt("cn4",t,e,Lt,0,1,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Nt(i,e,t,n,r,s,a){Ih.set(r,s,a).unproject(n);let o=e[i];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Ih.x,Ih.y,Ih.z)}}var Dh=new ln,Tm=class extends ii{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new He;s.setIndex(new et(n,1)),s.setAttribute("position",new et(r,3)),super(s,new cn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Dh.setFromObject(this.object),Dh.isEmpty())return;let t=Dh.min,n=Dh.max,r=this.geometry.attributes.position,s=r.array;s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=t.x,s[4]=n.y,s[5]=n.z,s[6]=t.x,s[7]=t.y,s[8]=n.z,s[9]=n.x,s[10]=t.y,s[11]=n.z,s[12]=n.x,s[13]=n.y,s[14]=t.z,s[15]=t.x,s[16]=n.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=n.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Em=class extends ii{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new He;r.setIndex(new et(n,1)),r.setAttribute("position",new Me([1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],3)),super(r,new cn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},Am=class extends zi{constructor(e,t=1,n=16776960){let r=n,s=new He;s.setAttribute("position",new Me([1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],3)),s.computeBoundingSphere(),super(s,new cn({color:r,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=new He;a.setAttribute("position",new Me([1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],3)),a.computeBoundingSphere(),this.add(new Mt(a,new ni({color:r,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},tv=new A,Uh,Vp,Rm=class extends ot{constructor(e=new A(0,0,1),t=new A(0,0,0),n=1,r=16776960,s=.2*n,a=.2*s){super(),this.type="ArrowHelper",Uh===void 0&&(Uh=new He,Uh.setAttribute("position",new Me([0,0,0,0,1,0],3)),Vp=new to(0,.5,1,5,1),Vp.translate(0,-.5,0)),this.position.copy(t),this.line=new zi(Uh,new cn({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Mt(Vp,new ni({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,s,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{tv.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(tv,t)}}setLength(e,t=.2*e,n=.2*t){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Cm=class extends ii{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=new He;n.setAttribute("position",new Me(t,3)),n.setAttribute("color",new Me([1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],3)),super(n,new cn({vertexColors:!0,toneMapped:!1})),this.type="AxesHelper"}setColors(e,t,n){let r=new ye,s=this.geometry.attributes.color.array;return r.set(e),r.toArray(s,0),r.toArray(s,3),r.set(t),r.toArray(s,6),r.toArray(s,9),r.set(n),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Pm=class{constructor(){this.type="ShapePath",this.color=new ye,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Bs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,s,a){return this.currentPath.bezierCurveTo(e,t,n,r,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(m,v){let x=v.length,y=!1;for(let _=x-1,S=0;S<x;_=S++){let b=v[_],T=v[S],C=T.x-b.x,N=T.y-b.y;if(Math.abs(N)>Number.EPSILON){if(N<0&&(b=v[S],C=-C,T=v[_],N=-N),m.y<b.y||m.y>T.y)continue;if(m.y===b.y){if(m.x===b.x)return!0}else{let z=N*(m.x-b.x)-C*(m.y-b.y);if(z===0)return!0;if(z<0)continue;y=!y}}else{if(m.y!==b.y)continue;if(T.x<=m.x&&m.x<=b.x||b.x<=m.x&&m.x<=T.x)return!0}}return y}let n=Ni.isClockWise,r=this.subPaths;if(r.length===0)return[];let s,a,o,l=[];if(r.length===1)return a=r[0],o=new lr,o.curves=a.curves,l.push(o),l;let c=!n(r[0].getPoints());c=e?!c:c;let h=[],u=[],d,p,f=[],g=0;u[g]=void 0,f[g]=[];for(let m=0,v=r.length;m<v;m++)a=r[m],d=a.getPoints(),s=n(d),s=e?!s:s,s?(!c&&u[g]&&g++,u[g]={s:new lr,p:d},u[g].s.curves=a.curves,c&&g++,f[g]=[]):f[g].push({h:a,p:d[0]});if(!u[0])return(function(m){let v=[];for(let x=0,y=m.length;x<y;x++){let _=m[x],S=new lr;S.curves=_.curves,v.push(S)}return v})(r);if(u.length>1){let m=!1,v=0;for(let x=0,y=u.length;x<y;x++)h[x]=[];for(let x=0,y=u.length;x<y;x++){let _=f[x];for(let S=0;S<_.length;S++){let b=_[S],T=!0;for(let C=0;C<u.length;C++)t(b.p,u[C].p)&&(x!==C&&v++,T?(T=!1,h[C].push(b)):m=!0);T&&h[x].push(b)}}v>0&&m===!1&&(f=h)}for(let m=0,v=u.length;m<v;m++){o=u[m].s,l.push(o),p=f[m];for(let x=0,y=p.length;x<y;x++)o.holes.push(p[x].h)}return l}},Lm=class extends kn{constructor(e=1,t=1,n=1,r={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(e,t,{...r,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"164"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="164");var sc=512,ac=384,qm=[],oc=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];async function dS(i){let e=new Image;if(e.fetchPriority="low",e.src="./light/"+i+".webp",await e.decode(),e.width!==sc||e.height!==ac)return;let t=document.createElement("canvas");t.width=sc,t.height=ac;let n=t.getContext("2d");n.drawImage(e,0,0);let r=n.getImageData(0,0,sc,ac),s=r.data;for(let a=0,o=0;a<ac;a++)for(let l=0;l<sc;l++,o+=4){let c=(1.05-.96*((l/sc-.5)**2+(a/ac-.5)**2))*31/255,h=oc[(l&3)+4*(a&3)]/16;for(let u=o;u<o+3;u++)s[u]=Math.floor(s[u]*c+h)*255/31}n.putImageData(r,0,0),qm[i]={canvas:t,pixels:s}}var Kw=Promise.allSettled(Array.from({length:6},(i,e)=>dS(e)));function Ym(i){return i.userData.dynamic==="hunt"||i.userData.foreground}function pS(i,e){let t=[],n=[],r=[],s=new A;function a(h){if(Ym(h)){t.push(h);return}if(h.visible){if(h.isMesh&&!h.userData.tex.shadow){let{attributes:{position:u},index:d}=h.geometry,p=n.length/3;for(let g=0;g<u.count;g++)s.fromBufferAttribute(u,g).applyMatrix4(h.matrixWorld),n.push(s.x,s.y,s.z);let f=d?d.count:u.count;for(let g=0;g<f;g++)r.push(p+(d?d.getX(g):g))}for(let u of h.children)a(u)}}a(e);let o=new He;o.setAttribute("position",new Me(n,3)),o.setIndex(r);let l=new Mt(o,new ni({colorWrite:!1,side:tc}));l.layers.set(1),l.renderOrder=-1,l.frustumCulled=!1;let c=new Fs(i.canvas);return c.colorSpace=In,c.magFilter=c.minFilter=Gt,c.generateMipmaps=!1,i.view={mask:l,texture:c,roots:t},i.view}function Uv(i,e,t,n,r){let{mask:s,texture:a,roots:o}=i.view??pS(i,t),l=n.layers.mask,c=t.background;for(let h of o)h.traverseVisible(u=>{u.isMesh&&(u.layers.enable(1),r(u))});t.add(s),n.layers.set(1),t.background=a;try{e.render(t,n)}finally{t.background=c,n.layers.mask=l,t.remove(s)}}var Tt=new Ka,ge=new Ot(50,1,.035,48),oe=(...i)=>new A(...i),ne=(i,e=0,t=1)=>Math.max(e,Math.min(i,t)),Nv=47643,st=()=>(Nv=Math.imul(Nv,1664525)+1013904223>>>0)/4294967296;function lt(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let r=n.getContext("2d",{willReadFrequently:!0});t(r,i,e);let s=new Fs(n);return s.magFilter=s.minFilter=Gt,s.generateMipmaps=!1,s.px=r.getImageData(0,0,i,e).data,s}var fS=lt(1,1,i=>{i.fillStyle="white",i.fillRect(0,0,1,1)}),cc=document.querySelector("#game"),Jm=document.querySelector("#fx"),Mi=Jm.getContext("2d"),qs=null,hc,hn,yn,so,Km,js,rd;try{cc.getContext("webgl2",{antialias:!1,alpha:!1})&&(qs=new Dl({canvas:cc,antialias:!1}))}catch{}qs||(hc=cc.getContext("2d",{alpha:!1}));var tt={power:1,hunt:!1,area:0,sweep:0},zv={value:new te},sd={value:1},mS=`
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
}`,gS=`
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
}`,Zm=new Map;function Et(i,e,t,n=0,r=0,s=0,a=fS,o="wood"){Zm.has(a)||Zm.set(a,new wn({vertexShader:mS,fragmentShader:gS,uniforms:{resolution:zv,flicker:sd,paper:{value:a}},side:tc}));let l=new Mt(e,Zm.get(a));l.position.set(n,r,s),i.add(l);let c=e.attributes.position.count;return e.setAttribute("lamp",new et(new Float32Array(c*3),3)),e.setAttribute("base",new et(new Float32Array(c*3),3)),l.userData={tex:a,kind:o,tint:[(t>>16)/255,(t>>8&255)/255,(t&255)/255],last:new Le().makeScale(0,0,0),arr:new Float32Array(c*8)},l}var Ue=(i,e=0,t=0,n=0)=>{let r=new Di;return i.add(r),r.position.set(e,t,n),r},lc=oe(),gt=oe(),Ov=new ze,Qm=[oe(.53,.986,.04),oe(-2.16,1.66,-.51),oe(2.1,1.252,.39),oe(-1.01,1.46,-1.38),oe(1.17,1.33,-1.78)],Fv=[oe(.52,1.64,-2.07),oe(1.38,1.68,-1.88),oe(-1.39,1.65,-1.95),oe(2.06,2.01,-1.04),oe(-1.47,2.04,1.47)];function id(i){let{kind:e,tint:t,last:n}=i.userData,r=i.matrixWorld,s=e==="barrel"?tt.sweep:0;if(n.equals(r)&&i.userData.area===tt.area&&i.userData.sweep===s&&i.userData.hunt===tt.hunt)return;i.userData.hunt=tt.hunt,i.userData.sweep=s,i.userData.area=tt.area,n.copy(r),Ov.getNormalMatrix(r);let a=tt.area,o=Qm[a],l=Fv[a],{base:c,lamp:h,position:u,normal:d}=i.geometry.attributes;for(let p=0;p<u.count;p++){lc.fromBufferAttribute(u,p).applyMatrix4(r),gt.fromBufferAttribute(d,p).applyMatrix3(Ov).normalize();let{x:f,y:g,z:m}=lc,v=o.x-f,x=o.y-g,y=o.z-m,_=Math.sqrt(v*v+x*x+y*y),S=(v*gt.x+x*gt.y+y*gt.z)/_,b=(.25+.86*Math.max(0,S))/(.43+_*_*1.24),T=lc.distanceTo(l),C=(.15+Math.max(0,gt.x*(l.x-f)/T+gt.y*(l.y-g)/T+gt.z*(l.z-m)/T))/(.7+T*T*.36),N=.31+.1*gt.y+.04*Math.sin(f*6+m*3+g);a&&(b*=1.44),!a&&g<.73&&(b*=Math.min(1,Math.abs(f)*.65+Math.abs(m)*.7)*.55,N*=.8),e==="skin"&&(b=b*.88+.08,N+=.05,C+=.07),e==="cloth"&&(C*=1.6,N+=.05),e==="board"&&(N=.72,b=.22+b*.22,C=.19),e==="stone"&&(N=.63+.17*gt.y,b=.32+.11*gt.x,C=.18),e==="out"&&(b=0,C=0,N=.98),e==="lit"&&(b=.15,C=0,N=.97),(e==="alloy"||e==="barrel")&&(N=.39+Math.pow(Math.abs(gt.x*.66-gt.z*.75),14)*.73+.13*gt.y,b=.11,C=.17),e==="table"&&(N=.27,b*=1.03);let z=e==="cloth"||e==="skin",L=0;if(tt.hunt&&z){let O=((l.x-f)*gt.x+(l.z-m)*gt.z)/Math.max(.1,T),H=1-Math.abs(.8*gt.y+.6*gt.z);L=ne((g-.15)*1.25)*(.045+.18*ne(O)+.07*ne(gt.y))*(.33+.76*H),N+=.075,b*=1.25}let D=z?Math.pow(Math.max(0,-gt.z*.85-.44*gt.x+.15),2)*(tt.hunt?.14:.24)+L:0,G=a===0&&e!=="out"&&e!=="lit"?(.22+Math.max(0,.79*gt.x-.35*gt.y-.52*gt.z))/(.65+1.7*((f-1.7)**2+(g-.52)**2+(m+.86)**2)):0,J=a===2?.33/(1+((f-.45)**2+(g-1.37)**2+(m-2.55)**2)*.47):0;if(C+=J,c.setXYZ(p,t[0]*(N*.76+C*.35+G)+D*.52,t[1]*(N*.9+C*.62+G*.41)+D*.84,t[2]*(N+C*.76+G*.16)+D),h.setXYZ(p,b*t[0]*1.28,b*t[1]*(a===4?.23:.79),b*t[2]*(a===4?.08:.45)),s){let O=(u.getY(p)-.16-.57*s)/.103,H=Math.exp(-O*O)*s*(1-s)*4,j=.44*Math.sin(Math.PI*s)+.75*H;c.setXYZ(p,c.getX(p)+j*.76,c.getY(p)+j*.9,c.getZ(p)+j)}if(e==="stone"){let O=gt.x+.31*u.getX(p)/.033,H=gt.z+.31*u.getZ(p)/.033,j=Math.pow(ne((O*.46+gt.y*.88-H*.17)/Math.hypot(O,gt.y,H)),19),q=Math.max(0,-H*.87-O*.41)*.19;c.setXYZ(p,c.getX(p)+q*.46,c.getY(p)+q*.77,c.getZ(p)+q),h.setXYZ(p,h.getX(p)+j*.64,h.getY(p)+j*.51,h.getZ(p)+j*.27)}e==="wick"&&(c.setXYZ(p,.12,.13,.14),h.setXYZ(p,1.09*t[0],1.03*t[1],.99*t[2])),(e==="lit"||e==="out")&&c.setXYZ(p,t[0]*N,t[1]*N,t[2]*N)}c.needsUpdate=h.needsUpdate=!0}var vS=new Le,$m=new Le,Bv=new ur,bi=null;function kv(){let i=1.3333333333333333;if(hn=512,yn=384,bi=null,ge.aspect=i,ge.updateProjectionMatrix(),zv.value.set(hn,yn),qs)qs.setSize(hn,yn,!1);else{cc.width=hn,cc.height=yn,so=new Float32Array(hn*yn),Km=hc.createImageData(hn,yn),js=Km.data,rd=new Float32Array(hn*yn*2);for(let e=0;e<so.length;e++){let t=e%hn,n=e/hn|0;rd[e*2]=(1.05-.96*((t/hn-.5)**2+(n/yn-.5)**2))*31/255,rd[e*2+1]=oc[(t&3)+(n&3)*4]/16,js[e*4+3]=255}}Jm.width=hn,Jm.height=yn}kv();addEventListener("resize",kv);function Vv(i,e,t,n,r,s){let{width:a,height:o,rgba:l,depth:c,post:h}=s,u=i[e],d=i[e+1],p=i[t]-u,f=i[t+1]-d,g=i[n]-u,m=i[n+1]-d,v=p*m-f*g;if(Math.abs(v)<.001)return;let x=Math.max(0,Math.ceil(u+Math.min(0,p,g)-.5)),y=Math.min(a-1,Math.floor(u+Math.max(0,p,g)-.5)),_=Math.max(0,Math.ceil(d+Math.min(0,f,m)-.5)),S=Math.min(o-1,Math.floor(d+Math.max(0,f,m)-.5));if(y<x||S<_)return;let b=i[e+2],T=i[t+2]-b,C=i[n+2]-b,N=r.px,z=r.image.width,L=r.image.height,D=m/v,G=-f/v;for(let J=_;J<=S;J++){let O=((x+.5-u)*m-(J+.5-d)*g)/v,H=((J+.5-d)*p-(x+.5-u)*f)/v;for(let j=x,q=J*a+j;j<=y;j++,q++,O+=D,H+=G){if(O<-1e-5||H<-1e-5||O+H>1.00001)continue;let he=b+O*T+H*C;if(he<=c[q])continue;let xe=1-O-H,$=Math.min(z-1,Math.max(0,(i[e+3]*xe+i[t+3]*O+i[n+3]*H)*z|0)),se=Math.min(L-1,Math.max(0,(i[e+4]*xe+i[t+4]*O+i[n+4]*H)*L|0)),le=(se*z+$)*4;if(r.shadow){let B=N[le+3]*.57/255;if(B>0)for(let Y=0;Y<3;Y++)l[q*4+Y]+=B*((Y===2?8:5)-l[q*4+Y]);continue}if(N[le+3]<128)continue;c[q]=he;let w=h[q*2],E=h[q*2+1];for(let B=0;B<3;B++)l[q*4+B]=(N[le+B]*(i[e+5+B]*xe+i[t+5+B]*O+i[n+5+B]*H)*w+E|0)*8.226}}}function xS(i,e,t,n,r,s){let{width:a,height:o}=s,l=[];for(let[c,h]of[[e,t],[t,n],[n,e]]){let u=1/i[c+2],d=1/i[h+2];if(u>=.035)for(let p=0;p<8;p++)l.push(i[c+p]);if(u>=.035!=d>=.035){let p=(.035-u)/(d-u);for(let f=0;f<8;f++){let g=i[c+f],m=i[h+f],v=f===0?a/2:o/2;l.push(f<2?v+((g-v)*u*(1-p)+(m-v)*d*p)/.035:f===2?1/.035:g+(m-g)*p)}}}for(let c=16;c<l.length;c+=8)Vv(l,0,c-8,c,r,s)}function Ys(i,e={width:hn,height:yn,rgba:js,depth:so,post:rd,pv:$m,frustum:Bv}){let{width:t,height:n,pv:r,frustum:s}=e;if(!s.intersectsObject(i))return;let{tex:a,arr:o}=i.userData,l=i.geometry,{position:c,base:h,lamp:u,uv:d}=l.attributes,p=vS.multiplyMatrices(r,i.matrixWorld).elements,f=c.array;for(let v=0,x=0,y=0;v<c.count;v++,y+=3,x+=8){let _=f[y],S=f[y+1],b=f[y+2],T=1/(p[3]*_+p[7]*S+p[11]*b+p[15]||1e-5);o[x]=Math.round(t*(1+(p[0]*_+p[4]*S+p[8]*b+p[12])*T))*.5,o[x+1]=Math.round(n*(1-(p[1]*_+p[5]*S+p[9]*b+p[13])*T))*.5,o[x+2]=T,o[x+3]=d.array[v*2],o[x+4]=1-d.array[v*2+1];for(let C=0;C<3;C++)o[x+5+C]=h.array[y+C]+u.array[y+C]*(e.flash??sd.value)}let g=l.index?.array,m=g?g.length:c.count;for(let v=0;v<m;v+=3){let x=(g?g[v]:v)*8,y=(g?g[v+1]:v+1)*8,_=(g?g[v+2]:v+2)*8;o[x+2]>0&&o[y+2]>0&&o[_+2]>0&&o[x+2]<28.57&&o[y+2]<28.57&&o[_+2]<28.57?Vv(o,x,y,_,a,e):(o[x+2]>0||o[y+2]>0||o[_+2]>0)&&xS(o,x,y,_,a,e)}}var yS=Array.from({length:90},()=>[st()*3-1.5,st()*2.7,st()*3-1.7]);function uc(){bi=null}function Zs(i,e=!1){ge.updateMatrixWorld(),Tt.updateMatrixWorld(),$m.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),Bv.setFromProjectionMatrix($m),sd.value=tt.power*(1+.043*Math.sin(i*11)+.028*Math.sin(i*17.2)+.023*Math.sin(3.5*i));let t=e==="hunt"?qm[tt.area===0&&tt.power<.15?5:tt.area]:null;if(hc){if((!e||bi?.view!==e||bi?.plate!==t)&&(bi=null),bi)so.set(bi.depth),js.set(bi.pixels);else{let a=function(o){if(e&&(o.userData.dynamic===e||e==="hunt"&&Ym(o))){s.push(o);return}if(o.visible){o.isMesh&&(id(o),Ys(o));for(let l of o.children)a(l)}};so.fill(0),new Uint32Array(js.buffer).fill(tt.hunt?4278650373:4291082660);let s=[];a(Tt),t&&js.set(t.pixels),s.length&&(bi={depth:so.slice(),pixels:t?.pixels??js.slice(),plate:t,view:e,moving:s})}if(bi)for(let s of bi.moving)s.traverseVisible(a=>{a.isMesh&&(id(a),Ys(a))});hc.putImageData(Km,0,0)}else t?Uv(t,qs,Tt,ge,id):(Tt.traverseVisible(s=>{s.isMesh&&id(s)}),qs.setClearColor(tt.hunt?329223:10795460),qs.render(Tt,ge));Mi.clearRect(0,0,hn,yn);let n=Qm[tt.area],r=n.clone().project(ge);if(r.z<1&&r.z>0&&tt.power>.15&&(tt.area===0||tt.hunt)){let s=hn*(r.x+1)*.5,a=yn*(1-r.y)*.5,o=yn*.36*sd.value/(Math.tan(ge.fov*Math.PI/360)*n.distanceTo(ge.position));tt.area&&(o*=.73);let l=Mi.createRadialGradient(s,a,0,s,a,o);tt.area===4?(l.addColorStop(0,"#ff6337ec"),l.addColorStop(.27,"#ff2c1368"),l.addColorStop(1,"#ff230000")):(l.addColorStop(0,"#ffdf88dd"),l.addColorStop(.16,"#ffad4466"),l.addColorStop(.47,"#fc7b181c"),l.addColorStop(1,"#ff831000")),Mi.fillStyle=l,Mi.fillRect(0,0,hn,yn)}if(t&&tt.area===0){let s=lc.set(1.76,.4,-.78).project(ge),a=(s.x+1)*hn/2,o=(1-s.y)*yn/2,l=Mi.createRadialGradient(a,o,1,a,o,66);l.addColorStop(0,"#ff87347d"),l.addColorStop(.39,"#e5401224"),l.addColorStop(1,"#d8310a00"),Mi.globalAlpha=.71+.17*Math.sin(8*i)+.09*Math.cos(i*13),Mi.fillStyle=l,Mi.fillRect(a-66,o-66,132,132),Mi.globalAlpha=1}for(let[s,a,o]of yS){let l=lc.set(s+.08*Math.sin(i*.54+a*9),(a+i*.029)%2.7,o).project(ge);l.z<1&&l.z>0&&(Mi.fillStyle="rgba(255,222,163,"+(.19+.15*Math.sin(i*1.2+s*6))+")",Mi.fillRect(Math.floor((l.x+1)*hn/2),Math.floor((1-l.y)*yn/2),1,1))}}function Hv(i){let t=lt(192,192,()=>{}),n=t.image.getContext("2d"),r=Et(i,new jr(5.2,5.05,20,20),16777215,0,.017,.375,t,"out");r.rotation.x=-Math.PI/2,ad(r);let s=oe();function a(h,u,d,p=0,f=0){return s.set(0,p,f).applyMatrix4(h.matrixWorld),[s.x+s.y*u,s.z+s.y*d]}function o(h,...u){n.lineWidth=h,n.beginPath();for(let[d,p]of u)n.lineTo(d,p);n.stroke()}function l({root:h,limbs:u,upper:d,skullMesh:p}){if(!h.visible)return;h.updateWorldMatrix(!0,!0);let f=tt.power<.15?Fv[tt.area]:Qm[tt.area],g=h.position.x-f.x,m=h.position.z-f.z,v=.59/Math.max(.74,Math.hypot(g,m)),x=v*g,y=v*m,_=(S,b,T)=>a(S,x,y,b,T);o(.31,_(d),_(d,.4)),o(.19,_(d,.41),_(p,.14));for(let{hip:S,knee:b,ankle:T,arm:C,fore:N,grip:z}of u){let L=a(T,0,0,-.056,.051),D=n.createRadialGradient(...L,.04,...L,.2);D.addColorStop(0,"#000"),D.addColorStop(1,"#0000"),n.fillStyle=D,n.fillRect(L[0]-.2,L[1]-.2,.4,.4),o(.14,_(S),_(b),_(T),_(T,-.058,.135)),o(.126,_(C),_(N),_(N,-.28)),z&&z.children.length&&o(.076,_(z),_(z,.77))}}function c(h,u,d){r.visible=!!h,h&&(n.setTransform(192/5.2,0,0,192/5.05,192/2,192*2.15/5.05),n.clearRect(-3,-3,6,6),n.lineCap=n.lineJoin="round",l(h),l(u),d&&(d.updateWorldMatrix(!0,!1),o(.06,a(d,.16,.25),a(d,.16,.25,.89))),hc&&(t.px=n.getImageData(0,0,192,192).data),t.needsUpdate=!0)}return c}function ad(i){i.userData.tex.shadow=!0,i.material.transparent=!0,i.material.depthWrite=!1,i.material.fragmentShader=`
 varying vec3 tex;
 uniform sampler2D paper;
 void main(){
  float a=texture2D(paper,tex.xy/tex.z).a;
  gl_FragColor=vec4(.018,.019,.033,.57*a);
 }`}var Ks=new Image;Ks.src="./actor.webp";await Ks.decode();var un=Math.PI;function wi(i,e,t,n){let r=i.getImageData(0,0,e,t),s=r.data;for(let a=0;a<s.length;a+=4){let o=(st()-.5)*n;for(let l=0;l<3;l++)s[a+l]+=o}i.putImageData(r,0,0)}function Wv(i=!1){return lt(i?40:256,i?256:40,(e,t,n)=>{e.save(),i&&(e.translate(t,0),e.rotate(un/2)),e.fillStyle="#c4a27c",e.fillRect(0,0,256,40);for(let r=0;r<220;r++){let s=st()*40,a=st()*296-50,o=4+st()*130;e.fillStyle=st()<.55?"#381f1340":"#fff2c525",e.fillRect(a,s,o,st()*1.7)}for(let r=0;r<4;r++){e.save(),e.translate(256*st(),40*st()),e.scale(4,1);for(let s=1;s<7;s++)e.strokeStyle=s<3?"#37241aac":"#55341a66",e.lineWidth=.5,e.beginPath(),e.arc(0,0,s,0,2*un),e.stroke();e.restore()}e.fillStyle="#21170d85",e.fillRect(0,0,256,2),e.fillRect(0,39,256,1),e.restore(),wi(e,t,n,44)})}var ld=Array.from({length:5},()=>Wv()),$s=Array.from({length:4},()=>Wv(!0)),pr=i=>i[Math.floor(st()*i.length)],ue=lt(48,48,(i,e,t)=>{i.fillStyle="#cdd1cc",i.fillRect(0,0,e,t),wi(i,e,t,57)});function Fe(i,e,t,n,r,s,a,o=16777215,l=void 0,c="wood",h=1){return Et(i,new Se.BoxGeometry(r,s,a,Math.max(h,Math.ceil(r*1.9)),Math.max(1,Math.ceil(s*1.9)),Math.max(h,Math.ceil(a*1.9))),o,e,t,n,l,c)}var Ie=(i,e,t,n,r,s,a,o=11968399)=>Fe(i,e,t,n,r,s,a,o,pr(s>Math.max(r,a)?$s:ld));function St(i,e,t,n,r,s,a,o=16777215,l="wood",c=1,h=1){return Et(i,new Se.PlaneGeometry(r,s,c,h),o,e,t,n,a,l)}function _e(i,e,t,n,r,s,a,o=r,l=10,c=ue,h="wood"){return Et(i,new Se.CylinderGeometry(o,r,s,l),a,e,t,n,c,h)}function Ge(i,e,t,n,r,s,a=ue,o="wood",l=8){let c=oe(...t).sub(oe(...e)),h=oe(...e).add(oe(...t)).multiplyScalar(.5),u=_e(i,h.x,h.y,h.z,n,c.length(),s,r,l,a,o);return u.quaternion.setFromUnitVectors(oe(0,1,0),c.normalize()),u}function bt(i,e,t,n,r,s,a,o,l=ue,c="wood"){let h=Et(i,new Se.SphereGeometry(1,9,6),o,e,t,n,l,c);return h.scale.set(r,s,a),h}var vt=5328194,fc=lt(512,256,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#7c999f"),n.addColorStop(.58,"#dee1cc"),n.addColorStop(1,"#739298"),i.fillStyle=n,i.fillRect(0,0,e,t);for(let r=0;r<3;r++){i.fillStyle=["#899fa3","#647e80","#354e54"][r],i.beginPath(),i.moveTo(0,t);for(let a=0;a<e;a+=2)i.lineTo(a,68+r*47+21*Math.sin(a*.021+r*5)+9*Math.sin(a*.065)+st()*5);i.lineTo(e,t),i.fill();for(let a=0;a<65-r*19;a++){let o=st()*e,l=110+r*52+st()*54,c=(st()*.7+.4)*[65,116,172][r];Xv(i,o,l,c)}let s=i.createLinearGradient(0,30+r*56,0,201+r*36);s.addColorStop(0,"#b2ccca00"),s.addColorStop(1,"#bfd4cded"),i.fillStyle=s,i.fillRect(0,0,e,t)}wi(i,e,t,13)});function Xv(i,e,t,n){i.fillRect(e-.009*n,t-n,.018*n,n);for(let r=.05;r<.97;r+=.049){let s=n*(.025+r*.198)*(.47+.65*st()),a=t-n+n*r;for(let o of[-1,1]){i.beginPath(),i.moveTo(e,a-n*.09);for(let l=1;l<=7;l++)i.lineTo(e+o*s*l/7,a+n*(.018*l-.09+st()*.052));for(let l=7;l>=0;l--)i.lineTo(e+o*s*l/7,a+n*(.009*l+st()*.05));i.fill()}}}var Be=Ue(Tt);for(let i=0;i<14;i++){let e=.105+i*.21;for(let t of[-1,1]){let n=Ue(Be,2.6*t,e,.32);n.rotation.y=un/2,Ie(n,0,0,0,5,.209,.14,pr([12232600,9932418,10391683]))}if(i<4||i>=11?Ie(Be,0,e,-2.12,5.2,.209,.14):(Ie(Be,-1.65,e,-2.12,1.9,.209,.14),Ie(Be,2.27,e,-2.12,.66,.209,.14)),i>=10)Ie(Be,0,e,2.8,5.2,.209,.15);else for(let t of[-1,1])Ie(Be,1.565*t,e,2.8,2.07,.209,.16)}for(let i=0;i<23;i++){let e=-2.04+i*.219,t=Ie(Be,0,2.94,e,5.2,.08,.218,7563095);t.userData.roof=!0,i%5===1&&(Ie(Be,0,2.76,e,5.2,.26,.21,9011063).userData.roof=!0)}for(let i of[-2.42,-.79,2.02,2.43])Ie(Be,i,1.46,-1.99,.16,2.92,.19,7956564);for(let i of[-1,1])for(let e of[-.6,1.5,2.64])Ie(Be,i*2.46,1.44,e,.16,2.88,.16);St(Be,.62,1.58,-2.21,3.12,1.99,fc,16777215,"out",7,5);for(let i of[.84,2.31])Ie(Be,.62,i,-2,2.96,.12,.28);for(let i of[-.68,-.03,.62,1.27,1.92])Ie(Be,i,1.575,-2.07,.053,1.49,.105,7824983);Ie(Be,.62,1.58,-2.052,2.6,.051,.096,8483934);Ie(Be,.62,.92,-1.91,2.94,.045,.25);for(let i of[-.58,.58])Ie(Be,i,1.08,2.68,.135,2.16,.21);Ie(Be,0,2.15,2.68,1.32,.145,.2);var Zr=Ue(Be,-.52,0,2.74);for(let i=0;i<6;i++)Ie(Zr,.087+i*.174,1.04,0,.173,2.08,.085,14537657);for(let i of[.28,1.8])Ie(Zr,.52,i,-.061,1.04,.14,.05);Ie(Zr,.52,1.03,-.06,.128,1.68,.06).rotation.z=-.53;Fe(Zr,.91,.997,-.092,.115,.285,.06,vt,ue);bt(Zr,.912,1.04,-.165,.051,.05,.05,14920277);var _S=St(Tt,0,2.4,11,24,9,fc,16777215,"out",6,4);_S.rotation.y=un;var MS=lt(512,256,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#27373c"),n.addColorStop(.5,"#748887"),n.addColorStop(1,"#b8ccc6"),i.fillStyle=n,i.fillRect(0,0,e,t),wi(i,e,t,21)}),iT=Fe(Tt,0,-.08,7.5,22,.139,10,16777215,MS,"out",8),bS=lt(128,320,(i,e,t)=>{i.fillStyle="#324c50",Xv(i,e/2,t,319)});for(let i=0;i<25;i++){let e=3.5+st()*6,t=3+st()*4;St(Tt,(1.05+st()*4)*(i%2?1:-1),t/2,e,t*.4,t,bS,16777215,"out").rotation.y=un}for(let i=0;i<11;i++)Ie(Tt,0,-.01,2.88+.21*i,1.46,.03,.207);var SS=lt(150,184,(i,e,t)=>{i.fillStyle="#dfd1a1",i.fillRect(0,0,e,t);for(let n=0;n<36;n++){let r=st()*e,s=st()*t;i.strokeStyle="#7263406a",i.lineWidth=.7;for(let a=2;a<26;a+=4){i.beginPath();for(let o=0;o<6.4;o+=.16){let l=a*(.87+Math.sin(o*5+r)*.12+st()*.15);i.lineTo(r+Math.sin(o)*l*1.15,s+Math.cos(o)*l)}i.stroke()}}i.strokeStyle="#932e18",i.lineWidth=2,i.beginPath();for(let n=0;n<14;n++)i.lineTo(70+Math.cos(n)*24,n*14);i.stroke(),i.strokeStyle="#547783",i.beginPath(),i.moveTo(0,91),i.bezierCurveTo(38,12,63,152,150,38),i.stroke(),i.strokeStyle="#876b4c70",i.lineWidth=.5;for(let n=0;n<=180;n+=15)i.beginPath(),i.moveTo(0,n),i.lineTo(e,n),i.moveTo(n,0),i.lineTo(n,t),i.stroke();for(let n of[45,137])i.fillStyle="#36230d5b",i.fillRect(0,n,e,2),i.fillStyle="#fff6cead",i.fillRect(0,n-1,e,1);i.strokeStyle="#593e29",i.strokeRect(3,3,e-6,t-6),i.fillStyle="#332519",i.font="bold 11px serif",i.fillText("CANADA",8,18),i.font="6px serif",i.fillText("1 : 50 000",9,26);for(let n=0;n<7;n++)i.fillRect(9+n*6,163,6,n%2?1:4);wi(i,e,t,43)});Ie(Be,-1.55,1.63,-2.01,.98,1.18,.045);St(Be,-1.55,1.63,-1.975,.88,1.08,SS,16777215,"wood",3,3);for(let i=0;i<5;i++){let e=-1.54+Math.cos(i*2)*.13,t=1.3+i*.15;bt(Be,e,t,-1.946,.024,.023,.016,16662048)}for(let i=0;i<7;i++){let e=-2.1+i*.224;Ge(Be,[e,.04,-1.81],[e+.05,.48+st()*.12,-1.89],.088,.09,11501661,pr($s))}for(let i of[.78,1.52,2.27]){Ie(Be,-2.3,i,.42,.43,.075,2.1);for(let e=0;e<8;e++){let t=-.47+e*.24;e%3===0?(_e(Be,-2.26,i+.142,t,.086,.21,8295295),_e(Be,-2.26,i+.275,t,.042,.075,vt)):Fe(Be,-2.24,i+.18,t,.29,.28,.18,pr([7561282,7951174,3753026]),ue)}}for(let i of[-.59,1.43])Ie(Be,-2.23,1.34,i,.09,2.67,.09);_e(Be,2,.44,-1.13,.34,.8,3354411,.32);_e(Be,2,1.94,-1.2,.092,2.25,vt);for(let i of[.11,.81])_e(Be,2,i,-1.13,.35,.056,vt);Fe(Be,1.85,.395,-.86,.36,.25,.044,16739611,ue,"lit").rotation.y=-.48;for(let i=0;i<5;i++)Ie(Be,1.675+.075*i,.395,-.93+.044*i,.039,.27,.039,2562837);var zt=Ue(Be);for(let i of[-1,1])for(let e of[-1,1])Ie(zt,i*.726,.352,e*.435,.115,.705,.11),Ie(zt,i*.743,.64,0,.077,.132,1,9205612),Ie(zt,0,.64,e*.44,1.52,.136,.064,9205612);for(let i=0;i<7;i++){let e=(i-3)*.158;Fe(zt,0,.723,e,1.74,.074,.1575,pr([14134921,14861214,13808011]),pr(ld),"table",6);for(let t of[-1,1])_e(zt,t*.732,.76,e,.009,.002,vt)}var wS=Ue(Be,0,0,.855);function jv(i){for(let e of[-1,1]){for(let t of[-1,1])Ie(i,e*.218,.215,t*.208,.058,.43,.058);Ie(i,e*.219,.69,.21,.057,.591,.066)}for(let e of[.78,.917])Ie(i,0,e,.21,.51,.106,.057,11701865);for(let e=0;e<4;e++)Ie(i,0,.433,-.1875+e*.125,.5,.056,.124)}jv(wS);var qv=Ue(Be,0,0,-.803);qv.rotation.y=un;jv(qv);var Si=Ue(zt,.53,.76,.04);for(let[i,e,t,n]of[[.035,.104,.07,.089],[.094,.08,.05,.055],[.33,.105,.048,.063],[.372,.067,.037,.04],[.404,.045,.029,.045]])_e(Si,0,i,0,e,t,vt,n);_e(Si,0,.205,0,.067,.2,16764526,.058,10,void 0,"wick");_e(Si,0,.188,0,.074,.125,16775615,.066,10,void 0,"wick");for(let i of[-1,1]){Ge(Si,[i*.08,.06,0],[i*.116,.126,0],.015,.015,vt),Ge(Si,[i*.116,.117,0],[i*.116,.283,0],.015,.015,vt),Ge(Si,[i*.116,.283,0],[i*.067,.344,0],.015,.015,vt);for(let e of[-1,1])Ge(Si,[i*.055,.108,e*.046],[-i*.048,.31,e*.049],.004,.004,vt)}var TS=Et(Si,new Se.TorusGeometry(.122,.007,5,14,un),vt,0,.37,0);TS.rotation.x=.3;var cd=Ue(zt,-.524,.76,-.238);_e(cd,0,.058,0,.055,.115,14145989,.065);_e(cd,0,.116,0,.066,.01,3424327);_e(cd,0,.122,0,.059,.002,3349264);Et(cd,new Se.TorusGeometry(.036,.01,5,10),14011310,-.063,.064,0);for(let i=0;i<3;i++)Fe(zt,-.594,.765+i*.009,.136,.253,.009,.315,i===2?5652523:13219987,ue).rotation.y=-.19+i*.07;Fe(zt,-.67,.795,.134,.012,.006,.312,13809538);Ge(zt,[-.551,.809,.226],[-.472,.809,-.028],.008,.008,14519091);var pc=13145204,od=3684668,sn=Ue(Be,0,0,-.763),ES=lt(72,96,i=>{i.drawImage(Ks,251,85,83,115,0,0,72,96)}),e0=lt(96,112,i=>{i.drawImage(Ks,215,202,154,255,0,0,96,112)}),AS=lt(72,96,i=>{i.drawImage(Ks,1204,85,81,115,0,0,72,96)});function Yv(i){let e=i.getContext("2d"),t=i.width,n=i.height;e.fillStyle="#2b3739",e.fillRect(0,0,t,n),e.save(),e.scale(t/100,n/100),e.translate(0,-6),e.beginPath(),e.moveTo(0,110),e.lineTo(25,97),e.lineTo(32,87),e.lineTo(28,71),e.lineTo(21,68),e.lineTo(17,49),e.lineTo(21,47),e.lineTo(21,31),e.lineTo(29,15),e.lineTo(47,8),e.lineTo(62,11),e.lineTo(76,22),e.lineTo(80,33),e.lineTo(80,48),e.lineTo(84,50),e.lineTo(80,67),e.lineTo(74,71),e.lineTo(68,86),e.lineTo(78,96),e.lineTo(100,110),e.closePath(),e.clip(),e.drawImage(Ks,230,77,125,125,0,0,100,100),e.drawImage(Ks,230,202,125,25,0,100,100,20),e.restore();let r=e.getImageData(0,0,t,n),s=r.data;for(let a=0;a<s.length;a+=4){let o=a/4%t/t,l=ne(.3+o*.85+Math.sin(a*138.7)*.06,0,1.12);for(let c=0;c<3;c++)s[a+c]=Math.round(((s[a+c]-45)*1.14*l*[1.08,.93,.78][c]+[10,16,20][c])/12)*12}e.putImageData(r,0,0)}function ao(i,e,t,n,r,s,a=!1,o=!1){let l=[],c=[],h=[];e.forEach(([d,p,f,g,m],v)=>{for(let x=0;x<=t;x++){let y=(x/t-.5)*un+(o?un:0),_=p*Math.sin(y),S=Math.cos(y),b=g+f*S;a&&!o&&(b+=(m===157?.031:m===142?.012:m===162?.016:m===173?.008:0)*Math.max(0,1-Math.abs(_)/.036)),l.push(_,d,b),c.push(a?.5+(o?-1:1)*_*4.48:.5+_*1.92,1-(a?(m-85)/115:m));let T=v*(t+1)+x;v&&x&&h.push(T-t-2,T-1,T,T-t-2,T,T-t-1)}});let u=new Se.BufferGeometry;return u.setAttribute("position",new Se.Float32BufferAttribute(l,3)),u.setAttribute("uv",new Se.Float32BufferAttribute(c,2)),u.setIndex(h),u.computeVertexNormals(),Et(i,u,r,0,0,0,n,s)}var Zv=[[1.205,.126,.119,.03,0],[1.16,.218,.131,.018,.08],[1.114,.253,.143,.009,.15],[.93,.224,.181,.015,.49],[.74,.217,.174,.018,.82],[.586,.222,.154,.03,1]];ao(sn,Zv,10,e0,16777215,"cloth");ao(sn,Zv,10,ue,od,"cloth",!1,!0);_e(sn,0,1.204,.043,.081,.183,pc,.076,9,ue,"skin");_e(sn,0,1.162,-.008,.135,.079,2435114,.111,10,ue,"cloth");var Dn=Ue(sn,0,1.207,.072),Jv=[[.287,.001,.003,0,89],[.278,.05,.066,0,93],[.256,.077,.091,0,101],[.22,.092,.106,0,117],[.181,.094,.108,0,132],[.156,.092,.105,0,142],[.12,.089,.1,.002,157],[.107,.086,.097,.004,162],[.08,.08,.088,.013,173],[.049,.069,.079,.019,185],[.028,.045,.057,.038,193],[.02,.021,.037,.054,196],[.018,0,.002,.05,196]];ao(Dn,Jv,14,ES,15197147,"skin",!0);ao(Dn,Jv,14,AS,13025718,"skin",!0,!0);for(let i of[-1,1]){bt(Dn,i*.094,.13,.003,.016,.035,.016,pc,ue,"skin");let e=[.222*i,1.092,.019],t=[.332*i,.904,.247],n=[i*.254,.839,.356];bt(sn,...e,.1,.094,.096,od,ue,"cloth"),Ge(sn,e,t,.099,.075,od,ue,"cloth"),bt(sn,...t,.076,.076,.075,od,ue,"cloth"),Ge(sn,t,n,.083,.057,3289910,ue,"cloth"),Ge(sn,[.269*i,.851,.33],n,.065,.057,2303015);let r=Ue(sn,i*.248,.828,.354);r.rotation.y=-i*.72,bt(r,0,0,.022,.048,.031,.046,pc,ue,"skin");for(let s=0;s<4;s++){let a=(s-1.5)*.021*i;Ge(r,[a,-.002,.058],[a*1.16,-.014,.078-.009*Math.abs(s-1)],.013,.009,pc,ue,"skin",6)}Ge(r,[-i*.029,.001,.009],[-i*.064,-.014,.061],.018,.012,pc,ue,"skin"),Ge(sn,[i*.113,.544,.023],[i*.171,.522,.465],.122,.089,4014158),Ge(sn,[i*.171,.522,.465],[i*.175,.112,.44],.092,.073,3158593),bt(sn,i*.175,.077,.512,.081,.076,.17,2171177)}var RS=lt(522,330,i=>{i.translate(261,165),i.fillStyle="#000",i.fillRect(-112,-109,221,219),i.fillStyle="#0009",i.fillRect(-131,-113,129,226),i.beginPath(),i.ellipse(-174,-75,30,19,.29,0,2*un),i.fill(),i.save(),i.translate(-185,40),i.rotate(-.097),i.fillRect(-44,-47,84,99),i.restore(),i.strokeStyle="#000a",i.lineWidth=2.2,i.beginPath(),i.arc(-206,-61,18,.2,5.1),i.stroke(),i.strokeStyle="#0006",i.beginPath(),i.arc(-203,-60,18,.97,4.5),i.stroke();for(let e of[-54,54])i.beginPath(),i.ellipse(e,-126,25,13,-.12,0,2*un),i.fill()}),Kv=St(zt,0,.7625,0,1.74,1.1,RS,16777215,"out",18,12);Kv.rotation.x=-un/2;ad(Kv);var CS=lt(86,106,(i,e,t)=>{i.fillStyle="#623724",i.fillRect(0,0,e,t),i.strokeStyle="#ba8a59",i.strokeRect(3,3,e-6,t-6),i.fillStyle="#cda976",i.fillRect(16,14,57,18),i.fillStyle="#4c3023",i.font="bold 8px serif",i.fillText("NOTES",26,26),i.fillRect(8,0,3,t)}),PS=St(zt,-.594,.791,.136,.253,.315,CS);PS.rotation.set(-un/2,-.05,0,"YXZ");var Gv=.08,rT=Fe(zt,0,.781,0,.718,.041,.718,7227697,pr(ld),"wood",7),LS=lt(320,320,(i,e,t)=>{let n=i.createRadialGradient(236,117,13,190,150,222);n.addColorStop(0,"#508066"),n.addColorStop(.68,"#326958"),n.addColorStop(1,"#1c4139"),i.fillStyle=n,i.fillRect(0,0,e,t),wi(i,e,t,18),i.fillStyle="#d0ffce2b";for(let r=0;r<=8;r++)i.fillRect(0,r*40+2,e,1),i.fillRect(r*40+2,0,1,t);i.fillStyle="#102521";for(let r=0;r<=8;r++)i.fillRect(0,r*40-1.5,e,3),i.fillRect(r*40-1.5,0,3,t);for(let r of[80,240])for(let s of[80,240])i.beginPath(),i.arc(r,s,5,0,un*2),i.fill()}),IS=lt(40,40,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#549773"),n.addColorStop(1,"#346151"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="#132c25";for(let r=0;r<8;r++)i.fillRect(r*5,0,1,t),i.fillRect(0,r*5,e,1)}),$v=St(zt,0,.812,0,.642,.642,LS,16777215,"board",8,8),hd=St(zt,0,.812,0,.642,.642,IS,16777215,"board",8,8);$v.rotation.x=hd.rotation.x=-un/2;hd.visible=!1;hd.userData.foreground=!0;function Qv(i){$v.visible=!i,hd.visible=i}for(let i of[-1,1]){Fe(zt,i*.338,.811,0,.034,.012,.712,12817764,pr($s),"board"),Fe(zt,0,.811,i*.338,.64,.012,.034,12817764,pr(ld),"board");for(let e of[-1,1])_e(zt,i*.338,.818,e*.338,.006,.002,16171393);Fe(zt,i*.324,.818,0,.004,.002,.65,13212759,ue,"board"),Fe(zt,0,.818,i*.324,.65,.002,.004,13212759,ue,"board")}var Js=Ue(zt);Js.userData.dynamic=!0;Js.userData.foreground=!0;var DS=lt(24,24,i=>{let e=i.createRadialGradient(12,12,7,12,12,12);e.addColorStop(0,"#000"),e.addColorStop(1,"#0000"),i.fillStyle=e,i.fillRect(0,0,24,24)}),oo=[],mc=[],ud=i=>[(i%8-3.5)*Gv,.824,((i>>3)-3.5)*Gv];for(let i=0;i<64;i++){let[e,t,n]=ud(i),r=Ue(Js,e,t,n),s=St(Js,e-.007,.8135,n+.002,.088,.079,DS,16777215,"out");s.rotation.x=-un/2,s.visible=!1,ad(s),r.userData.shade=s,_e(r,0,-.001,0,.033,.013,1513756,.033,16,void 0,"stone"),_e(r,0,.006,0,.033,.004,1645858,.028,16,void 0,"stone"),_e(r,0,-.007,0,.033,.005,16774363,.028,16,void 0,"stone"),oo.push(r);let a=Ue(Js,e,.814,n);_e(a,0,0,0,.009,.001,16767880,.009,10,void 0,"lit"),a.visible=!1,mc.push(a)}var Jr=Et(Js,new Se.RingGeometry(.028,.032,20),16768401,0,.836,0,void 0,"lit");Jr.rotation.x=-un/2;Jr.visible=!1;var lo=_e(Js,0,.836,0,.008,.002,14371119,.008,8,void 0,"lit");lo.visible=!1;var We=Ue(Be,-.98,.007,2.36);We.rotation.order="ZXY";We.rotation.x=.335;We.rotation.z=-.232;var ex=lt(56,128,(i,e,t)=>{i.fillStyle="#d9d6ce",i.fillRect(0,0,e,t);for(let n=0;n<95;n++){i.fillStyle=st()<.5?"#333c4240":"#ffffff9c";let r=st()*e,s=st()*t;i.fillRect(r,s,1,st()*14)}wi(i,e,t,32)}),t0=new Se.CylinderGeometry(1,1,.65,16,20,!0),dc=t0.attributes.position;for(let i=0;i<dc.count;i++){let e=dc.getY(i)+.325,t=dc.getX(i),n=dc.getZ(i),r=.016+.029*ne((e-.025)/.33),s=Math.max(0,-t*.868-n*.496),a=Math.pow(s,1.75)*Math.max(0,1-Math.abs(e-.49-.032*n)/.091);dc.setXYZ(i,t*r+.039*a,e,n*r+.021*a)}t0.computeVertexNormals();Et(We,t0,16777215,0,.245,0,ex,"barrel");_e(We,0,.008,0,.026,.016,5461075,.026,12,ue,"alloy");_e(We,0,.132,0,.016,.239,3289911,.016,12,ue,"alloy");for(let i=0;i<11;i++)_e(We,0,.034+.019*i,0,.017,.004,6907489,.017,12,ue,"alloy").rotation.z=-.22;_e(We,0,.252,0,.018,.027,12036227,.018,12,ue,"alloy");for(let i of[.592,.615])_e(We,0,i,0,.046,.012,8724246,.046,16,ue,"alloy");_e(We,0,.889,0,.044,.016,4802890,.043,16,ue,"alloy");_e(We,0,.902,0,.043,.012,13486269,.038,16,ex,"alloy");var n0=new Image;n0.src="./daughter.png";await n0.decode();var Gn="cloth",tx=10371397,gc=(i,e,t,n)=>lt(Math.round(t*.65),Math.round(n*.65),(r,s,a)=>r.drawImage(n0,i,e,t,n,0,0,s,a)),US=gc(256,27,115,137),nx=gc(692,28,131,136),NS=gc(1172,27,112,137),OS=gc(199,143,222,413),zS=gc(1117,143,221,413);function FS(i){let e=Ue(i,0,1.425,.027);bt(e,0,.189,-.012,.091,.064,.094,2433831,ue,"cloth");let t=[[.244,.006,.006,-.011],[.233,.048,.07,-.012],[.2,.075,.092,-.009],[.162,.09,.103,-.006],[.128,.097,.106,-.006],[.093,.098,.105,-.004],[.082,.097,.1,-.003],[.059,.09,.093,0],[.036,.08,.083,.008],[.02,.056,.062,.023],[.01,.023,.032,.053],[.005,0,0,.052]];for(let n=0;n<4;n++){let r=[],s=[],a=[];t.forEach(([l,c,h,u],d)=>{for(let p=0;p<=6;p++){let f=[-72,72,139,221,288],g=(f[n]+(f[n+1]-f[n])*p/6)*Math.PI/180,m=c*Math.sin(g),v=u+h*Math.cos(g);n===0&&(v+=Math.max(0,1-Math.abs(m)/.029)*(d===5?.026:d===6?.012:d===4?.008:0)),r.push(m,l,v),s.push(ne(n%2?.36+v*2.7:.5+(n?-m:m)*4.91,.05,.95),ne(l/.244,.027,d<3?.91:.986));let x=d*7+p;d&&p&&a.push(x-8,x-1,x,x-8,x,x-7)}});let o=new Se.BufferGeometry;o.setAttribute("position",new Se.Float32BufferAttribute(r,3)),o.setAttribute("uv",new Se.Float32BufferAttribute(s,2)),o.setIndex(a),o.computeVertexNormals(),Et(e,o,16777215,0,0,0,[US,nx,NS,nx][n],"skin")}return e}function co(i,e,t=e){let n=Ue(i),r=Ue(n),s=Ue(r,0,.885,0),a=[],o=bt(n,0,.009,0,.208,.006,.106,3418921),l=e?[[1.47,.095,.105,0,0],[1.393,.155,.114,0,.12],[1.35,.193,.124,0,.17],[1.208,.143,.141,.014,.37],[1.08,.135,.119,.001,.5],[.917,.201,.161,0,.71],[.75,.228,.187,.013,1]]:[[1.49,.123,.11,0,0],[1.441,.205,.128,0,.08],[1.354,.241,.139,0,.2],[1.17,.219,.168,.012,.5],[.94,.206,.152,.01,.93],[.897,.204,.156,0,1]];for(let v of[!1,!0]){let x=ao(s,l,12,e?v?zS:OS:v?ue:e0,!e&&v?4276295:16777215,Gn,!1,v);if(x.position.y=-.885,e){let y=x.geometry.attributes.uv;for(let _=0;_<y.count;_++){let S=y.getX(_)-.5;y.setX(_,.5+S*(v?-1:1)*1.12)}x.userData.tint=[1.65,1.1,1.1]}}e?(bt(s,0,.391,-.11,.139,.165,.073,tx,ue,Gn),_e(s,0,.561,0,.111,.03,14203033,.109,12,ue,Gn)):_e(s,0,.602,0,.079,.135,11895138,.074,10,ue,"skin");let c=e?FS(s):Ue(s);if(!e)for(let v of Dn.children){let{kind:x,tex:y,tint:_}=v.userData,S=Et(c,v.geometry.clone(),16777215,0,0,0,y,x);S.userData.tint=_,S.position.copy(v.position),S.scale.copy(v.scale),S.quaternion.copy(v.quaternion)}c.position.set(0,e?.54:.598,.032);for(let v of[-1,1]){let x=e?tx:3553598,y=e?4539207:4277590,_=Ue(r,v*.096,.888,0),S=Ue(_,0,-.412,0);Ge(_,[0,0,0],[0,-.426,0],e?.082:.106,.075,y,ue,Gn),bt(S,0,0,0,.076,.074,.08,y,ue,Gn),Ge(S,[0,0,0],[0,-.39,0],.077,.056,y,ue,Gn);let b=Ue(S,0,-.39,0);bt(b,0,-.015,.046,.075,.073,.138,3222311,ue,Gn),_e(b,0,.048,0,.073,.106,3157289,.064,9,ue,Gn);let T=Ue(s,v*(e?.175:.214),e?.429:.46,0),C=Ue(T,.044*v,-.288,0);bt(T,0,0,0,.087,.083,.101,x,ue,Gn),Ge(T,[0,0,0],[v*.044,-.288,0],.086,.065,x,ue,Gn),bt(C,0,0,0,.066,.069,.069,x,ue,Gn),Ge(C,[0,0,0],[.012*v,-.239,0],.072,.054,x,ue,Gn),bt(C,.01*v,-.28,.012,.043,.078,.05,e?2631466:12683889,ue,e?Gn:"skin");let N;e&&t&&v===-1&&(N=Ue(C,-.01,-.281,.009),N.rotation.x=1.44,N.add(We),We.rotation.set(0,0,0),We.position.set(0,-.135,0),We.visible=!0),a.push({s:v,hip:_,knee:S,ankle:b,arm:T,fore:C,grip:N})}let h=0,u=0,d=0,p=0,f=0,g=0;function m(v,x,y,_,{load:S=0,cut:b=0,returning:T=!1,follow:C=0,stagger:N=0,wound:z=0,punch:L=0,draw:D=0,kick:G=0,guard:J=0,sit:O=0,reach:H=0,glance:j=0,backwards:q=!1,collapse:he=0,snap:xe=!1}={}){n.position.set(v.x,0,v.z),(!_||xe)&&(r.rotation.y=x,h=u=d=p=f=g=0);let $=1-Math.exp(-_*12),se=BS(x-r.rotation.y),le=ne(se*(1-Math.exp(-_*19)),-_*14,_*14);r.rotation.y+=le,o.rotation.y=r.rotation.y,g+=(ne(le/(_||1)/8,-1,1)-g)*$,f+=(ne(j,-1,1)-f)*$,u+=_;let w=ne((y-1.69)/.94);p+=(w-p)*$,d+=(ne(y/1.05+Math.abs(le)*1.25)-d)*(1-Math.exp(-_*19));let E=1.11+.4*p,B=Math.floor(h*2);h+=(q?-1:1)*(y*_+.084*Math.abs(le))/E;let Y=Math.floor(h*2)!==B&&y>.35,U=Math.sin(h*2*Math.PI)*d,P=Math.sin(u*(e?2.3:3.1)+.5),k=S-b,M=b-C,I=.065*N+.065*H+.032*k+.088*C+.56*he,V=.88-(.046+.029*p+.015*Math.cos(h*4*Math.PI))*d-I;r.position.y=V-.888,s.position.x=.018*U+.03*g,s.position.y=.885+.004*P,s.rotation.set(.052+.085*d+.11*p+.012*P+.12*z+.33*H-.17*k+.26*M+.46*C-.3*N+1.49*he*he,-.127*U+.23*f-.68*k+.16*M+.93*C+.26*N-.33*H,-.08*g+.034*U-.13*k+.16*C+.19*N-.11*z-.21*he,"YXZ"),e||(s.rotation.y+=.4*L-.23*J+.14*D,s.rotation.x+=.22*L-.17*D-.13*G,s.position.z=.102*L),O&&(r.position.y-=.715*O,s.rotation.x+=(.145+.032*P-s.rotation.x)*O,s.rotation.z+=.079*O),c.rotation.set((e?.08:.02)-.086*d+.041*P+.27*H+.12*z-.19*N-.2*C,ne(.48*(se-le)+.75*f-.57*s.rotation.y,-.91,.91),-.52*s.rotation.z),c.rotation.x-=.45*O;for(let{s:F,hip:W,knee:ae,ankle:re,arm:ie,fore:be,grip:fe}of a){let we=((h+(F>0?.5:0))%1+1)%1,Ne=.52-.115*p,qe=ne((we-Ne)/(1-Ne)),Ee=Math.sin(qe*Math.PI)*d,Oe=E*Ne,Ye=(we<Ne?Oe/2-E*we:Oe*(xt(qe)-.5))*d-F*(.102*S+.078*N+.17*he),yt=Ee*(.13+.28*p-.32*qe),Ce=.088+(.109+.11*p)*Ee+Math.max(0,yt)*.119,rt=V-Ce,Ze=ne(Math.hypot(rt,Ye),.025,.80199),Ct=.412,Ut=.39;W.rotation.x=-Math.atan2(Ye,rt)-Math.acos(ne((Ct*Ct+Ze*Ze-Ut*Ut)/(2*Ct*Ze),-1,1)),ae.rotation.x=Math.acos(ne((Ze*Ze-Ct*Ct-Ut*Ut)/(2*Ct*Ut),-1,1)),re.rotation.x=yt-W.rotation.x-ae.rotation.x;let Ci=F*Math.cos(h*2*Math.PI)*d;if(ie.rotation.set(.04-(.39+.25*p)*Ci+.23*p-.52*N+.2*he,-.08*F,F*(.058+.05*d+.21*N+.13*he)),be.rotation.set(-.21-.36*d-.42*p-.08*Ci-.24*N,0,-F*.088),fe?(ie.rotation.set(.49-.16*Ci-.88*k-1.78*M-1.5*C,0,-.13-.39*k-.05*M+.27*C),be.rotation.set(-.54-1.62*k+.17*M+.31*C,0,.055+.05*k),fe.rotation.set(-2.43+.06*U+4.07*S+1.35*b+.78*C+(T?2*Math.PI*(1-C):0),0,.19-.06*S-.37*b)):e?(ie.rotation.x+=.61*S-1.19*k,ie.rotation.z+=.41*S,be.rotation.x-=.42*k):F<0&&(ie.rotation.x-=1.16*H+.33*z,be.rotation.x-=.88*z,be.rotation.z+=.93*z),e)if(O){let Z=F<0?1.86:2.68;W.rotation.x+=(-Z-W.rotation.x)*O,ae.rotation.x+=(2*Z-Math.PI-.22-ae.rotation.x)*O,W.rotation.z=F*.24*O,re.rotation.x=(1-O)*re.rotation.x+O*(Math.PI-Z+.22),ie.rotation.x+=((F<0?.12:-.72)-ie.rotation.x)*O,ie.rotation.z+=(F*.39-ie.rotation.z)*O,be.rotation.x+=((F<0?-.16:-.56)-be.rotation.x)*O,be.rotation.z+=(-F*.46-be.rotation.z)*O}else W.rotation.z=0;else{let Z=Math.max(D,L,J);if(Z){let Lr=F<0,Zn=D/Z,mt=L/Z,hs=Lr?-.27-.93*Zn-.29*G-1.02*mt:-.26-.54*Zn+.52*mt,Bc=Lr?-1.96+1.55*Zn+1.8*mt:-1.71+.62*Zn;ie.rotation.x+=(hs-ie.rotation.x)*Z,ie.rotation.z+=(F*(.145-.335*Zn-.28*mt)-ie.rotation.z)*Z,be.rotation.x+=(Bc-be.rotation.x)*Z,be.rotation.z+=(-F*(.27+.41*Zn-.16*mt)-be.rotation.z)*Z}}}return Y}return{root:n,body:r,upper:s,skullMesh:c,pose:m,limbs:a,shadow:o}}function BS(i){return Math.atan2(Math.sin(i),Math.cos(i))}function xt(i){return i*i*(3-2*i)}var Te,fr,ri,ho,uo,Kr=!1;function vc(){if(!window.AudioContext)return;if(Te){Te.state==="suspended"&&Te.resume();return}Te=new AudioContext,fr=Te.createGain(),fr.gain.value=.58,fr.connect(Te.destination),ri=Te.createGain(),ri.connect(fr),ho=Te.createGain(),ho.connect(ri),kS(),uo=Te.createBuffer(1,Te.sampleRate*4,Te.sampleRate);let i=uo.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;for(let[e,t]of[[220,.19],[580,.026],[1100,.012]]){let n=Te.createBufferSource(),r=Te.createBiquadFilter(),s=Te.createGain();n.buffer=uo,n.loop=!0,r.type="lowpass",r.frequency.value=e,r.Q.value=1.3,s.gain.value=t,n.connect(r).connect(s).connect(ho),n.start();let a=Te.createOscillator(),o=Te.createGain();a.frequency.value=.067+Math.random()*.06,o.gain.value=e*.45,a.connect(o).connect(r.frequency),a.start()}for(let e of[48,48.2,72.4]){let t=Te.createOscillator(),n=Te.createGain();t.frequency.value=e,n.gain.value=.012,t.connect(n).connect(ho),t.start()}}function ix(){return vc(),Kr=!Kr,fr&&fr.gain.setTargetAtTime(Kr?0:.58,Te.currentTime,.015),Kr}function Xe(i,e,t,n=0,r=i){if(!Te)return;let s=Te.currentTime+n,a=Te.createOscillator(),o=Te.createGain();a.frequency.setValueAtTime(i,s),a.frequency.exponentialRampToValueAtTime(r,s+e),o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(t,s+.004),o.gain.exponentialRampToValueAtTime(1e-4,s+e),a.connect(o).connect(ri),a.start(s),a.stop(s+e+.01)}function Ti(i=!1,e=0){let t=i?.44:1;Xe(755,.068,t*.28,e,453),Xe(235,.108,.23*t,e,182),Xe(1481,.043,.145*t,e),Xe(3481,.019,.07*t,e)}function Wn(i=0){Xe(122,.36,.36,i,62),Xe(219,.18,.13,i,150),Xe(650,.035,.08,i)}function Qr(){for(let i=0;i<25;i++)Xe(154+24*Math.sin(i/6),.1,.052+Math.random()*.04,i*.034,224);Wn(.83)}function s0(){Xe(591,3,.07),Xe(1183,2.2,.034),Xe(1567,2,.022,.08),Xe(790,3,.04,.58)}var i0,r0,ea;function kS(){let i=e=>fetch(new URL(e,import.meta.url)).then(t=>t.arrayBuffer()).then(t=>Te.decodeAudioData(t));i("./after.mp3").then(e=>{i0=e}).catch(()=>{}),i("./valley.mp3").then(e=>{r0=e}).catch(()=>{})}function rx(){if(!Te||(ri.gain.setTargetAtTime(0,Te.currentTime,.1),Kr||!r0))return!1;let i=Te.createBufferSource(),e=Te.createGain();return i.buffer=r0,i.connect(e).connect(fr),ea={source:i,level:e},i.onended=()=>{i.disconnect(),e.disconnect(),ea?.source===i&&(ea=null)},Te.state==="suspended"&&Te.resume().catch(()=>{}),i.start(),!0}function sx(){Te&&(ea&&(ea.level.gain.setTargetAtTime(0,Te.currentTime,.023),ea.source.stop(Te.currentTime+.15),ea=null),ri.gain.setTargetAtTime(1,Te.currentTime,.032))}function ax(done){if(ri)ri.gain.setValueAtTime(0,Te.currentTime);playWinterInsert(done,{T:Se,raster:Ys,bat:We,door:Zr,chair:qv},Kr?null:Te,i0,fr)}function mr(){Xe(578,.71,.184,0,586),Xe(1754,.43,.09,.011,1734),Xe(3121,.27,.057),Xe(407,.46,.128,.105,412)}function $r(i=1){Xe(82,.32,.32,0,36),Xe(68,.31,.18,.145/i,37)}function ox(i){Xe([55,55,58.27,51.91][i%4],1.9,.086,0,54),Xe([220,233,196,207][i%4],.86,.021,.08,215)}function lx(i){Qr();for(let e=0;e<5;e++)Wn(1.25+e*.48);for(let e=0;e<6;e++)Xe(114,.36,.18,4+e*.16,86);setTimeout(i,6500)}function dd(i){let e=(i?97:138)*(1+Math.random()*.06);Xe(e,.185,i?.25:.16,0,e*.52),Xe(i?355:243,.081,.08,.017,155),i&&Xe(937,.072,.041,.046,819)}function Ft(i,e,t,n,r=0){if(!Te)return;let s=Te.currentTime+r,a=Te.createBufferSource(),o=Te.createBiquadFilter(),l=Te.createGain();a.buffer=uo,o.type="lowpass",o.frequency.setValueAtTime(i,s),o.frequency.exponentialRampToValueAtTime(e,s+t),l.gain.setValueAtTime(n,s),l.gain.exponentialRampToValueAtTime(1e-4,s+t),a.connect(o).connect(l).connect(ri),a.start(s,0,t)}function cx(){Ft(1250,210,.64,.26),Xe(181,.43,.093,0,109),Wn(.38)}function hx(){Xe(1540,.115,.14,0,1130),Xe(415,.19,.18,.063,254),Ft(4100,730,.16,.13,.05)}function pd(){Ft(6700,340,.54,.85),Ft(2050,170,1.2,.37,.046),Xe(163,.57,.58,0,37),Ft(1210,420,.68,.12,.17),Xe(3240,1.35,.033,.053,3090)}function po(i=!1){for(let e of[.06,.295]){let t=e>.1?1.21:1;Ft(i?940:560,i?260:1560,.135,.22,e),Xe(370*t,.064,.125,e,i?181:640),Ft(4200,670,.14,.38,e+.094),Xe(133*t,.208,.36,e+.094,65),Xe(1100*t,.092,.14,e+.104,676),Xe(633*t,.061,.063,e+.138,390)}}function a0(){Ft(510,1180,.23,.13)}function ux(){Ft(1870,141,.26,.48),Xe(154,.28,.48,0,46),Xe(386,.05,.145,0,140)}function fd(){Ft(5350,1540,.06,.25),Xe(1670,.058,.17,0,940),Xe(670,.087,.15,.034,380)}function dx(){Ft(2830,136,.27,.58),Xe(159,.41,.52,0,39),Xe(932,.29,.11,.012,884),Ft(860,155,.64,.23,.048),Xe(2044,.66,.045,.024,2036)}function px(i,e){if(!Te)return()=>{};let t=Te.createBufferSource(),n=Te.createBiquadFilter(),r=Te.createGain(),s=Te.createStereoPanner?.();t.buffer=uo,t.loop=!0,n.type="bandpass",n.Q.value=1.72,r.gain.value=0,t.connect(n).connect(r),s?r.connect(s).connect(ri):r.connect(ri),t.start();let a=(l,c,h)=>Math.min(1,Math.max(0,(l-c)/(h-c))),o=-1;return l=>{let c=Te.currentTime,h=l>=i,u=m=>o<m&&l>=m,d=1-a(l,0,.54)+a(l,i+.73,e),p=a(l,.21,i-.21),f=1-a(l,i,e-.46),g=h?.105*f*f:.19*p*p*(1-a(l,i-.23,i-.14));ho.gain.setTargetAtTime(d,c,.018),r.gain.cancelScheduledValues(c),r.gain.setTargetAtTime(g,c,.014),r.gain.setTargetAtTime(0,c+.13,.035),n.frequency.setTargetAtTime(h?240+3050*f*f:146+1580*p**3,c,.023),s&&s.pan.setTargetAtTime(h?.58*f:-.58*(1-p),c,.025),(u(.08)||u(.94))&&$r(.88),u(i)&&(Ti(),Xe(107,.72,.33,0,37),Xe(1507,1.28,.042,.03,1444),Ft(3900,290,.29,.17,.023)),(u(i+.57)||u(i+1.22))&&$r(1.28),u(e)&&t.stop(c+.05),o=l}}var Qs;function o0(i){if(!Te)return;let e=Te.currentTime;if(i&&!Qs){let t=Te.createBufferSource(),n=Te.createBiquadFilter(),r=Te.createOscillator(),s=Te.createGain(),a=Te.createGain();t.buffer=uo,t.loop=!0,n.type="bandpass",n.frequency.value=435,n.Q.value=.82,r.frequency.value=.21,s.gain.value=172,a.gain.value=0,r.connect(s).connect(n.frequency),t.connect(n).connect(a).connect(fr),t.start(),r.start(),Qs={out:a,src:t,osc:r}}Qs&&(Qs.out.gain.setTargetAtTime(i?.096:0,e,i?.55:.44),i||(Qs.src.stop(e+2.7),Qs.osc.stop(e+2.7),Qs=null)),ho.gain.setTargetAtTime(0,e,.035),ri.gain.setTargetAtTime(i?1:0,e,i?.25:.6)}function fx(){if(!Te||Kr)return;let i=.93+.14*Math.random();Ft(480*i,90,.48,.38),Ft(2550*i,290,.51,.145,.021),Ft(1300*i,630,.35,.18,.089);for(let e=0;e<6;e++)Ft(3100+Math.random()*2600,1390,.032,.04,.015+.122*Math.random())}function l0(i=0){if(!Te||Kr)return;let e=i===1?.65:i===2?1:.38;Ft(1020,260,.86,e*.26),Ft(2500,700,.68,e*.18,.12);for(let t=0;t<16;t++){let n=t*.018+.018*Math.random();Ft(1700+5300*Math.random(),830+920*Math.random(),.038+Math.random()*.11,e*(.052+.09*Math.random()),n)}i&&Ft(640,208,.25,e*.36,.314)}var dn=512,Tn=384,mx=Math.PI,xc=new Image,VS=new Image,c0;function p0(){return c0||(xc.src="./snow.webp",VS.src="./creases.webp",c0=xc.decode().catch(()=>{})),c0}var fo=new Se.PerspectiveCamera(26,4/3,.1,32);fo.position.set(0,10.4,7.35);fo.lookAt(0,0,0);fo.updateMatrixWorld();var d0=new Se.Matrix4().multiplyMatrices(fo.projectionMatrix,fo.matrixWorldInverse),h0=oe(),HS=new Se.Plane(oe(0,1,0),0),gx=new Se.Raycaster;function md(i,e){return gx.setFromCamera({x:i*2/dn-1,y:1-e*2/Tn},fo),gx.ray.intersectPlane(HS,oe())}function mo(i){return h0.copy(i).applyMatrix4(d0),[(1+h0.x)*dn/2,(1-h0.y)*Tn/2]}function u0(i=dn,e=Tn){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d",{willReadFrequently:!0})}var GS=()=>{let i=715;return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296};function WS(i,e){let{body:t,upper:n,skullMesh:r,limbs:s}=i;i.root.position.copy(e),t.rotation.set(0,0,0);let a=new Se.Matrix4().makeBasis(oe(0,0,-1),oe(1,0,0),oe(0,-1,0));t.quaternion.setFromRotationMatrix(a),t.rotateY(-.92),t.rotateZ(-.065),t.position.copy(oe(0,-.886,0).applyQuaternion(t.quaternion)),t.position.y+=.161,n.rotation.set(-.043,.54,-.143),n.scale.set(1.22,1.01,1.27),r.rotation.set(.14,.81,.055),bt(r,0,.141,-.03,.129,.135,.119,2367530,ue,"cloth"),bt(r,-.071,.101,.005,.055,.099,.106,2498602,ue,"cloth"),bt(t,0,.788,-.003,.202,.15,.154,3749442,ue,"cloth");function o(l,c,h){l.parent.updateWorldMatrix(!0,!1);let u=oe(...h).transformDirection(l.parent.matrixWorld.clone().invert());l.quaternion.setFromUnitVectors(oe(...c).normalize(),u)}for(let{hip:l,knee:c,ankle:h,arm:u,fore:d,s:p}of s){let f=p<0;o(l,[0,-1,0],f?[-.213,-.133,.327]:[-.311,.008,.256]),o(c,[0,-1,0],f?[-.39,-.022,.008]:[-.375,.011,-.112]),o(h,[0,0,1],f?[-.11,-.018,.125]:[-.078,-.028,.144]),o(u,[.044*p,-.288,0],f?[-.121,-.119,.202]:[.173,-.037,.22]),o(d,[.012*p,-.239,0],f?[.27,.011,.037]:[-.138,.016,-.15]),u.scale.set(1.22,1,1.22),l.scale.set(1.17,1,1.17)}}function vx(i,e){let t=oe(),n=new Se.Matrix3;i.root.traverseVisible(r=>{if(!r.isMesh)return;n.getNormalMatrix(r.matrixWorld);let{base:s,normal:a}=r.geometry.attributes,{tint:o,kind:l}=r.userData;for(let c=0;c<a.count;c++){t.fromBufferAttribute(a,c).applyMatrix3(n).normalize();let h=ne(.52*t.x+.76*t.y-.39*t.z),u=.54+.22*t.y+.38*h,d=.055*h**3+.018*Math.abs(t.y),p=l==="skin"?u*.91:u;s.setXYZ(c,o[0]*p*(i.tone||.95)+d,o[1]*p+d,o[2]*p*1.12+d*1.4)}Ys(r,e)})}function xx(i,e,t,n=!1){e.clearRect(0,0,dn,Tn),e.lineJoin=e.lineCap="round",e.strokeStyle="#375687";let{upper:r,skullMesh:s,limbs:a}=t;function o(c,h=0,u=0){let d=oe(0,h,u).applyMatrix4(c.matrixWorld);return d.x-=d.y*.43,d.z+=d.y*.5,d.y=0,mo(d)}let l=(c,...h)=>{e.lineWidth=c,e.beginPath();for(let u of h)e.lineTo(...u);e.stroke()};l(n?26:24,o(r),o(r,.45)),l(14,o(r,.44),o(s,.15));for(let{hip:c,knee:h,ankle:u,arm:d,fore:p}of a){l(11,o(c),o(h),o(u),o(u,-.056,.132)),l(9,o(d),o(p),o(p,-.28));let f=oe(0,-.067,.04).applyMatrix4(u.matrixWorld),g=ne(1-f.y*4);f.y=0;let[m,v]=mo(f),x=i.createRadialGradient(m,v,0,m,v,13);x.addColorStop(0,"#25374d96"),x.addColorStop(1,"#27385700"),i.fillStyle=x,i.globalAlpha=g,i.fillRect(m-13,v-13,26,26),i.globalAlpha=1}i.save(),i.globalAlpha=n?.21:.24,i.shadowColor="#25376299",i.shadowBlur=n?6:3,i.drawImage(e.canvas,0,0),i.restore()}function yx(i,e,t,n){let[r,s]=mo(e),[a,o]=mo(oe(e.x+Math.sin(t)*.16,0,e.z+Math.cos(t)*.16));i.save(),i.translate(r,s),i.rotate(Math.atan2(o-s,a-r)),i.scale(Math.hypot(a-r,o-s)*.09,1),i.globalAlpha=n?.74:.54,i.fillStyle="#f3f8ff",i.fillRect(-6,-2,13,5),i.fillStyle="#8ea3c4",i.beginPath(),i.ellipse(0,0,7,2.9,0,0,2*mx),i.fill(),i.fillStyle="#627ca260",i.fillRect(-5,-1.9,3.4,3.8),i.beginPath(),i.ellipse(2,-.5,4,2,0,0,2*mx),i.fill(),i.fillStyle="#eff2ff73";for(let l=-4;l<5;l+=2.5)i.fillRect(l,-1.9,.65,3.8);i.restore()}function XS(i,e){for(let t=0;t<12;t++){let n=t/11,r=t%2?1:-1,s=md(117+161*n+r*3+e()*2,136+115*n-r*2.7+e()*3);yx(i,s,.84+r*.126,!1)}}function jS(i,e,t){let[n,r]=mo(e);function s(a,o,l,c){for(let h=-c*2;h<c*2;h++)for(let u=-l*2;u<l*2;u++){let d=Math.hypot(u/l,h/c)+.31*(t()-.5)+.08*Math.sin(h*1.8+u),p=ne((1.16-d)*2.75)*(.67+.32*t());p>0&&(i.fillStyle=t()<.43?"#af0f26":"#960f26",i.globalAlpha=p,i.fillRect(Math.round(a+u),Math.round(o+h),1,1))}}s(n+20,r+9,10,5.6),s(n+36,r+15,3,2.1),s(n+31,r+11,1,.9),i.globalAlpha=1}var En=md(308,261);function ta(i){let e=ne(i.x,En.x-.61,En.x+.64);return Math.hypot(e-i.x,En.z-i.z)}function qS(i){i.z=ne(i.z,-1.85,2.66);let e=3.13-.15*i.z;i.x=ne(i.x,-e,e);let t=i.z+.74*i.x+1.7;t<0&&(i.x-=t*.47,i.z-=t*.65);let n=ne(i.x,En.x-.61,En.x+.64),r=ta(i);r<.56&&(i.x=n+(i.x-n)*.56/(r||1),i.z=En.z+(r?(i.z-En.z)*.56/r:.56))}function YS(i,e){let{body:t,upper:n,limbs:r,skullMesh:s}=i,a=xt(ne(e*1.25)),o=xt(ne((e-.22)*1.28));t.position.y-=.41*a,n.rotation.x+=.83*a,n.rotation.y-=.12*a,s.rotation.x+=.18*a;for(let{s:l,hip:c,knee:h,ankle:u,arm:d,fore:p}of r){let f=l<0;c.rotation.x-=(f?1.46:.41)*a,h.rotation.x+=(f?1.56:1.85)*a,u.rotation.x-=(f?.1:.44)*a,d.rotation.x-=(f?1.19:.44)*o,d.rotation.z+=l*.19*o,p.rotation.x-=(f?.03:.64)*o}}function _x(i){let e=i.getContext("2d",{alpha:!1}),t=u0(),n=u0(),r=u0(),s=GS(),a=new Se.Scene,o=co(a,!1),l=co(a,!0,!1);o.shadow.visible=l.shadow.visible=!1,WS(l,En),l.tone=.7;let c=md(166,176),h=oe(),u=2.45,d=0,p=null,f=0,g=-1,m=null;o.pose(c,u,0,0),a.updateMatrixWorld();let v=n;xc.naturalWidth||xc.width?v.drawImage(xc,0,0,dn,Tn):(v.fillStyle="#dce4f5",v.fillRect(0,0,dn,Tn));let x=v.getImageData(0,0,dn,Tn),y=x.data,_=new Float32Array(dn*Tn*2),S=new Float32Array(dn*Tn),b={width:dn,height:Tn,pv:d0,frustum:new Se.Frustum().setFromProjectionMatrix(d0),depth:S,rgba:y,post:_,flash:0};for(let O=0;O<dn*Tn;O++){let H=O%dn,j=O/dn|0,q=oc[(H&3)+(j&3)*4]/16;_[2*O]=31/255,_[2*O+1]=q;let he=s()*5-2;for(let xe=O*4;xe<O*4+3;xe++)y[xe]=Math.floor((y[xe]+he)*31/255+q)*8.226}v.putImageData(x,0,0),XS(v,s),xx(v,t,l,!0),jS(v,oe(0,.13,0).applyMatrix4(l.skullMesh.matrixWorld),s),y.set(v.getImageData(0,0,dn,Tn).data),vx(l,b);let T=S.slice();v.putImageData(x,0,0);let C=c.clone();function N(){if(c.distanceTo(C)<.25)return;let O=-1/0;for(let{ankle:H}of o.limbs){let j=oe(0,0,.051).applyMatrix4(H.matrixWorld),q=j.x*Math.sin(u)+j.z*Math.cos(u);q>O&&(h.copy(j),O=q)}h.y=0,ta(h)>.34&&yx(v,h,u,!0),C.copy(c),fx()}let z=Array.from({length:145},()=>({x:s()*12-6,z:s()*10-5,y:s()*5,seed:s()*7,v:.48+s()*.58}));function L(O){for(let H of z){H.y-=O*H.v,H.x+=O*(.132+Math.sin(H.seed+d*1.25)*.17),H.y<0&&(H.y+=5,H.x=s()*12-6,H.z=s()*10-5);let[j,q]=mo(H);if(j<0||q<0||j>=dn||q>=Tn)continue;let he=H.y>3.25?2:1;e.globalAlpha=ne(H.y*2)*(.39+H.v*.46),e.fillStyle="#fffffd",e.fillRect(j|0,q|0,he,he)}e.globalAlpha=1}let D=()=>ta(c)<1.01&&!m;function G(O,H,j){if(g>=0){g+=O,u=Math.atan2(En.x+.32-c.x,En.z-c.z),o.pose(c,u,0,O),YS(o,ne((g-.15)/1.03));return}if(m){if((!p||c.distanceTo(p)<.064)&&(p=m.shift()),!p){g=0;return}H=j=0}else Math.hypot(H,j)>.08&&(p=null);p&&(H=p.x-c.x,j=p.z-c.z,(Math.hypot(H,j)<.08||ta(p)<.38&&ta(c)<.73)&&(p=null,H=j=0));let q=Math.hypot(H,j);q>.07&&(u=Math.atan2(H,j));let he=c.x,xe=c.z;f+=((q>.07?.91:0)-f)*(1-Math.exp(-O*14));let $=u-o.body.rotation.y,se=f*O*ne(.4+.73*Math.cos($));c.x+=se*Math.sin(u),c.z+=se*Math.cos(u),qS(c);let le=Math.hypot(c.x-he,c.z-xe)/Math.max(.001,O);!m&&le<.02&&se>O*.4&&(p=null);let w=o.pose(c,u,le,O);o.skullMesh.rotation.x+=.17+.19*ne(2-ta(c)),w&&(o.root.updateMatrixWorld(),N())}function J(O,H=0,j=0){d+=O;let q=Math.max(1,Math.ceil(O/.0334));for(let he=0;he<q;he++)G(O/q,H,j);return o.root.updateMatrixWorld(),r.drawImage(v.canvas,0,0),xx(r,t,o),y.set(r.getImageData(0,0,dn,Tn).data),S.set(T),vx(o,b),e.putImageData(x,0,0),L(O),g}return{draw:J,close:D,investigate(){if(!D())return!1;let O=c.z>En.z?1:-1;return p=null,m=[],Math.abs(c.z-En.z)<.55&&m.push(oe(c.x,0,En.z+O*.64)),m.push(oe(En.x+.12,0,En.z+O*.58)),!0},point(O,H){if(m)return;let j=md(O*dn,H*Tn);if(ta(j)<.52&&D())return!0;p=j}}}var Xn=384,si=288,ai=Xn*si,go=Math.PI,Bi=1.72,vo=3.6,ZS=i=>i*i*(3-2*i),an=(i,e,t)=>ZS(ne((i-e)/(t-e))),JS=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function KS(){let i=new Float32Array(ai*2);for(let e=0;e<ai;e++)i[2*e]=31/255,i[2*e+1]=JS[(e&3)+((e/Xn&3)<<2)]/16;return{width:Xn,height:si,post:i,rgba:new Uint8ClampedArray(ai*4),depth:new Float32Array(ai),frustum:new Se.Frustum,pv:new Se.Matrix4,flash:0}}function bx(i,e){e.updateMatrixWorld(),i.pv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.frustum.setFromProjectionMatrix(i.pv),i.depth.fill(0)}function Mx(i,e,t){let n=new Se.PerspectiveCamera(t?21:21.6,Xn/si,.03,2);n.position.set(0,t?.105:.142,.406),e.updateWorldMatrix(!0,!0),n.applyMatrix4(e.matrixWorld),bx(i,n),i.rgba.fill(0);let r=oe(),s=new Se.Matrix3,a=new Se.Matrix4().copy(e.matrixWorld).invert();e.traverseVisible(c=>{if(!c.isMesh)return;let{base:h,normal:u}=c.geometry.attributes,d=h.array.slice();s.getNormalMatrix(new Se.Matrix4().multiplyMatrices(a,c.matrixWorld));for(let p=0;p<u.count;p++){r.fromBufferAttribute(u,p).applyMatrix3(s).normalize();let f=.72+.36*Math.max(0,r.z+r.x*(t?-.36:.36));h.setXYZ(p,f,f,f)}try{Ys(c,i)}finally{h.array.set(d)}});let o=t?[[121,94],[273,93]]:[[94,94],[282,94]],l=new Uint8Array(ai);for(let c=0;c<ai;c++){let h=c*4;l[c]=.24*i.rgba[h]+.65*i.rgba[h+1]+.11*i.rgba[h+2]}for(let[c,h]of o)for(let u=-6;u<=6;u++)for(let d=-6;d<=6;d++){let p=(h+u)*Xn+c+d,f=d*d+1.35*u*u;l[p]=Math.min(255,l[p]+126*Math.exp(-f*.38)+36*Math.exp(-f*.071))}for(let c=0;c<ai;c++)l[c]=an(l[c],t?25:49,t?183:214)*255;return l}function $S(){let i=36413,e=new Float32Array(65536);for(let t=0;t<e.length;t++)i=Math.imul(1664525,i)+1013904223>>>0,e[t]=i/4294967296-.5;return e}function QS(i){let e=new Se.Group,t=lt(128,128,(n,r,s)=>{n.fillStyle="#eeeae4",n.fillRect(0,0,r,s);for(let o=0;o<89;o++){n.strokeStyle=o%3?"#15192418":"#ffffffb5",n.lineWidth=.6,n.beginPath();let l=64+128*i[o],c=64+128*i[o+120];n.moveTo(l,c),n.lineTo(l+i[o+240]*48,c+i[o+360]*19),n.stroke()}let a=n.getImageData(0,0,r,s);for(let o=0;o<r*s;o++)for(let l=0;l<3;l++)a.data[o*4+l]+=i[o]*19;n.putImageData(a,0,0)});for(let n of[!1,!0]){let r=[[.969,0],[.997,.018],[1,.149],[.983,.188],[.947,.21],[.88,.218],[.66,.223],[.41,.227],[.18,.229],[0,.23]],s=new Se.LatheGeometry(r.map(c=>new Se.Vector2(...c)),40),{position:a,uv:o}=s.attributes;for(let c=0;c<a.count;c++)o.setXY(c,.5+.5*a.getX(c),.5+.5*a.getZ(c));let l=Et(e,s,16777215,0,0,0,t);n&&(l.rotation.x=go)}return e}function ew(i,e,t,n,r,s){let a=an(n,.76,2.68),o=go/2+.155+r*(go-.31),l=s?0:-.185+.32*a;e.rotation.set(o,0,l,"ZXY"),e.position.y=s?-.12:-.18+.19*Math.sin(go*a);let c=s?0:.32*Math.sin(go*a);t.position.z=6.72-c-(s?0:.61*a),e.updateMatrixWorld(),bx(i,t);let h=oe(),u=oe(),d=new Se.Matrix3,p=oe(-.65+.91*a,.67,.25+.23*a).normalize(),f=oe(-.36+.62*a,.42,1).normalize();for(let g=0;g<2;g++){let m=e.children[g];d.getNormalMatrix(m.matrixWorld);let{position:v,normal:x,base:y}=m.geometry.attributes;for(let _=0;_<v.count;_++){h.fromBufferAttribute(v,_).applyMatrix4(m.matrixWorld),u.fromBufferAttribute(x,_).applyMatrix3(d).normalize();let S=Math.max(0,u.dot(p)),b=Math.pow(Math.max(0,u.dot(f)),44),T=Math.pow(1-Math.abs(u.z),2)*(.2+.64*S),C=Math.max(0,1-Math.abs(h.x+.46-h.y*.36-.96*a)*4),N=C*C*ne(h.y+.16)*.31,z=(g?.28+.57*S+.112*h.y:.032+.067*S+.035*h.y)+N,L=T+b*(g?.43:.81),D=v.getY(_)<.01?.24:1;y.setXYZ(_,D*(z+L),D*(z*1.025+L*.91),D*(z*1.09+L*.83))}Ys(m,i)}}function tw(i,e){let t=an(i,.73,2.71);return e?t:t+.108*Math.sin(2*go*t)}function nw(i){let e=new Float32Array(ai),t=new Float32Array(ai),n=new Float32Array(ai);for(let r=0,s=0;r<si;r++)for(let a=0;a<Xn;a++,s++){let o=(a-Xn/2)/(si/2),l=(r-si/2)/(si/2),c=o*o+l*l,h=Math.atan2(l,o)*62,u=.78+.12*Math.sin(h*1.7)+.4*i[h*3+2900|0];e[s]=c,n[s]=Math.exp(-c*2.35)*u;let d=l+.315+.025*o;t[s]=Math.exp(-d*d*10)*an(Math.abs(o),1.34,.61)}return{fall:e,eyes:t,halo:n}}function Sx(i,e,t,n){let r=i.getContext("2d",{alpha:!0}),s=r.createImageData(Xn,si),a=s.data,o=KS(),l=$S(),c=QS(l),h=new Se.PerspectiveCamera(43,Xn/si,.05,15),u=[Mx(o,e,!1),Mx(o,t,!0)],{fall:d,eyes:p,halo:f}=nw(l);return g=>{let m=g>=Bi?1:0,v=u[m],x=u[1-m],y=Math.floor(g*(n?8:24)),_=y*8501,S=Math.abs(g-Bi),b=an(S,.29,.035),T=n?0:b,C=n?0:Math.cos(g*8)*.044,N=an(g,.15,.74)*(1-an(g,2.79,vo)),z=an(g,0,.46)*(1-an(g,2.92,vo)),L=an(S,.255,.073),D=an(g,n?.43:.35,.68)*an(g,3.32,2.67)*(1-L),G=an(g,.48,.89)*an(g,2.99,2.49),J=1-.37*G,O=an(g,Bi-.125,Bi+.125),H=1-.47*O,j=.41+.71*O,q=tw(g,n);G>0&&ew(o,c,h,g,q,n);let he=n?1:1.04-.085*an(g,.51,1.84)+.098*an(g,1.84,3.28),xe=n?0:z*(.09+T),$=n?7:21+T*44,se=n?0:Math.round((1+17*T)*Math.sin(g*14));for(let le=0,w=0;le<si;le++){let E=l[le+_&65535],B=l[(le>>3)+_&65535],Y=Math.round((E*3+B*18)*xe),U=!n&&B>.41?T:0,P=le%2===1?.9:1,k=Math.round((le-95)*he+95)*Xn,M=an(Math.abs(le-si*.5)/si,.02,.3);for(let I=0;I<Xn;I++,w++){let V=w*4,F=d[w],W=p[w],ae=l[w+_&65535],re=(ae+.37*E)*$,ie=ne(k+Math.round((I-Xn/2)*he+Xn/2)+Y,0,ai-1),be=v[ie]/255,fe=T?x[ne(ie+se,0,ai-1)]/255:0,we=W*D*(be*188*J+fe*T*68),Ne=f[w]*(34+22*G+28*b),qe=ne(1.24-F*(.61+C+L*.9)),Ee=(1-L*.91*M)*qe,Oe=(we+Ne)*Ee,Ye=(re+U*(32+re))*ne(1.23-F*.44),yt=Oe*H+5+Ye,Ce=Oe*(.45+.39*O)+4+Ye,rt=Oe*j+6+Ye;if(G>0&&o.depth[w]>0){let Ct=o.rgba,Ut=(1-.22*b)*(.97+re*.003);yt+=(Ct[V]*Ut-yt)*G,Ce+=(Ct[V+1]*Ut-Ce)*G,rt+=(Ct[V+2]*Ut-rt)*G}let Ze=o.post[w*2+1];a[V]=Math.floor(yt*P/8+Ze)*8,a[V+1]=Math.floor(Ce*P/8+Ze)*8,a[V+2]=Math.floor(rt*P/8+Ze)*8,a[V+3]=255*(N+(1-N)*z*ne(F*1.24+.06*ae))}}r.putImageData(s,0,0)}}var xd=["……どこかで会ったか？　まあいい。そこに座れよ","一局どうだ。勝ったら、ここを出ていい"],f0=[[0,"昔は俺も、ずいぶん好き勝手やってたよ。仲間も大勢いたしな"],[10,"そのうちの一人が殺されてね。ガキの頃から一緒だったやつだ"],[24,"必ず落とし前をつけさせる。みんなの前でそう約束した。四年経って、あいつが街に戻ったって知らせが来た"],[38,"俺が『あいつだ』って言ったら、みんな一斉に襲いかかってね。……あっという間だったよ"],[51,"……人違いだったんだ。俺たちが殺したのは、何の関係もない人だった"]],gd={ahead:"静かだな。打ちにくい相手だ",corner:"……そこ、空けてたか",pass:"俺は置けない。続けていいよ",retry:"もう一局やるか"},iw=["俺の負けだ","入ってきたときから、誰かに似てると思ってた。……あの人の娘さんか","もう、行っていい"],vd=class{constructor(){this.queue=[],this.index=0,this.led=!1,this.over=!1,this.remember(0)}remember(e){for(;this.index<f0.length&&f0[this.index][0]<=e;)this.queue.push({line:f0[this.index++][1]})}move(e,t,n,r){this.over||(t===1&&n&&this.queue.push({line:gd.corner}),!this.led&&t===-1&&r>0&&(this.led=!0,this.queue.push({line:gd.ahead})),this.remember(e))}pass(){this.over||this.queue.push({line:gd.pass})}finish(e){if(this.over)return;this.over=!0,this.remember(1/0);let t=e?iw:[gd.retry];t.forEach((n,r)=>this.queue.push({line:n,result:r===0,last:r===t.length-1}))}},m0=[["ある日、一人のアウトローが殺された。","仲間たちは犯人を捜したが、すでに行方をくらましていた。","「必ず見つけて、落とし前をつけさせてやる」","そう言った男は、彼らのリーダーだった。"],["仲間の死から四年後。","どうやら、あいつが街に戻ってきたらしい。","男はかつての仲間たちを集め、街中を捜し回った。","「あいつだ。俺たちの仲間に手を出したらどうなるか、わからせてやれ」","男の一言で、仲間たちは一斉に襲いかかった。"],["相手は死亡し、仲間たちは逮捕された。","男は一人、今も国外逃亡を続けている。","殺した相手は、全く無関係の他人だった。","人違いだったのだ。","扉を出ていく女を見つめながら、男はゆっくりと立ち上がった。"]],wx=[["ある日、父が帰ってこなかった。","翌朝、家には知らない大人たちが集まっていた。","誰も、娘に何があったのかを教えてくれなかった。"],["父は殺された。","誰かと間違えられたのだという。","大人になった娘は、事件について調べ始めた。","仲間たちは逮捕されていたが、彼らを指揮した男だけは、今も国外逃亡を続けていた。"],["何年もかけて、娘は男の居場所を突き止めた。","男に会ったら何を聞こう。","何度も、何度も、その日を想像していた。","娘は、父のことを何も聞けなかった。"]];function g0(){let i=Array(64).fill(0);return i[27]=i[36]=-1,i[28]=i[35]=1,i}function yd(i,e){let t=new Map;for(let n=0;n<64;n++)if(!i[n]){let r=[];for(let s=-1;s<=1;s++)for(let a=-1;a<=1;a++){if(a===0&&s===0)continue;let o=n%8+a,l=(n>>3)+s,c=[];for(;o>=0&&o<8&&l>=0&&l<8;){let h=o+l*8;if(i[h]!==-e){i[h]===e&&r.push(...c);break}c.push(h),o+=a,l+=s}}r.length&&t.set(n,r)}return t}function v0(i,e,t,n){let r=i.slice();r[e]=n;for(let s of t)r[s]=n;return r}var na=i=>[i.filter(e=>e===1).length,i.filter(e=>e===-1).length],x0=i=>[0,7,56,63].includes(i);function Tx(i,e,t=0,n=Math.random){let r=-1/0,s;for(let[a,o]of e){let l=a%8===0||a%8===7||a<8||a>=56,c=o.length*.36+(x0(a)?3:l?.75:0)+n()*(5+t*2);t>0&&(c+=yd(v0(i,a,o,-1),1).size*Math.min(1.5,t*.5)),c>r&&(r=c,s=a)}return s}var _d=[-2.16,-1.65,2.16,2.34],y0=[[[-1.1,-.76,1.1,.76],[-.45,-1.26,.45,1.28],[1.38,-2,2.6,-.55],[-2.6,-.8,-1.86,1.59]],[[-1.22,-.38,.46,.58],[-2.6,-2,-1.68,1.32],[.67,-2,2.6,-1.24]],[[-.72,-.67,.72,1.28],[1.57,-2,2.6,1.71],[-2.6,-2,-.78,-1.15]],[[-.65,-.89,.33,.45],[.26,.16,1.12,.88],[-2.6,-2,-1.56,1.09]],[[-.6,-.46,1.17,.54],[-2.6,-2,-.91,-1.18],[1.46,1.53,2.6,3]]],ki=[[],[],[],[],[]];function yc(i,e,t,n,r,s){let a={x:e,z:t,to:n},o={x:r,z:s,to:i};a.other=o,o.other=a,ki[i].push(a),ki[n].push(o)}yc(0,-2.35,2.02,1,2.35,2.02);yc(0,2.35,2.02,2,-2.35,2.02);yc(1,-.49,-1.92,3,-.49,2.57);yc(2,.41,-1.92,4,.41,2.57);yc(3,2.35,-1.16,4,-2.35,1.75);var xo=[null,null,{x:1.49,z:.37,id:"gun",name:"引き出し"},null,{x:1.84,z:1.42,id:"aid",name:"救急箱"}],Ex={x:0,z:2.57},it=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function yo(i){let e=i.other;return{x:e.x*.78,z:e.z<-1.8?-1.32:e.z>2.45?2:e.z}}function gr(i,e,t){return e>=_d[0]&&e<=_d[2]&&t>=_d[1]&&t<=_d[3]&&!y0[i].some(([n,r,s,a])=>e>n&&e<s&&t>r&&t<a)}function vr(i,e,t,n){let r=Math.max(1,Math.ceil(Math.hypot(t,n)/.06));for(let s=0;s<r;s++)gr(i,e.x+t/r,e.z)&&(e.x+=t/r),gr(i,e.x,e.z+n/r)&&(e.z+=n/r)}function es(i,e,t){for(let[n,r,s,a]of y0[i]){let o=0,l=1;for(let[c,h,u,d]of[[e.x,t.x,n,s],[e.z,t.z,r,a]]){if(c===h){(c<=u||c>=d)&&(o=2);continue}let p=(u-c)/(h-c),f=(d-c)/(h-c);o=Math.max(o,Math.min(p,f)),l=Math.min(l,Math.max(p,f))}if(l>o+1e-6)return!1}return!0}var rw=y0.map((i,e)=>i.flatMap(([t,n,r,s])=>[t-.04,r+.04].flatMap(a=>[n-.04,s+.04].map(o=>({x:a,z:o})))).filter(t=>gr(e,t.x,t.z)));function Ax(i,e,t){if(es(i,e,t))return t;let n=[e,...rw[i],t],r=n.length,s=n.map(()=>1/0),a=[],o=[];s[0]=0;for(let l=0;l<r;l++){let c=-1;for(let h=0;h<r;h++)!o[h]&&(c<0||s[h]<s[c])&&(c=h);if(c===r-1)return a[c]||e;o[c]=!0;for(let h=1;h<r;h++){if(o[h])continue;let u=s[c]+it(n[c],n[h]);u<s[h]&&es(i,n[c],n[h])&&(s[h]=u,a[h]=a[c]||n[h])}}return e}var Kt=Math.PI;function S0(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function _o(i,e,t,n,r,s){i.fillStyle=s,i.beginPath(),i.ellipse(e,t,n,r,0,0,2*Kt),i.fill()}function ts(i,e,...t){i.fillStyle=e,i.beginPath();for(let n=0;n<t.length;n+=2)i.lineTo(t[n],t[n+1]);i.fill()}function sw(i,e,t){for(let n=-224;n<294;n+=19)for(let r=-260-t()*138;r<260;){let s=99+Math.floor(t()*119);i.fillStyle=["#a77959","#b88c65","#856450","#906d55"][e],i.fillRect(r,n,s,19),i.fillStyle="rgba(42,28,21,"+t()*.29+")",i.fillRect(r,n,s,19);for(let l=0;l<92;l++)i.fillStyle=t()<.6?"#150b0b32":"#ffdeb332",i.fillRect(r+t()*(s-39),n+t()*18,2+t()*37,t()*1.45);let a=r+t()*s,o=n+4+t()*10;_o(i,a,o,13,2.7,"#4f342733"),_o(i,a,o,5,1.8,"#34191692"),i.strokeStyle="#150e0ebc",i.strokeRect(r,n,s,19),i.fillStyle="#ffdb9a6a",i.fillRect(r+2,n+1,s-2,1);for(let l of[4,14])for(let c of[4,s-4])_o(i,r+c,n+l,1,.85,"#211916");r+=s}}function Rx(i,e,t,n,r,s){i.save(),i.translate(e,t),i.rotate(s),i.fillStyle="#2a1d1b",i.fillRect(-n/2-2,-r/2,n+4,r+3);for(let o=0;o<n;o+=3)i.fillStyle=o%2?"#a58b64":"#694d38",i.fillRect(o-n/2,-r/2-4,1.6,r+8);i.fillStyle="#803831",i.fillRect(-n/2,-r/2,n,r);for(let o of[2,6,15,18])i.strokeStyle=o%2?"#2e3336":"#c79964",i.strokeRect(-n/2+o,-r/2+o,n-o*2,r-o*2);function a(o,l,c,h,u){ts(i,u,o-c,l,o,l-h,o+c,l,o,l+h)}for(let o of[-1,1]){for(let l=-r/2+12;l<r/2-8;l+=12)a((n/2-10)*o,l,4,5,"#be9462");for(let l=-n/2+12;l<n/2-8;l+=12)a(l,(r/2-10)*o,5,4,"#d4b077")}for(let o=-r/2+35;o<r/2-25;o+=28)for(let l=-n/2+32;l<n/2-26;l+=24)a(l,o,11,13,"#582825"),a(l,o,9,11,"#ad7252"),a(l,o,7,8,"#733233"),a(l,o,3,4,"#493436");for(let o of[.78,.7,.63,.56,.42,.29])a(0,0,o*n*.42,o*r*.49,o*100%2?"#754338":"#3a3731");i.fillStyle="#2b181743";for(let o=0;o<r;o+=2)i.fillRect(-n/2,o-r/2,n,1);i.restore()}function aw(i,e,t){let n=e===1,r=n?34:86;for(let s=-6;s<=9;s++)for(let a=-8;a<=8;a++){let o=a*r-17,l=s*r-17;if(i.fillStyle=n?(a+s)%2?"#485d58":"#bab09a":"#797973",i.fillRect(o,l,r,r),i.fillStyle="rgba(40,31,26,"+t()*.3+")",i.fillRect(o,l,r,r),i.strokeStyle="#191716bf",i.strokeRect(o,l,r,r),i.strokeStyle="#ddd7b352",i.strokeRect(o+1.5,l+1.5,r-3,r-3),n){ts(i,"#382d27",o-4,l,o,l-4,o+4,l,o,l+4);for(let c=0;c<6;c++)_o(i,o+t()*r,l+t()*2,1+t()*5,1+t()*2,"#30261f57")}}for(let s=0;s<(n?7:22);s++){let a=t()*470-235,o=t()*445-187;i.beginPath(),i.moveTo(a,o);for(let l=0;l<19;l++)a+=t()*13-5,o+=t()*10-1,i.lineTo(a,o);i.strokeStyle="#1d1b195e",i.stroke()}}var ow=[[[0,0,174,111],[0,-80,49,47],[0,85,49,47],[-232,43,53,222],[200,-112,62,62]],[[-37,10,123,52],[-209,-31,61,296],[151,-171,147,53]],[[0,31,105,156],[210,37,58,239],[-146,-167,92,56]],[[-17,-21,58,58],[66,52,58,58],[-205,-50,62,252],[-12,-180,288,56]],[[27,0,141,61],[-166,-161,120,54],[195,200,60,60]]];function lw(i,e){for(let[t,n,r,s]of ow[e]){let a=[-.59,-.39,.41,.35,-.42][e],o=a*Math.min(r,s),l=Math.abs(o)*1.2;i.save(),i.translate(t,n);for(let h=15;h>0;h-=3)i.fillStyle="#090a0da0",i.globalAlpha=.25,i.fillRect(-r/2-h,-s/2-h,r+2*h,s+2*h);i.globalAlpha=1;let c=Math.sign(o)*r/2;if(ts(i,"#080a0f7f",c,-s/2,c+o,-s/2+l,c+o,s/2+l,-c+o,s/2+l,-c,s/2,c,s/2),e===0&&t===0)for(let h of[-1,1])for(let u of[-1,1]){let d=(r/2-6)*h,p=(s/2-5)*u;ts(i,"#110e11b5",d-5,p,d+5,p,d+o+4,p+l,d+o-4,p+l)}i.restore()}}function cw(i){let e=S0(713+i);return lt(520,505,(t,n,r)=>{t.translate(260,215),i===4||i===1?aw(t,i,e):sw(t,i,e),i||Rx(t,-2,8,222,267,-.025),i===2&&Rx(t,109,39,73,201,.04);for(let o=0;o<95;o++){let l=e()*520-260,c=e()*505-215;for(let h=0;h<8;h++)_o(t,l+e()*24,c+e()*20,2+e()*15,e()*9,i===4?"#140e0b24":"#21140f13")}for(let o=0;o<2400;o++)t.fillStyle=e()<.52?"#1f120c72":"#ffdda549",t.fillRect(e()*520-260,e()*505-215,1+e()*(i===3?9:3),1.4);if(i===4){for(let o of[-137,151]){t.fillStyle="#403c36",t.fillRect(o-18,-96,36,36),t.fillStyle="#171715";for(let l=0;l<7;l++)t.fillRect(o-14,-92+4*l,28,2.8)}t.fillStyle="#b29342";for(let o of[-70,119])for(let l=-45;l<64;l+=18)t.fillRect(o,l,4,11)}if(i===3){t.fillStyle="#a99168";for(let o of[-144,127])t.fillRect(o,-205,4,432);t.fillRect(-143,227,274,4)}lw(t,i);let s=t.getImageData(0,0,n,r),a=s.data;for(let o=0,l=0;o<a.length;o+=4,l++){let v=function(_,S,b){return 1/(1+((_-c)**2+(S-h)**2)/(b*b))},c=l%n-260,h=Math.floor(l/n)-215,u=Math.min(249-Math.abs(c),h+201,277-h),d=.27+.73*ne(u/58),p=Math.sin(c*.073+Math.sin(h*.11)*2)+Math.sin(c*.037+h*.042)+Math.cos(h*.14+c*.064),f=(e()-.5)*.36+.042*p,g=0,m=0;if(i<3){let _=c-[62,138,-139][i]+(h+205)*[.55,.49,-.56][i],S=i?79:65,b=i?180:241,T=ne((S*(i?1:2)-Math.abs(_))/9),C=ne(Math.min(h+106,b-106-h)/12),N=Math.abs(_-Math.round(_/S)*S),z=T*C*(.13+.87*ne((N-2)/5)*ne((Math.abs(h+106-b/2)-3)/6));m=.17+.28*ne((135-h)/310)+z*(1.12+.06*p)}i||(g=1.36*v(167,-68,79)+.54*v(27,24,122)),i===1&&(g=.81*v(-152,-30,106)),i===2&&(g=1.27*v(196,31,86),m+=.47*v(-74,237,81)),i===3&&(g=1.23*v(-91,-116,117),m=.15+.82*v(207,-106,87)),i===4&&(g=1.7*v(117,-166,95),m=.32+.94*v(-94,145,148));let x=.23+f*.35,y=d*(1+f);a[o]*=y*(x+.91*g+.29*m),a[o+1]*=y*(x+g*(i===4?.16:.57)+m*.63),a[o+2]*=y*(x+g*(i===4?.046:.26)+m*.96)}t.putImageData(s,0,0);for(let o of ki[i]){t.save(),t.translate(o.x*100,o.z*100),t.rotate(o.z>2.5?Kt:Math.abs(o.x)>2?-Math.sign(o.x)*Kt/2:0);let l=t.createLinearGradient(0,0,0,54);l.addColorStop(0,"#ffd18a70"),l.addColorStop(1,"#e6aa4300"),ts(t,l,-36,0,36,0,51,54,-51,54),t.restore()}})}function Dx(i,e){St(i,0,.001,.375,5.2,5.05,cw(e),16777215,"out",20,20).rotation.x=-Kt/2,dw(i,e)}function Mo(i,e,t){return lt(i,e,(n,r,s)=>{let a=S0(r+43*s);t(n,r,s);let o=n.getImageData(0,0,r,s),l=o.data;for(let c=0;c<l.length;c+=4){let h=a()<.04?.48:.83+.28*a();for(let u=0;u<3;u++)l[c+u]*=h}n.putImageData(o,0,0)})}var Cx=3618614,bd=12421457,Px=Mo(128,128,(i,e,t)=>{i.fillStyle="#4a687b",i.fillRect(0,0,e,t);for(let n=0;n<128;n+=27)i.fillStyle="#1b28336b",i.fillRect(n,0,9,t),i.fillRect(0,n,e,9),i.fillStyle="#b09978",i.fillRect(n+4,0,1,t),i.fillRect(0,n+4,e,1);for(let n=0;n<128;n++){let r=ne(.42*Math.sin(.3*n)+.23*Math.sin(.62*n)+.13);i.fillStyle="rgba(12,16,30,"+r+")",i.fillRect(n,0,1,t)}}),Md=Mo(112,56,(i,e,t)=>{i.fillStyle="#ccb991",i.fillRect(0,0,e,t),i.fillStyle="#42352a",i.font="bold 19px serif",i.fillText("N° 071",8,22);for(let n=10;n<105;n+=4)i.fillRect(n,32,n%3+1,15);i.fillStyle="#8c3225",i.fillRect(82,5,21,21)}),_0=Mo(152,56,(i,e,t)=>{i.fillStyle="#d5c494",i.fillRect(0,0,e,t),i.fillStyle="#151718",i.fillRect(3,3,e-6,t-6),i.fillStyle="#aa3c22",i.fillRect(7,7,138,25),i.fillStyle="#fbf1c9",i.textAlign="center",i.font="bold 23px sans-serif",i.fillText("DANGER",76,28),i.font="bold 14px sans-serif",i.fillText("HIGH VOLTAGE",76,48)}),hw=Mo(128,24,(i,e,t)=>{i.fillStyle="#cca446",i.fillRect(0,0,e,t);for(let n=-1;n<5;n++)ts(i,"#282825",32*n,0,32*n+16,0,32*n,24,32*n-16,24)});function M0(i,e,t,n,r=!1){let s=Ue(i,e,t,n);e<-2&&(s.rotation.y=Kt/2),Ge(s,[0,.19,-.18],[0,.19,0],.032,.032,Cx);for(let a of[-1,1])_e(s,0,.148*a,0,.109,.065,Cx,a>0?.073:.106);_e(s,0,0,0,.071,.231,r?16729121:16769437,.079,8,void 0,"lit");for(let a of[-.085,-.036,.036,.085])Ge(s,[a,-.13,.075],[a,.13,.075],.008,.008,vt);_e(s,0,.048,0,.118,.014,vt)}function Lx(i,e,t){let n=Mo(64,128,(a,o,l)=>{a.fillStyle="#996957",a.fillRect(0,0,o,l);for(let c=0;c<o;c++)a.fillStyle="rgba(0,0,0,"+(.33+.32*Math.sin(c*.5))+")",a.fillRect(c,0,1,l);for(let c of[111,114,119])a.fillStyle="#c99c71",a.fillRect(0,c,64,2)}),r=St(i,e,1.54,-1.84,.39,1.52,n,16777215,"cloth",12,7),s=r.geometry.attributes.position;for(let a=0;a<s.count;a++){let o=s.getX(a),l=s.getY(a),c=1-.59*Math.exp(-((l+.31)**2)/.1);s.setXYZ(a,c*o+t*(1-c)*.24,l+.021*Math.cos(o*40),.047*Math.sin(o*47)+.1*l*l)}r.geometry.computeVertexNormals(),Ge(i,[e+t*.16,1.24,-1.741],[e-.013*t,1.25,-1.75],.02,.02,bd)}function Ix(i,e,t=.012){for(let n=1;n<e.length;n++)Ge(i,e[n-1],e[n],t,t,2499878,ue,"wood",5)}function b0(i,e,t,n,r,s,a,o=0){let l=Et(i,new Se.TorusGeometry(r,s,5,14),a,e,t,n,ue);return l.rotation.x=o,l}function uw(i){_e(i,2.1,.951,.39,.116,.055,vt),_e(i,2.1,1.08,.39,.04,.23,bd,.019),_e(i,2.1,1.248,.39,.167,.221,16760681,.094,10,ue,"lit");for(let[e,t]of[[1.14,.17],[1.35,.105]])_e(i,2.1,e,.39,t,.019,8668969);_e(i,2.1,1.362,.39,.027,.044,bd)}function dw(i,e){if(e===0){for(let n of[.27,.56,.75])b0(i,2,n,-1.13,.344,.015,7827812,Kt/2);Ge(i,[1.93,.51,-.82],[2.094,.51,-.782],.021,.021,bd);for(let n=0;n<5;n++){let r=2.08+.12*(n%3),s=.08+.13*(n>2),a=-.64;Ge(i,[r,s,a-.25],[r,s,a+.07],.071,.071,7684909),_e(i,r,s,a+.074,.06,.009,13211749).rotation.x=Kt/2}let t=lt(380,62,(n,r,s)=>{let a=S0(435);for(let o=0;o<380;o++){let l=4+5*a()+5*Math.sin(o*.086)+Math.pow(Math.cos(o*Kt/95),18)*43*a();n.fillStyle=a()>.42?"#c1d3d4":"#a3b3af",n.fillRect(o,s-l,1,l),a()<.46&&n.fillRect(o,s-l-a()*16,1,2)}});St(i,.62,1.054,-2.121,2.63,.39,t,16777215,"out",12,2),Lx(i,1.889,1),Ge(i,[-.78,2.32,-1.84],[2.08,2.32,-1.84],.022,.022,vt);for(let n=0;n<3;n++){let r=-.502+n*.11;_e(i,r,.983,-1.872,.039,.084,5786681),_e(i,r,1.041,-1.872,.027,.033,12298617)}}if(e===1){M0(i,-2.16,1.66,-.51);let t=Ue(i,-2.29,0,.49);t.rotation.y=Kt/2,Ie(t,0,1.97,0,1.45,.078,.31),Ge(t,[-.69,1.89,.17],[.69,1.89,.17],.019,.019,vt);for(let n=0;n<4;n++){let r=-.561+n*.368;Ge(t,[r,1.89,.176],[r,1.48,.176],.022,.022,7430993),_e(t,r,1.47,.19,.147,.067,6644829,.149,12).rotation.x=Kt/2,_e(t,r,1.47,.224,.12,.009,3421748,.12,12).rotation.x=Kt/2,_e(t,r,2.12,.04,.087,.23,n%2?9476216:12297601),_e(t,r,2.235,.04,.089,.047,vt)}for(let n=0;n<3;n++){let r=[-1.45,-.708,.776][n];_e(i,-2.1,1.043,r,.207,.029,10525325,.13,10),_e(i,-2.1,1.084,r,.039,.057,vt),Ge(i,[-2.1,.99,r],[-1.75,1.03,r+.08],.028,.02,2369574)}Fe(i,1.51,.812,-1.71,1.52,.038,.57,11184288,ue),Fe(i,1.51,.835,-1.67,.71,.014,.386,2702653,ue);for(let n of[[[1.51,.83,-1.9],[1.51,1.15,-1.9]],[[1.51,1.15,-1.9],[1.51,1.15,-1.69]],[[1.51,1.15,-1.69],[1.51,1.11,-1.69]]])Ge(i,...n,.022,.022,vt,ue,"alloy");for(let n=0;n<2;n++)_e(i,.88+n*.16,.92,-1.71,.072,.18,13418908)}if(e===2){uw(i);for(let s of[-1,1])Lx(i,-1.39+s*.713,s);Ge(i,[-2.29,2.304,-1.836],[-.5,2.304,-1.836],.018,.018,vt);let t=St(i,0,.679,.68,1.27,1.18,Px,13424857,"cloth",20,16);t.rotation.x=-Kt/2;let n=t.geometry.attributes.position;for(let s=0;s<n.count;s++){let a=n.getX(s),o=n.getY(s),l=Math.max(0,Math.abs(a)-.503,-o-.41);n.setXYZ(s,ne(a,-.535,.535),Math.max(-.44,o)+a*.047,.014*Math.sin(a*20+o*6)+.011*Math.cos(a*38-o*3)-l*1.53)}t.geometry.computeVertexNormals(),Fe(i,0,.706,.113,1.041,.061,.14,10921113,Px,"cloth").rotation.y=.04;for(let s=0;s<4;s++)Fe(i,-1.22,.79+s*.012,-1.64,.269,.006,.29,13219734,ue).rotation.y=s*.11;let r=Ue(i,2.323,1.73,.01);r.rotation.y=-Kt/2,Ie(r,0,0,0,.88,.71,.074),St(r,0,0,.04,.78,.61,pw,14076334)}if(e===3){M0(i,-1.01,1.46,-1.38),Ix(i,[[-2.26,2.53,-1.72],[-1.92,2.17,-1.63],[-1.48,2.09,-1.55],[-1.01,2.25,-1.38],[-1.01,1.66,-1.38]]);for(let t=0;t<4;t++){St(i,-1.22+.76*t,.24+.56*(2-t%3),-1.488,.212,.105,Md,16777215);let n=St(i,-2.05,.321,-1.44+t*.636,.24,.12,Md);n.rotation.y=Kt/2,n.position.x=-1.713}St(i,-.17,.883,.114,.26,.13,Md),St(i,.66,.597,.523,.23,.115,Md).rotation.x=-Kt/2;for(let t=0;t<3;t++)_e(i,-2.02,.78,.12+t*.226,.111,.32,11357490),_e(i,-2.02,.94,.12+t*.226,.115,.025,vt);for(let t=0;t<4;t++)b0(i,-2.04,.671,-.74,.218+.02*t,.019,3749426,Kt/2+t*.04)}if(e===4){M0(i,1.17,1.33,-1.78,!0);for(let n=0;n<3;n++){let r=-1.18+n*.215;_e(i,r,1.41,-1.88,.064,2.82,n===1?9002050:6581097);for(let s of[.61,1.35,2.16])_e(i,r,s,-1.88,.082,.076,8943206)}b0(i,-.956,1.23,-1.672,.193,.027,11417127);for(let n of[0,Kt/2])Fe(i,-.956,1.23,-1.672,.04,.38,.037,9511959).rotation.z=n;Ix(i,[[2.275,2.58,-1.91],[2.06,2.06,-1.88],[1.61,1.982,-1.83],[1.17,1.921,-1.78],[1.17,1.51,-1.78]],.023);for(let n of[-1.96,-1.34])_e(i,n,.94,-1.61,.273,.03,7558470),_e(i,n+.14,.966,-1.63,.05,.027,vt),St(i,n,.641,-1.33,.25,.101,_0);St(i,.52,.704,.066,.75,.132,hw).rotation.x=-Kt/2,St(i,-.19,.416,.302,.347,.156,_0);for(let n of[-.158,.274])Ge(i,[-.35,.73,n],[.9,.73,n],.018,.018,vt);let t=Ue(i,2.24,1.21,-.19);t.rotation.y=-Kt/2,Fe(t,0,0,0,.92,1.22,.23,7964542,ue),St(t,0,.28,.122,.67,.23,_0);for(let n=0;n<5;n++)Fe(t,-.312+n*.156,-.211,.133,.11,.313,.082,3488824),Fe(t,-.312+n*.156,-.116,.19,.088,.089,.112,n?vt:14704184)}}var pw=Mo(112,84,(i,e,t)=>{i.fillStyle="#b79c76",i.fillRect(0,0,e,t),_o(i,74,29,10,10,"#ead292"),ts(i,"#645748",0,32,15,17,52,48,65,39,71,44,101,15,112,22,112,84,0,84),ts(i,"#242e2d",0,49,20,33,48,59,68,54,88,63,112,42,112,84,0,84)});var fw=Tt.children.filter(i=>i!==Be),Mc=[Be],Td=[],bo=Math.PI,mw=Be.children.filter(i=>i.userData.roof||i.position.z>=2.58||i.position.y>1.84&&i.position.x>1.96&&i.position.z<-.9),Ux=5462874,w0=11637106,Sd=lt(112,56,(i,e,t)=>{i.fillStyle="#92958e",i.fillRect(0,0,e,t),wi(i,e,t,79),i.strokeStyle="#504b43",i.strokeRect(0,0,e,t)}),So;function wd(i,e,t,n,r,s,a,o=!1){Ie(i,e,t,n,r,s,a,w0);for(let l=0;l<3;l++){let c=t+(l-1)*s/3,h=i;if(o&&l===2){h=So=Ue(i),So.userData.foreground=!0,Fe(h,e,.65,n,r-.082,.032,a-.04,7886663,$s[3]),Fe(h,e,.669,n,r-.11,.008,a-.065,3816759,ue,"cloth");for(let u of[-1,1])Ie(h,e+u*(r/2-.052),.706,n,.025,.142,a-.022,w0)}Fe(h,e,c,n+a/2,r-.045,s/3-.022,.032,8941652,$s[1]),Fe(h,e,c,n+a/2+.04,.16,.031,.06,15315564,ue)}}function Nx(i,e,t,n,r){_e(i,e,t+.104,n,.065,.208,r),_e(i,e,t+.24,n,.065,.07,r,.022),_e(i,e,t+.302,n,.022,.06,r),_e(i,e,t+.119,n,.067,.07,14602671)}function _c(i,e,t,n,r){Ie(i,e,t+r/2,n,r,r,r,w0);for(let s of[-1,1])Ie(i,e,t+r*(.5+s*.4),n,r+.04,.073,r+.04,7956831),Ie(i,e+s*.38*r,t+r/2,n,.06,r+.02,r+.03,11705461)}for(let i=1;i<=4;i++){let e=Ue(Tt);e.visible=!1,Mc.push(e);for(let t=0;t<23;t++){let n=-2.04+t*.219;Ie(e,0,2.93,n,5.2,.1,.22).userData.roof=!0}for(let t=0;t<14;t++){let n=.105+t*.21;for(let r=0;r<4;r++){let s=Ue(e,0,n,.34);if(s.rotation.y=r*bo/2,r===2&&(s.userData.roof=!0),i===4)for(let a=0;a<8;a++)Fe(s,(a-3.5)*.654,0,-2.46,.65,.209,.15,12436685,Sd);else Ie(s,0,0,-2.46,5.2,.209,.15,i===2?9994356:11117971)}}for(let t of[-2.36,2.36])for(let n of[-1.93,2.6])Ie(e,t,1.44,n,.18,2.88,.18);if(i<3){let t=Ue(e,i===1?1.38:-1.39,1.65,-2);St(t,0,0,.02,1.59,1.13,fc,12376042,"out");for(let n of[-.8,0,.8])Ie(t,n,0,.045,.08,1.26,.1);for(let n of[-.57,0,.57])Ie(t,0,n,.049,1.67,.065,.11)}if(i===1){for(let t=0;t<4;t++){let n=Ue(e,-2.1,0,-1.45+t*.742);if(n.rotation.y=bo/2,wd(n,0,.43,0,.73,.84,.52),Fe(n,0,.88,0,.753,.08,.55,14340526,Sd),t===2)for(let r=-1;r<=1;r++)Nx(n,.18*r,.93,0,8952192);else _e(n,0,.975,0,.195,.104,Ux)}wd(e,1.51,.401,-1.71,1.48,.8,.52),Ie(e,-.37,.4,.1,1.21,.78,.48),Fe(e,-.37,.8,.1,1.3,.08,.55,13158850,Sd);for(let t=0;t<4;t++)_e(e,-.69,.85+.023*t,.143,.156,.026,14867391,.178);for(let t=0;t<3;t++)Nx(e,-.18+.131*t,.84,.13,4610116)}if(i===2){Ie(e,0,.21,.3,1,.4,1.55),Ie(e,0,.51,-.45,1.11,.89,.09),Fe(e,0,.466,.31,1.02,.21,1.49,15656138,ue,"cloth"),Fe(e,0,.581,-.162,.74,.133,.34,15653822,ue,"cloth").rotation.y=.13,Fe(e,0,.555,.596,1.044,.181,.99,5401973,ue,"cloth");for(let r=0;r<4;r++)Fe(e,0,.65,.85-r*.055,1.05,.013,.021,11904377);let t=Ue(e,2.1,0,.37);t.rotation.y=-bo/2;for(let r=-1;r<=1;r++)wd(t,r*.79,.46,0,.78,.92,.54,r===0);let n=Ue(e,.45,1.59,2.64);n.rotation.y=bo,n.userData.roof=!0,St(n,0,0,.01,1.83,1.36,fc,9676471,"out");for(let r of[-.92,0,.92])Ie(n,r,0,.06,.064,1.46,.088,7559498);for(let r of[-.68,.235,.68])Ie(n,0,r,.055,1.88,.066,.096,7890001);Ie(n,0,-.71,.099,1.98,.085,.18,7559498);for(let r=0;r<2;r++)Fe(t,.76,.965+.087*r,0,.5,.083,.35,r?6383451:9074533,ue,"cloth").rotation.y=.09-r*.14;_e(t,-.78,.994,.09,.071,.14,12828086,.077,10,ue),_e(t,-.78,1.067,.09,.066,.008,2499108),Et(t,new Se.TorusGeometry(.044,.011,5,9),12828086,-.704,1.01,.09,ue),wd(e,-1.46,.365,-1.67,.92,.73,.56);for(let r=0;r<5;r++)Fe(e,-1.53,.76+.055*r,-1.64,.39,.05,.31,8738117,ue).rotation.y=r*.12}if(i===3){for(let t of[-.17,.66]){let n=t<0?-.206:.523;_c(e,t,0,n,.58),t<0&&_c(e,t,.58,n,.55)}for(let t=0;t<4;t++)_c(e,-2.05,0,-1.45+t*.636,.61);for(let t=0;t<4;t++)for(let n=0;n<3-t%3;n++)_c(e,-1.26+t*.76,n*.56,-1.8,.56)}if(i===4){for(let t=-1;t<2;t++)for(let n=0;n<4;n++)Ge(e,[t*.16,1.56+n*.13,-1.9],[2.38,1.56+n*.13,-1.9],.043,.043,Ux);for(let t of[-1.96,-1.34]){_e(e,t,.46,-1.61,.273,.92,8802617);for(let n of[.1,.46,.84])_e(e,t,n,-1.61,.286,.05,vt)}Fe(e,.27,.345,0,1.41,.69,.58,5725526,Sd);for(let t=0;t<7;t++)Fe(e,.05+t*.077,.4,.31,.044,.4,.05,2237729);_e(e,-.246,.766,0,.124,.146,12341039),_c(e,1.95,0,2,.58)}if(i===4){let t=Td[i]=Ue(e,1.94,.704,1.95);t.userData.foreground=!0,Fe(t,0,0,0,.39,.21,.255,15655633);for(let n of[.045,.163])Fe(t,0,.11,0,n,.012,.208-n,10944512,ue,"lit")}}for(let i=0;i<5;i++){let e=Mc[i];Dx(e,i);for(let t of ki[i]){let n=Math.abs(t.x)>2.3,r=t.z>2.5,s=Ue(e,n?Math.sign(t.x)*2.34:t.x,0,n?t.z:r?2.62:-1.98);s.rotation.y=n?-Math.sign(t.x)*bo/2:r?bo:0,r&&(s.userData.roof=!0);let a=t.to===4?6449258:10060914;for(let l=-2;l<=2;l++)Fe(s,l*.154,1,0,.154,2,.053,a,$s[l+2&3]);for(let l of[-1,1])Ie(s,.406*l,1.036,0,.078,2.072,.16);Ie(s,0,2.04,0,.91,.09,.17),bt(s,.273,1,.057,.046,.048,.042,16236133,ue,"alloy");let o=Fe(e,s.position.x,.018,s.position.z,.76,.027,.114,16765828,ue,"lit");o.rotation.y=s.rotation.y,o.translateZ(.065)}}function ia(i,e=!1){Mc.forEach((t,n)=>t.visible=n===i),fw.forEach(t=>t.visible=!e&&i===0);for(let t of mw)t.visible=!e;for(let t of Mc[i].children)t.userData.roof&&(t.visible=!e);if(Qv(e),sn.visible=!e,tt.hunt=e,tt.area=i,tt.power=[1,.82,.91,.92,.94][i],e){let t=[[.49,7.21,5.64],[-.8,6.93,6.06],[.81,7.03,5.98],[-.66,7.66,5.21],[.76,6.58,6.45]];ge.position.set(...t[i]),ge.lookAt(0,.48,.57),ge.fov=37,ge.updateProjectionMatrix()}}function Ox(i){for(let e of Mc[i].children)(e.position.z>=2.58||e.userData.roof&&e.isGroup)&&(e.visible=!0)}function zx(i){Td[i]&&(Td[i].visible=!1)}function Fx(){So.position.z=0,Td.forEach(i=>i.visible=!0)}var gw=lt(64,16,(i,e,t)=>{i.fillStyle="#cdceca",i.fillRect(0,0,e,t),wi(i,e,t,43),i.fillStyle="#ffffe980";for(let n of[1,14,21,46])i.fillRect(n,2,6,1)}),vw=6845568,Bx=10920343,ns=3159612,Xt=Ue(Tt),Vi=Ue(Xt);Xt.visible=!1;function An(i,e,t,n,r,s,a=vw){return Fe(Xt,i,e,t,n,r,s,a,gw,"alloy")}An(0,.016,-.029,.04,.032,.205);An(0,.034,-.029,.031,.006,.199,8423828);An(0,-.006,-.023,.039,.017,.162,ns);An(0,.008,.074,.03,.024,.009,ns);An(0,.041,.055,.041,.007,.014,ns);for(let i of[-1,1]){An(i*.014,.045,.058,.011,.01,.013,ns),An(i*.014,.045,.065,.004,.004,.002,15590853),An(i*.018,.032,-.028,.004,.005,.197,Bx).rotation.z=i*.65;for(let e=0;e<7;e++)An(i*.0205,.014,.018+e*.006,.002,.024,.003,ns).rotation.x=.18}An(0,.042,-.116,.005,.011,.012,9472115);An(0,-.063,.042,.036,.114,.052,4800053).rotation.x=-.21;An(0,-.117,.053,.04,.013,.059,ns).rotation.x=-.21;An(0,-.047,-.006,.011,.006,.057,ns);An(0,-.031,-.031,.011,.036,.006,ns).rotation.x=.19;An(0,-.026,-.005,.007,.024,.005,Bx).rotation.x=.28;var Ed=14263169,kx=11893334;Ge(Vi,[.071,-.102,.155],[.176,-.199,.36],.053,.073,2894640,ue,"cloth",8);Ge(Vi,[.056,-.09,.123],[.081,-.112,.166],.049,.053,4671049,ue,"cloth",8);Ge(Vi,[.068,-.096,.142],[.033,-.07,.074],.045,.046,kx,ue,"skin",8);bt(Vi,.03,-.063,.066,.037,.05,.044,Ed,ue,"skin");for(let i=0;i<4;i++){let e=-.031-i*.021,t=i?.036+i*.004:.015;Ge(Vi,[.046,e,.064],[.038,e,t-.026],.013,.012,Ed,ue,"skin",7),Ge(Vi,[.038,e,t-.026],[-.009,e,t-.023],.012,.011,kx,ue,"skin",7)}Ge(Vi,[.028,-.06,.096],[-.025,-.025,.058],.024,.016,Ed,ue,"skin",8);Ge(Vi,[-.025,-.025,.058],[-.027,-.019,.021],.016,.013,Ed,ue,"skin",7);var Vx=new Se.Quaternion().setFromEuler(new Se.Euler(0,.26,Math.PI/2,"YXZ")),T0=new Se.Quaternion,xw=new Se.Euler;function Hx(i,e,t,n,r,s){Xt.parent!==Tt&&Tt.add(Xt),Xt.scale.setScalar(1),bc.visible=!1,Xt.visible=e>.08&&n<1,Vi.visible=t>.25;let a=oe(.093+.002*Math.sin(s*4.7),-.098-.245*n+.032*r+.003*Math.cos(s*3),-.421+.037*r);a.applyQuaternion(i.quaternion).add(i.position),Xt.position.set(2.112-.425*e,.698,.371).lerp(a,t),Xt.position.y+=.13*Math.sin(t*Math.PI),T0.setFromEuler(xw.set(.117-.65*n+.43*r,.213+.009*Math.cos(s*1.76),-.043-.13*n+.009*Math.sin(s*3.1),"YXZ")),T0.premultiply(i.quaternion),Xt.quaternion.copy(Vx).slerp(T0,t)}function Sc(){Xt.visible=!1}function Gx(i,e,t,n,r=null,s=1){if(!e&&(!r||r.position.z<.06)){Sc();return}let a=i.limbs[0].fore;Xt.parent!==a&&a.add(Xt),Vi.visible=!1,Xt.visible=!0,Xt.position.set(-.009,-.32,.055),a.getWorldQuaternion(Xt.quaternion).invert();let o=i.body.rotation.y+Math.PI,l=n;if(E0.setFromEuler(yw.set(-1.13*(1-l)+t*.32,o,-.04,"YXZ")),r){let c=r.localToWorld(oe(.033,.703,.096));c.y+=.102*Math.sin(s*Math.PI),Xt.position.lerp(a.worldToLocal(c),1-s),E0.slerp(Vx,1-s)}Xt.quaternion.multiply(E0),Xt.scale.setScalar(1.25),bc.visible=t>0,bc.scale.setScalar(.65+.7*t)}var E0=new Se.Quaternion,yw=new Se.Euler,bc=Ue(Xt,0,.012,-.146);for(let i of[0,Math.PI/2]){let e=Et(bc,new Se.OctahedronGeometry(1),16772269,0,0,-.04,void 0,"lit");e.scale.set(.081,.012,.11),e.rotation.z=i+.38}bc.visible=!1;var ct=i=>document.getElementById(i),ss=Ue(Tt);ss.visible=!1;ss.userData.dynamic="hunt";var zd,ra,sa,me,Ae,Io,ht,jt,$t,br,la,oi,_r,li,Pc,Co,Ec,Cd,A0,is,Po,Qx,rs,Eo,ca,Pd,Ld,Tc,Id,Ac,qn,Ad,jn,ey,Rc=2,ty=.92/1.59,Ao,xr=.64,Wx=.17,P0=1.06,Xx=.73,_w=2.25,Hi,R0,Mw={x:.53,z:.04},Mr=(i,e)=>Math.atan2(e.x-i.x,e.z-i.z),ny=i=>Math.atan2(Math.sin(i),Math.cos(i)),ci=()=>Ae.room===ht;function jx(i){let e=i.x-Ae.x,t=i.z-Ae.z,n=Math.sin(Ae.a),r=Math.cos(Ae.a),s=e*n+t*r,a=e*r-t*n;return s>.04&&s<1.19&&Math.abs(a)<.42}var Dd=Et(ss,new Se.ConeGeometry(.064,.151,4),16770477,0,0,0,void 0,"lit");Dd.rotation.x=Math.PI;var wo=ct("health"),bw=ct("stamina"),qx=ct("energy"),Rd,Yx,To,C0,iy,ry=.88,Zx=.19,L0=.23,Ro,yr,Rn,Dt,Lc,Bt,ha,aa,Ic,Ud,Lo,Cc,as,Gi=()=>Io.has("gun"),Dc=()=>Po||qn>0||Rn>0||as>0,Nd=()=>ci()&&es(ht,me,Ae);function I0(){ct("mag").hidden=!Gi(),ct("aim").disabled=!Gi(),ct("aimLabel").textContent=Gi()?yr?Dt?"離す":"構える":"弾切れ":"構える",ct("aim").classList.toggle("pressed",!!Dt),ct("stock").textContent=yr;for(let i=0;i<6;i++)ct("shells").children[i].classList.toggle("full",i<yr);ct("mission").textContent=Gi()?yr?"△を押して構え、離すと発砲。":"弾が尽きた。隙を見てパンチを繰り出せ。":"拳銃を探せ。"}function Uc(){Dt&&(Dt=0,Lc=!1,I0())}function sy(){return Dc()||br>0||!Gi()||Dt||Bt>0||ha>0?!1:yr?(Dt=.001,Lc=!1,li=Math.min(li,.47),I0(),!0):(fd(),oa("……弾がない。",1),!1)}function ay(){Dt&&(Lc=!0)}function Fd(){Dc()||br>0||Dt||ha>0||(Bt=.001,ha=.66,li=Math.min(li,.47),ci()&&it(me,Ae)<1.5&&(me.a=Mr(me,Ae)),a0())}function Jx(i){if(!Nd()||!i&&it(me,Ae)>ry)return!1;Ro--,Cc=.32,Ud=jt,oi=0,_r=0,Hi=0,Ic=i?1.01-xr:.41,i||ux();let e=Mr(me,Ae),t=i?.124:.29;return vr(ht,Ae,t*Math.sin(e),t*Math.cos(e)),Ro===1&&(as=.001),!0}function Sw(i){if(Rn>0){let e=Rn;Rn=Math.max(0,Rn-i),So.position.z=.37*xt(ne((.64-Rn)/.33)),e>.19&&Rn<=.19&&hx(),Rn||(Io.add("gun"),yr=6,jn=null,Od(!1),oa("拳銃を手に入れた。",1.4),li=Math.max(li,.86));return}if(Bt>0){let e=Bt;Bt+=i,e<Zx&&Bt>=Zx&&Jx(!1),Bt>=.53&&(Bt=0)}Dt&&(Dt+=i,ci()&&(me.a=Mr(me,Ae)),Lc&&Dt>=L0&&(yr--,aa=.36,ha=.67,Lo=.165,pd(),Uc(),Jx(!0)||oa("……外した。",.8)))}function ww(){let i=ct("rivalHP");i.setAttribute("aria-valuenow",Ro),i.style.setProperty("--tail",ne(1-(jt-Ud)/.44));for(let r=0;r<5;r++)i.children[r].classList.toggle("full",r<Ro),i.children[r].classList.toggle("lost",r===Ro&&jt-Ud<.44);let e=Dc()||br>0||ha>0;ct("punch").classList.toggle("pressed",Bt>0),ct("punch").classList.toggle("inReach",!e&&!Dt&&Nd()&&it(me,Ae)<=ry),ct("punch").classList.toggle("recovering",!Bt&&(e||!!Dt)),ct("aim").classList.toggle("recovering",Gi()&&e);let t=ct("lock");t.hidden=!(ci()&&(Dt||Cc>0)),t.hidden||(oy(t,Ae,1.13),t.style.scale=Cc>0?1:1.3-.3*xt(ne(Dt/L0)),t.classList.toggle("blocked",!Nd()));let n=ct("hitFlash");if(n.style.opacity=ne(Lo/.17),Lo>0){let r=oe(me.x+.62*Math.sin(me.a),1.3,me.z+.62*Math.cos(me.a)).project(ge);n.style.setProperty("--x",50+r.x*50+"%"),n.style.setProperty("--y",50-r.y*50+"%")}}function oa(i,e=2,t=null){Ad=t,ct("notice").textContent=i,Qx=jt+e}function oy(i,e,t){let n=oe(e.x,t,e.z).project(ge);i.style.left=50+n.x*50+"%",i.style.top=50-n.y*50+"%"}function Od(i=!0){uc(),ia(ht,!0),ge.updateMatrixWorld();let e=xo[ht],t=ct("glint");t.hidden=!e||Io.has(e.id),t.hidden||oy(t,e,1.03),I0(),i&&(ct("roomFade").style.opacity=1,Co=.24,jn=null)}function Tw(){if(Rd!==$t){To=$t<Rd?wo.children[$t]:null,Yx=jt,Rd=$t,wo.setAttribute("aria-valuenow",$t);for(let n=0;n<Rc;n++){let r=wo.children[n];r.classList.toggle("full",n<$t),r.classList.toggle("lost",r===To)}ct("life").textContent=["停止","危険","正常"][$t],ct("vitals").classList.toggle("critical",$t<=1)}let i=jt-Yx;if(To&&i<.66){let n=1-xt(ne((i-.16)/.5));wo.style.setProperty("--remnant",Math.ceil(n*24)/24),wo.style.setProperty("--glow",n)}else To&&(To.classList.remove("lost"),To=null);let e=$t===1?.5+.5*Math.cos(i*2*Math.PI/ty):0;$t===1&&wo.style.setProperty("--pulse",.62+.38*e),ct("hurt").style.opacity=Math.max(Pc,qn?.56:$t===1?.18+.1*e:0),ct("roomFade").style.opacity=Math.max(ne(Co*4),xt(ne((qn-.69)/.45)),xt(ne((as-.094)/.19)));let t=Math.round(is*100);t!==C0&&(C0=t,bw.setAttribute("aria-valuenow",t),qx.style.transform="scaleX("+t/100+")"),qx.classList.toggle("spent",Tc)}function wc(){if(Tw(),ww(),jt>Qx&&(ct("notice").textContent="",Ad=null),Po)return;let i=Dc()||Dt||Bt?null:ly();i&&(jn=i,ey=jt),ct("act").hidden=!i,ct("act").textContent=i&&Ad===i?ct("notice").textContent:i?.id==="gun"?"引き出しを開ける":i?.id==="aid"?"救急箱を使う":i?"開ける":"",ct("confirmLabel").textContent=i?"決定":"調べる",ct("notice").hidden=!!i&&Ad===i}function ly(){if(xo[ht]&&!Io.has(xo[ht].id)&&it(me,xo[ht])<.89)return xo[ht];let i=ki[ht].find(e=>it(me,e)<.93);if(i)return i;if(jn&&it(me,jn)<1.075)return jn}function cy(i){let e=ci(),t=xt(ne((qn-.08)/.65));Dd.visible=!qn,Dd.position.set(me.x,1.95+.04*Math.sin(jt*5),me.z);let n=e&&!Bt&&!Dt&&me.speed<1?ny(Mr(me,Ae)-me.a)*ne(3-it(me,Ae)):0,r=ne(Bt/.12),s=1-xt(ne((Bt-.23)/.3)),a=xt(ne((Bt-.081)/.109))*(1-xt(ne((Bt-.205)/.221))),o=Dt?xt(ne(Dt/L0)):xt(ne(aa/.29)),l=ra.pose(me,me.a,me.speed,i,{stagger:xt(ne(br/.32)),wound:(Rc-Math.max($t,1))*.66,collapse:t,punch:a,guard:r*s*(1-a),draw:o,kick:ne(aa/.36),glance:n,reach:Rn?.52*Math.sin(Math.PI*Rn/.64):Math.sin(Math.PI*ne(Ac/.43)),backwards:me.back,snap:Pd});Gx(ra,Gi()&&!Bt,ne(Lo/.165),o,Rn>0?So:null,xt(ne(1-Rn/.24))),l&&!qn&&dd(!1),sa.root.visible=e;let c=oi>0?xr-oi:_r>0?xr+P0-_r:0,h=1-xt(ne((c-xr-.24)/.65)),u=sa.pose(Ae,Ae.a,Ae.speed,i,{stagger:xt(ne(Ic/.27)),load:xt(ne(c/.41))*h,cut:xt(ne((c-xr+.21)/.21))*h,follow:xt(ne((c-xr)/.21))*h,returning:c>xr+.24,snap:Ld});tt.sweep=e&&oi>0?ne((c-.095)/.56):0,Ec&&ht===0&&(tt.power=.065),zd(ra,sa),Pd=Ld=!1,u&&e&&dd(!0),wc()}function D0(){return ra||(ra=co(ss,!1),sa=co(ss,!0),zd=Hv(ss)),sa.skullMesh}function U0(i,e=!1,t=!1){iy=i,D0(),ss.visible=ra.root.visible=!0,Fx(),Sc(),sa.limbs[0].grip.add(We),We.position.set(0,-.135,0),We.rotation.set(0,0,0),We.visible=!0,Ro=5,yr=Rn=Dt=Bt=ha=aa=Ic=Lo=Cc=as=0,Ud=-1,Lc=!1,Pd=Ld=!0,t||po(),ht=0,jt=Ao=0,$t=Rc,is=1,li=2.05,Hi=R0=0,Rd=-1,C0=-1,br=la=oi=_r=Pc=A0=Cd=Id=Ac=qn=Eo=ca=0,rs=[],Ec=Po=Tc=!1,Si.rotation.z=0,me={x:-.69,z:-1.19,a:0,speed:0},Ae={x:-.87,z:2.02,a:Math.PI,speed:0,room:0},e&&(li=1/0,Co=0,jn=null,ht=2,me={x:1.23,z:.57,a:1.57,speed:0},Ae={x:.77,z:2.24,a:2.88,room:2,speed:0}),Io=new Set,Co=0,jn=null,Od(!e&&!t),oa(e?"……ここの引き出しだ。":"……寝室だ。引き出しに拳銃がある。",4.7),cy(0)}function N0(){if(Dc()||Dt||Bt||Co>0)return;let i=ly()||(jn&&jt-ey<.16&&it(me,jn)<1.12?jn:null);if(i){if(i.id==="gun"){Rn=.64,me.a=Mr(me,{x:1.72,z:.19}),cx(),jn=null,wc();return}if(i.id==="aid"){if($t===Rc){oa("まだ使わずにおこう。",1.2,i),wc();return}Io.add(i.id),zx(ht),jn=null,Ac=.43,$t=Rc,Pc=0,oa("手当てをした。"),Ti(),Od(!1),wc();return}rs.at(-1)===i.other?rs.pop():rs.push(i),ht=i.to,Hi=0,ci()&&(rs=[],Eo=0),Object.assign(me,yo(i)),me.a=Mr(i.other,me),Pd=!0,Ac=0,ca=.59,Qr(),Od(),ht===2&&!Gi()&&oa("……ベッドの横だ。",2.4),wc()}}function Kx(i,e){Po||(Po=!0,Dd.visible=!1,tt.sweep=0,e||zd(),iy(i,e))}function hy(){ss.visible=!1}function uy(i,e,t,n,r){if(Po||!i)return;if(Ao>0){let l=Math.min(Ao,i);if(Ao-=l,i-=l,!i)return}let s=Math.ceil(i/.02),a=0,o=0;for(let l=0;l<s;l++){let c=i/s;if(Ao>0)break;jt+=c,Lw(c,e,t,n,r),a+=me.speed*c,o+=Ae.speed*c}me.speed=a/i,Ae.speed=o/i,cy(i),as>=.29?Kx("duel",{man:ra,girl:sa,hero:me,foe:Ae,r:ht,ammo:yr,shadows:zd,armed:Gi(),broken:Ec}):qn>=1.14&&Kx("caught")}function Ew(i,e){let t=Math.abs(i)>Math.abs(e),n=Math.max(Math.abs(i),Math.abs(e));if(n<.001||Math.min(Math.abs(i),Math.abs(e))>n*.16)return;let r=me.x,s=me.z,a=Math.sign(t?i:e)*.065;for(let o=1;o<=11;o++)for(let l of[-1,1]){let c=l*.03*o,h={x:r+(t?a:c),z:s+(t?c:a)},u={x:t?r:h.x,z:t?h.z:s};if(!(!gr(ht,h.x,h.z)||!gr(ht,u.x,u.z)||!es(ht,me,u))){vr(ht,me,t?0:l*n,t?l*n:0);return}}}function Aw(i,e,t,n,r){let s=Math.hypot(e,t),a=r?Math.abs(t)>.08:s>.08,o=n&&!Tc&&a&&br<=0,l=(o?2.69:1.67)*(br>0?.38:1),c={x:me.x,z:me.z};if(me.back=r&&t>0,r&&(me.a-=e*i*3.85),a){r||(me.a=Math.atan2(e,t));let u=l*i/(r?1:Math.max(1,s)),d=r?-t*Math.sin(me.a)*u:e*u,p=r?-t*Math.cos(me.a)*u:t*u;vr(ht,me,d,p),it(me,c)<1e-5&&Ew(d,p)}if(ci()&&la<=0&&ca<=0&&it(me,Ae)<.41&&it(me,Ae)<it(c,Ae)){let u=it(me,Ae)||.001,d=Ae.x+.41*(me.x-Ae.x)/u,p=Ae.z+.41*(me.z-Ae.z)/u;vr(ht,me,d-me.x,p-me.z)}let h=it(c,me);me.speed=h/i,h>1e-4&&(li=Math.min(li,.74)),o&&h>1e-4?(is=ne(is-h/6.55),Id=.4,is||(Tc=!0)):Id<=0&&(is=ne(is+i*(a?.205:.345)),is>=.34&&(Tc=!1))}function Rw(){_r=P0,ci()&&ca<=0&&la<=0&&jx(me)&&es(ht,Ae,me)?(Uc(),Bt=0,$t--,Pc=.81,br=.35,la=2.16,Ao=$t?.072:.11,dx(),$r(1.59),Cd=jt+ty,vr(ht,me,.145*Math.sin(Ae.a),.145*Math.cos(Ae.a)),$t||(qn=.001)):ci()&&!Ec&&ht===0&&jx(Mw)&&(Si.rotation.z=1.52,Ec=!0,uc(),mr())}function Cw(i){let e=i.other,t=yo(i);if(Math.abs(e.x)>2.3?t.x=Math.sign(e.x)*2.13:t.z=e.z>0?2.31:-1.62,i.to===ht&&it(me,t)<.49)for(let n of[-.49,.49]){let r=Math.abs(e.x)>2.3?{x:t.x,z:t.z+n}:{x:t.x+n,z:t.z};if(gr(ht,r.x,r.z)&&it(r,me)>.46)return r}return t}function $x(i,e){let t={x:Ae.x,z:Ae.z};vr(Ae.room,Ae,i*Math.sin(Ae.a),i*Math.cos(Ae.a)),Ae.speed=it(Ae,t)/e}function Pw(i,e){if(li>0||Ic>0)return;if(oi>0){let p=xr-oi;if(p<Wx&&Nd()){let f=Math.min(Wx-p,i);Ae.a+=ne(ny(Mr(Ae,me)-Ae.a),-f*3.2,f*3.2);let g=Math.min(Math.max(0,it(me,Ae)-.55),f*1.29);$x(g,i)}oi>.17&&oi-i<=.17&&a0(),oi-=i,oi<=0&&Rw();return}if(_r>P0-.59)return;if(Eo>0){if(Eo-=i,Eo<=0){let p=rs.shift(),f=Cw(p);Object.assign(Ae,f,{a:Mr(p.other,f),room:p.to}),Ld=!0,ci()&&(rs=[],ca=.41,Wn())}return}let t=ci(),n=rs[0],r=t?me:yo(n.other),s=it(Ae,r);if(!t&&s<.18){Eo=.3,n.to===ht&&dd(!0);return}let a=Ax(Ae.room,Ae,r),o=it(Ae,a),l=Mr(Ae,a);if(o>.001&&(Ae.a=l),t&&s<.98&&a===me&&_r<=0&&la<=0&&ca<=0){Hi=0,oi=xr,mr();return}if(o<.001||t&&s<.55&&a===me)return;t&&a===me&&la<=0&&_r<=0?s>1.72&&jt>=R0&&(Hi=Xx,R0=jt+_w):Hi=0;let h=xt(ne((Xx-Hi)/.14))*xt(ne(Hi/.16));Hi=Math.max(0,Hi-i);let u=t?Gi()||ht===2?2.43:2.24:2.63,d=u+(3.19-u)*h-(e?.125:0);$x(Math.min(o,d*i),i)}function Lw(i,e,t,n,r){if(Co-=i,li-=i,la-=i,Pc-=i*1.95,br-=i,_r-=i,ca-=i,Id-=i,Ac-=i,Ae.speed=me.speed=0,aa=Math.max(0,aa-i),Lo-=i,Cc-=i,ha-=i,Ic-=i,qn){qn<.6&&qn+i>=.6&&Wn(),qn+=i;return}if(as){as+=i;return}if(Sw(i),!(as||Rn>0)){if(Cd<jt){let s=$t===1?1.59:ci()&&it(me,Ae)<1.85?1.36:1;$r(s),Cd=jt+.92/s}A0<jt&&(ox(Math.floor(jt/.72)),A0=jt+.72),!Dt&&Bt===0&&aa<.16&&Aw(i,e,t,n,r),Pw(i,r)}}var qt=(i,e,t)=>xt(ne((i-e)/t)),Qt=i=>document.getElementById(i),dy=new Se.Raycaster,py=4.8,Sr;function Iw(i,e,t){let n=it(e,t)||1,r=(e.x-t.x)/n,s=(e.z-t.z)/n,a=oe(e.x,1.54,e.z);for(let o=Math.min(n,1.58);o<1.6;o+=.04){let l=t.x+r*o,c=t.z+s*o;if(!gr(i,l,c)||!es(i,t,{x:l,z:c})||(a.set(l,1.54,c),o>=1.14))break}return a}function fy(i,e,t){let{hero:n,foe:r,r:s,ammo:a,armed:o}=i,l=Iw(s,n,r),c=Math.atan2(n.x-r.x,n.z-r.z),h=oe(Math.cos(c),0,-Math.sin(c)),u=oe(Math.sin(c),0,Math.cos(c)),d=oe(r.x,.05,r.z);Tt.attach(We);let p=d.clone().addScaledVector(u,.12).addScaledVector(h,-.29),f=u.clone().addScaledVector(h,-.28).normalize(),g=new Se.Quaternion().setFromUnitVectors(oe(0,1,0),f);Sr={...i,line:e,end:t,direction:c,eye:l,fall:p,laid:g,grip:We.position.clone(),initial:We.quaternion.clone(),cameraStart:ge.position.clone(),clock:0,elapsed:0,nextBeat:1.3,angle:0,tilt:0,ready:!1,result:""},po(!0),uc(),Qt("ammo").hidden=Qt("crosshair").hidden=!0,Qt("rounds").textContent=a,Qt("shutter").style.opacity=1,Qt("flare").style.opacity=0,Qt("controls").hidden=!o,Qt("finalHint").textContent=o?"銃を下ろすこともできる。":"男は、娘の顔を見た。",Qt("duelGuide").querySelector(".keys").hidden=!o}function O0(i,e){Sr?.ready&&(Sr.angle=ne(Sr.angle+i,-.57,.57),Sr.tilt=ne(Sr.tilt+e,-.46,.55))}function my(i,e){i.ready=e,Qt("crosshair").hidden=Qt("controls").hidden=!e,Qt("confirm").disabled=Qt("cancel").disabled=!e}function Dw(i){return ge.updateMatrixWorld(),i.root.updateWorldMatrix(!0,!0),dy.setFromCamera({x:0,y:0},ge),dy.intersectObject(i.body,!0).length>0}function z0(i){let e=Sr;e?.ready&&(my(e,!1),i?e.ammo?(gy(e,e.clock,0),e.result=Dw(e.girl)?"shot":"miss",pd(),Qt("rounds").textContent=--e.ammo,Qt("flare").style.opacity=1):(fd(),e.result="empty"):(e.result="spare",Qt("ammo").hidden=!0))}function gy(i,e,t){let{eye:n,man:r,hero:s,foe:a,r:o,direction:l}=i,c=qt(e,.48,1.25),u=i.result==="shot"||i.result==="miss"?1-qt(t,0,.43):0,d=i.result==="spare"?qt(t,0,.79):i.result==="empty"?qt(t,.76,.89):i.result==="miss"?qt(t,.17,.53):0,p=Math.hypot(n.x-a.x,n.z-a.z),f=Math.atan2(i.cameraStart.x,i.cameraStart.z-.57),g=l-f,m=f+Math.atan2(Math.sin(g),Math.cos(g))*qt(c,.05,.74),v=qt(c,0,.72),x=a.x*v,y=.57+(a.z-.57)*v,_=i.cameraStart.y+(n.y-i.cameraStart.y)*c,S=Math.hypot(i.cameraStart.x,i.cameraStart.z-.57),b=S+(p-S)*qt(c,0,.69);ge.position.set(x+Math.sin(m)*b,_,y+Math.cos(m)*b),!i.front&&ge.position.z<2.44&&c>.42&&(Ox(o),i.front=!0),ge.position.y<2.69&&!i.enclosed&&(ia(o),sn.visible=!1,i.enclosed=!0,i.broken&&o===0&&(tt.power=.065)),c<.81?r.pose(s,l+Math.PI,0,i.dt,{draw:i.armed?1:0}):r.root.visible=!1;let T=.003*c;ge.position.y+=T*Math.sin(e*2.7);let C=.48+.205*v;ge.rotation.set(-Math.atan2(_-C,b),m,0,"YXZ"),ge.rotateY(-i.angle*(1-d)+T*Math.sin(2.3*e)),ge.rotateX(-i.tilt*(1-d)+T*Math.cos(3.1*e)+.061*u),ge.rotateZ(.041*Math.sin(c*Math.PI)+.022*u),ge.fov=37+c*13-6*qt(e,1.74,1.41)+d*4,ge.updateProjectionMatrix(),i.armed&&c>=.81&&Hx(ge,1,1,Math.max(d,1-qt(e,1.48,.55)),u,e)}function Uw(i,e,t){let{girl:n,foe:r,direction:s}=i,a=qt(e,.14,.92);n.pose(r,s,0,i.dt,{sit:a,stagger:1-qt(e,0,.61)}),n.skullMesh.rotation.x+=.35*a*(1-qt(e,1.54,.81))-.23*ne(1.58-it(i.eye,r))*a,i.result==="empty"&&(n.skullMesh.rotation.z-=.09*qt(t,.1,.52));let o=ne((e-.045)/.46);We.position.lerpVectors(i.grip,i.fall,o),o<1?We.position.y+=.15*Math.sin(Math.PI*o):We.position.y+=.06*Math.abs(Math.sin((e-.505)*19))*ne(1-(e-.505)*4),We.quaternion.slerpQuaternions(i.initial,i.laid,o)}function vy(i,e,t){let n=Sr;n.dt=Math.min(i,.135);let r=n.clock;n.result?n.elapsed+=n.dt:n.clock+=n.dt;let s=n.clock,a=n.elapsed,o=p=>r<p&&s>=p;if(o(.505)&&mr(),o(.94)&&Wn(),o(1.8)&&n.armed&&(Qt("ammo").hidden=!1),o(2.51)&&n.line("……あの人の、娘さんか"),o(py)&&(n.line(""),n.armed?my(n,!0):n.result="spare"),n.ready&&(O0(e*n.dt*.68,t*n.dt*.59),s>=py+8&&z0(!1)),s>=n.nextBeat&&!n.result&&($r(1.16),n.nextBeat=s+.88),Uw(n,s,a),gy(n,s,a),n.shadows(n.man,n.girl,We),!n.result){Qt("shutter").style.opacity=1-qt(s,0,.36);return}let l=n.result==="shot",c=n.result==="miss",h=n.result==="empty",u=p=>a-n.dt<p&&a>=p;(l||c)&&(Qt("flare").style.opacity=1-qt(a,0,.175)),c&&u(.54)&&Wn(),h&&u(.45)&&$r(.93),n.result==="spare"&&(u(.97)&&n.line("……座ってくれ。あの夜のこと、全部話すよ。"),u(3.74)&&(n.line(""),Ti(!0)));let d=l?qt(a,.078,.1):c?qt(a,.95,.54):h?qt(a,1.92,.87):qt(a,3.01,.85);Qt("shutter").style.opacity=d,a>=(l?1.75:c?2.18:h?3.49:4.55)&&(Sc(),Sr=null,n.end(n.result))}var ve=i=>document.querySelector(i),Re=(i,e=!0)=>ve(i).hidden=!e,kt=(i,e)=>ve(i).textContent=e;Yv(ve("#face"));var Er=Math.PI,F0=()=>matchMedia("(max-aspect-ratio: 1/1)").matches,Nn=g0(),ce="title",Ei=0,da=0;function Fc(i,e,t){ge.position.copy(i),ge.lookAt(e),ge.fov=t,ge.updateProjectionMatrix()}function wy(){let i=.022*Math.sin(.38*Ei);Fc(oe(.51+i,1.433,1.87),oe(-.347,1.068,-.38),40)}function G0(){oo.forEach((t,n)=>{t.visible=t.userData.shade.visible=!!Nn[n],t.rotation.x=Nn[n]<0?Er:0,t.position.y=.824});let[i,e]=na(Nn);kt("#black",i),kt("#white",e)}G0();wy();Zs(0);var on=!1,At=0,Gd=null,Ri=0,Ar=null,Ty=0,Yn=new Map,cs=1,hi=-1,Ai=null,B0=0,Do=null,en=oe(),wr=0,Uo=0,xy=0,yy=0,Xi=new Set,Bo=[0,0],Cn=null,Yd=null,Cr="",ui=0,W0=0,Ey=0,k0=0,No=()=>["board","closing","result"].includes(ce);function Ay(i){let e=ve("#game").getBoundingClientRect();return new Se.Vector2(2*(i.clientX-e.left)/e.width-1,1-2*(i.clientY-e.top)/e.height)}function ut(i){if(document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),ce=i,document.body.dataset.state=i,J0(),Re("#snow",i==="snow"),Re("#hunt",i==="hunt"),Re("#flip",i==="flip"),Re("#aftermath",i==="after"),Re("#duel",i==="duel"),Re("#duelGuide",i==="duel"),Re("#manual",i!=="hunt"&&i!=="duel"),Re("#survival",i==="hunt"),kt("#backLabel",i==="duel"?"下ろす":i==="hunt"?"走る":"戻る"),ve("#cancel").setAttribute("aria-label",i==="duel"?"銃を下ろす":i==="hunt"?"走る":"戻る・メニュー"),ve("#confirm").setAttribute("aria-label",i==="duel"?"撃つ":i==="hunt"?"調べる・出入り":"決定"),kt("#modal h3",i==="duel"?"拳銃":"遊び方"),i!=="hunt"&&(ve("#roomFade").style.opacity=i==="still"||i==="end"&&Pn==="caught"?1:0),(i==="finale"||i==="blackout")&&(Re("#tools",!1),Re("#box",!1)),i==="blackout"||i==="finale"){i==="finale"&&(document.body.dataset.ending=Pn||(fa?"hidden":"snow"),Re("#finale"),Re("#retryFinal",Pn==="caught"),setTimeout(()=>{ce==="finale"&&Re("#finalLinks")},1000)),Re("#controls",!1),Re("#end",!1),Xi.clear(),Xo(),Cn=null;return}Re("#title",i==="title"),Re("#pause",!["title","exit","end"].includes(i)),Re("#explore",["walk","chair","free","snow"].includes(i)),Re("#box",i==="intro"||i==="warning"||No()),Re("#status",No()),Re("#more",i==="intro"||i==="warning"),Re("#result",i==="result"),ve("#cancel").disabled=ve("#confirm").disabled=i==="duel",Re("#controls",!["flip","exit","still","after","letter"].includes(i)),Xi.clear(),Xo(),Cn=null,kt("#confirmLabel",i==="duel"?"撃つ":i==="intro"||i==="warning"||i==="closing"?"次へ":i==="board"?"置く":"決定"),Re("#tools",!["exit","end","flip","still","after","snow","letter"].includes(i)),Re("#end",i==="end"||i==="letter"),i!=="board"&&(Jr.visible=!1,mc.forEach(e=>e.visible=!1),Re("#toast",!1)),(i==="walk"||i==="chair"||i==="free")&&(Vo(),Re("#tips",i!=="free"),kt("#tips",matchMedia("(pointer:coarse)").matches||F0()?"十字キーで移動　　ドラッグで視点操作":"WASD で移動　　ドラッグで視点操作　　E で決定"))}function ko(i){Cr=i,ui=0,kt("#line",""),W0=At+1.55+i.length*.097}function X0(){ui=Cr.length,kt("#line",Cr)}function Zd(){if(!(!Ai||!No())){if(Do?.last){ce==="closing"&&(na(Nn)[0]>na(Nn)[1]?(Qr(),va(oe(-.16,1.54,1.265),oe(-.12,.854,2.76),68,1.75,()=>ut("free"))):ut("result"));return}if(!Ai.queue.length){Re("#more",!1);return}if(Do=Ai.queue.shift(),Do.result){let[i,e]=na(Nn);kt("#turn",i>e?"勝ち":i===e?"引き分け":"負け"),i>e?s0():Wn()}ko(Do.line),Re("#more",Ai.queue.length>0||ce==="closing")}}function j0(){if(ce==="warning"){Dy();return}if(ce==="intro"){Ow();return}if(!(ce!=="board"&&ce!=="closing")){if(ui<Cr.length){X0();return}Zd()}}function pa(i){kt("#toast",i),Re("#toast"),Ey=At+1.58}function _y(i){if((ce==="board"||ce==="closing")&&Ai&&(At>=W0&&(Ai.queue.length||Do?.last)?Zd():Re("#more",Ai.queue.length>0||ce==="closing")),At>Ey&&Re("#toast",!1),ui<Cr.length){let e=Math.floor(ui);ui+=i*31,e!==Math.floor(ui)&&kt("#line",Cr.slice(0,Math.floor(ui)))}}function q0(){let i=F0()?.477:innerHeight<560?.713:.675,e=F0()?.226:innerHeight<560?.12:.146;Fc(oe(0,1.67,.23),oe(0,.82,.23-.85*Math.tan(e)),Math.atan(i)*360/Er)}function Ry(i,e){en.copy(i);let t=e.clone().sub(en).normalize();Uo=Math.asin(t.y),wr=Math.atan2(-t.x,-t.z)}function va(i,e,t,n,r,s=""){let a=ge.position.clone(),o=ge.quaternion.clone(),l=ge.fov,c=new Se.PerspectiveCamera;c.position.copy(i),c.lookAt(e),ut("motion"),Gd=function(h){let u=ne(h/n),d=u*u*(3-2*u);ge.position.lerpVectors(a,i,d),ge.quaternion.slerpQuaternions(o,c.quaternion,d),s==="sit"?(ge.position.y-=Math.sin(d*Er)*.126,ge.position.z+=Math.sin(d*Er)*.153,ge.rotateZ(.034*Math.sin(d*Er))):ge.position.y+=Math.sin(d*5*Er)*.018,ge.fov=l+(t-l)*d,ge.updateProjectionMatrix(),u>=1&&(Gd=null,Ry(i,e),r())},Ri=At}function Cy(){if(!(ce!=="title"||on)){if(vc(),["#white","#gun"].includes(location.hash)){We.visible=!1,Fc(oe(-.22,1.42,.944),oe(0,1.247,-.622),36),Uy();return}Ti(!0),va(oe(-.62,1.56,1.62),oe(0,1.085,-.46),55,1.55,()=>ut("walk"))}}function Nw(){k0=0,va(oe(-.224,1.421,.884),oe(0,1.247,-.622),35,.86,()=>{ut("intro"),ko(xd[0])})}function Ow(){if(ui<Cr.length){X0();return}if(++k0<xd.length){ko(xd[k0]);return}va(oe(-.47,1.53,1.79),oe(0,.77,.37),56,.86,()=>ut("chair"))}function zw(){let i=ge.position.clone(),e=ge.quaternion.clone(),t=ge.fov;q0();let n=ge.position.clone(),r=ge.getWorldDirection(oe()).add(n),s=ge.fov;ge.position.copy(i),ge.quaternion.copy(e),ge.fov=t,Qr(),va(n,r,s,1.67,zy,"sit")}var Rr=0,os=!1,fa=!1,Oo="",zo=null,Pn="",Bd=!1,Y0=!1,kd=0,Py={x:-.93,z:2.43},Fw=We.position.clone(),Bw=We.quaternion.clone(),ls=Ue(Tt);ls.visible=!1;bt(ls,0,0,0,.053,.067,.071,2631720,ue,"cloth");function Ly(){ls.visible=os=!0,mr(),ls.add(We),We.position.set(0,-.134,0),We.rotation.set(-.65,0,-.08)}function My(i){ls.visible=os=!1,fa=i,Be.add(We),We.position.copy(Fw),We.quaternion.copy(Bw),We.visible=!i,i?(Wn(),pa("バットを棚の奥に隠した")):mr()}function Vo(){let i=ki[Rr].find(n=>it(en,n)<.93),e="",t=it(en,Py)<.81&&(en.z>1.94||Math.cos(wr)<-.12);i?e="開ける":Rr===0&&(t&&!fa&&ce!=="free"?e=os?"元に戻す":"バットを手に取る":it(en,Ex)<.78&&(ce==="free"||ce==="walk"&&!os&&!fa)?e="開ける":os?en.x<-1.36&&en.z<1.45&&en.z>-.73?e="棚に隠す":it(en,{x:0,z:-.71})<2.64&&(e="男に向けて構える"):ce==="walk"&&en.z<1.93&&Math.abs(en.x)<1.74?e="男に話しかける":ce==="chair"&&it(en,{x:0,z:.85})<1.84&&(e="椅子に座る")),Oo=e,zo=i,Oo!==ve("#action").textContent&&kt("#action",e),Re("#action",!!e)}function kw(i){let e=yo(i);Rr=i.to,ia(Rr);let t=oe(e.x-i.other.x,0,e.z-i.other.z).normalize();Ry(oe(e.x,1.56,e.z),oe(e.x+t.x,1.31,e.z+t.z)),kd=.31,Qr(),Vo()}function Nc(){if(!(!["walk","chair","free"].includes(ce)||on)){if(Vo(),zo){kw(zo);return}switch(Oo){case"男に話しかける":Nw();break;case"椅子に座る":zw();break;case"バットを手に取る":Ly();break;case"棚に隠す":My(!0);break;case"元に戻す":My(!1);break;case"男に向けて構える":ls.visible=!1,os=!1,We.visible=!1,mr(),va(oe(-.22,1.42,.944),oe(0,1.247,-.622),36,.72,()=>{ut("warning"),ko("……おい。お前、まさか……")});break;case"開ける":if(ce==="walk"){Pn="leave",ut("warning"),ko("……そうか。それでいいのか");return}Iy();break}["walk","chair","free"].includes(ce)&&Vo()}}function Iy(){Rr=0,ia(0),hy(),ve("#roomFade").style.opacity=0,va(oe(0,1.54,Math.max(en.z,1.85)),oe(0,1.32,7.8),59,.55,()=>{ut("exit"),Ri=At,Qr()})}function Dy(){if(ui<Cr.length){X0();return}if(Pn==="leave"){Iy();return}Uy()}var Vd;function Uy(){ut("flip");let i=matchMedia("(prefers-reduced-motion: reduce)").matches,e=Sx(ve("#flip"),Dn,D0(),i),t=px(Bi,vo),n=ge.position.clone(),r=oe(0,1.347,-.59),s=oe(0,1.347,-.315),a=oe(0,1.247,-.622),o=oe(),l=oe(),c=Dn.rotation.clone(),h=0,u=!1;da=performance.now(),Vd=d=>{let p=Math.min(vo,h+Math.min(d,.25));if(h=h<Bi&&p>Bi+.05?Bi:p,h<.78){let f=i?0:ne(h/.64),g=1-(1-f*f*(3-2*f))**2;Dn.rotation.set(c.x*(1-g),c.y*(1-g),c.z),Fc(l.lerpVectors(n,s,g),o.lerpVectors(a,r,g),36-14*g),Zs(Ei)}else!u&&h>Bi+.34&&(U0(Ny,location.hash==="#gun",!0),Zs(Ei,"hunt"),u=!0);e(h),t(h),h>=vo&&(Vd=null,Pn="",ut("hunt"),po())},Vd(0)}function Vw(){Pn="",ut("hunt"),U0(Ny,location.hash==="#gun")}function Ny(i,e){if(i==="duel"){ut("duel"),fy(e,t=>{Re("#box",!!t),t&&ko(t)},t=>{Pn=t,Z0()});return}Pn=i,ut("still"),Ri=At}function Z0(){if(Pn==="caught"){ut("end"),Pr(0);return}document.body.dataset.ending=Pn,ut("after"),kt("#outcome",{leave:"扉は、最初から開いていた。",shot:`最後の銃声が、山に響いた。
あの夜の話を聞く者は、もういない。`,miss:`銃弾は、娘の脇をすり抜けた。
二人の耳に、銃声だけが残った。`,empty:`引き金を引く音だけがした。
娘は黙って男を見つめていた。`,spare:`夜が明けるまで、男は話し続けた。
盤の上の石は、四つのままだった。`}[Pn]),Re("#again",Pn!=="leave")}ve("#retryPage").onclick=ve("#retryFinal").onclick=ve("#again").onclick=()=>{Re("#finale",!1),Re("#finalLinks",!1),sx(),Zr.rotation.y=0,ve("#fade").style.opacity=0,Vw()};ve("#backToTitle").onclick=()=>ut("finale");ve("#act").onclick=()=>{!on&&ce==="hunt"&&N0()};function Wd(i){ce==="duel"&&!on&&z0(i)}ve("#steering").onclick=()=>{Bd=!Bd,kt("#steering",Bd?"移動方式　ラジコン":"移動方式　画面方向")};var Ho=null,Go=null;function J0(){(ce==="hunt"||Ho!==null)&&Uc(),Ho=Go=null,Y0=!1,ve("#cancel").classList.remove("pressed"),ve("#punch").classList.remove("pressed")}function K0(i){ce==="hunt"&&!on&&Ho===null&&sy()&&(Ho=i)}function Jd(i,e=!1){Ho===i&&(Ho=null,e||ce!=="hunt"||on?Uc():ay())}var Wo=ve("#aim"),ma=ve("#cancel");Wo.onpointerdown=i=>{i.button===0&&(Wo.setPointerCapture(i.pointerId),K0(i.pointerId))};Wo.onpointerup=i=>Jd(i.pointerId);Wo.onlostpointercapture=Wo.onpointercancel=i=>Jd(i.pointerId,!0);function $0(i){Y0=i,ma.classList.toggle("pressed",i)}ma.onpointerdown=i=>{i.button!==0||ce!=="hunt"||on||(Go=i.pointerId,ma.setPointerCapture(Go),$0(!0))};ma.onpointerup=ma.onpointercancel=ma.onlostpointercapture=i=>{Go===i.pointerId&&(Go=null,$0(!1))};ve("#punch").onpointerdown=i=>{i.button===0&&ce==="hunt"&&!on&&Fd()};ve("#punch").onclick=i=>{!i.detail&&ce==="hunt"&&!on&&Fd()};Wo.onclick=i=>{i.detail||(K0("assist"),Jd("assist"))};ve("#buttons").oncontextmenu=i=>i.preventDefault();function Oy(){let i=(...n)=>n.some(r=>Xi.has(r))?1:0,e=ne(i("d","arrowright")-i("a","arrowleft")+Bo[0],-1,1),t=ne(i("s","arrowdown")-i("w","arrowup")+Bo[1],-1,1);return[e,t]}function by(i){let[e,t]=Oy();if(ce==="duel"){vy(i,e,t);return}uy(Math.min(i,.135),e,t,Y0||Xi.has("shift"),Bd)}function zy(){Nn=g0(),B0=0,Ai=new vd,Do=null,lo.visible=!1,G0(),ut("board"),q0(),Zd(),Q0(1)}function Q0(i){if(cs=i,Yn=yd(Nn,i),hi=-1,Jr.visible=!1,Yn.size===0){if(yd(Nn,-i).size===0){Hw();return}i===-1&&Ai.pass(),pa(i===1?"置ける場所がない。黒はパス":"白はパス。もう一度あなたの番"),Q0(-i),Ri=At+1.36;return}kt("#turn",i===1?"あなたの番":"男の番"),mc.forEach((e,t)=>e.visible=i===1&&Yn.has(t)),Ri=At+(i===-1?.57:0)}function eg(i){if(ce!=="board"||Ar||!Yn.has(i))return;let e=Yn.get(i),t=cs;Nn=v0(Nn,i,e,t),B0++,mc.forEach(s=>s.visible=!1),Jr.visible=!1,lo.visible=!1;let n=oo[i];n.visible=n.userData.shade.visible=!0,n.rotation.x=t===1?0:Er;let r=At;Ti(!1,.124),Ti(!0,.29),e.length>2&&Ti(!0,.38),Ar=()=>{let s=At-r;if(n.position.y=.824+.086*(1-ne(s/.135)**2),e.forEach((a,o)=>{let l=ne((s-.135-.025*Math.min(6,o))/.248);oo[a].rotation.x=(t===1?1-l:l)*Er,oo[a].position.y=.824+.049*Math.sin(Er*l)}),s>.395+.025*Math.min(6,e.length)){Ar=null,G0(),lo.visible=!0;let[a,,o]=ud(i);lo.position.set(a,.836,o);let[l,c]=na(Nn);Ai.move(B0,t,x0(i),c-l),Q0(-t)}}}function Hw(){let[i,e]=na(Nn);ut("closing"),kt("#turn","終局"),cs=0,Ai.finish(i>e),Re("#more"),At>=W0&&Zd()}function Fy(){ce==="result"&&(Ty++,Ti(),zy())}function Gw(i){let e=s=>Xi.has(s)?1:0;wr+=i*1.76*(e("arrowleft")-e("arrowright")),Uo=ne(Uo+i*1.19*(e("arrowup")-e("arrowdown")),-1.24,.89);let t=e("d")-e("a")+Bo[0],n=e("s")-e("w")+Bo[1],r=Math.hypot(t,n);if(r>.06){let s=i*1.53/Math.max(1,r);vr(Rr,en,s*(Math.cos(wr)*t+Math.sin(wr)*n),s*(-Math.sin(wr)*t+Math.cos(wr)*n)),xy+=i*9,At>yy&&(yy=At+.49,Wn())}ge.position.copy(en),ge.position.y+=.014*Math.sin(xy)+.0035*Math.sin(At*1.9),ge.rotation.set(Uo,wr,0,"YXZ"),Vo(),os&&(ls.position.set(.184,-.193,-.44).applyQuaternion(ge.quaternion).add(ge.position),ls.quaternion.copy(ge.quaternion)),kd=Math.max(0,kd-i),ve("#roomFade").style.opacity=kd/.31}function Ww(){let i=At-Ri;Zr.rotation.y=-1.76*ne(i/.96);let e=ne((i-.68)/3.1);Fc(oe(0,1.54+Math.sin(e*17)*.022,en.z+(4.63-en.z)*e),oe(0,1.32,7.8),59),i>2.15&&(ve("#fade").style.opacity=1),i>=4.5&&(Pn?(ve("#fade").style.opacity=0,Z0()):(ut("end"),Pr(0),s0()))}function By(i){if(requestAnimationFrame(By),on||document.hidden){da=i;return}if(i-da<31)return;let e=Math.min(.38,(i-da)/1e3);if(da=i,Ei=i*.001,At+=e,ce==="title")wy();else if(Gd)Gd(At-Ri);else if(["walk","chair","free"].includes(ce))Gw(Math.min(e,.092));else if(ce==="flip"){Vd(e);return}else if(ce==="snow"){jw(e);return}else if(ce==="letter"){qw(e);return}else if(ce==="hunt"){by(e),ce==="hunt"&&Zs(Ei,"hunt");return}else if(ce==="duel"){by(e),ce==="duel"&&(_y(Math.min(e,.135)),Zs(Ei));return}else if(ce==="still"){At-Ri>.57&&Z0();return}else{if(ce==="after")return;if(No())q0(),Ar?Ar():cs===-1&&At>=Ri&&eg(Tx(Nn,Yn,Ty));else if(ce==="exit")Ww();else if(ce==="end"){if(Un===rg().length)posterFrame(e);return}else if(ce==="blackout"||ce==="finale")return}_y(e);let t=["intro","warning","closing"].includes(ce)&&ui>0&&ui<Cr.length,n=1-Math.exp(-6*e),r=ne(Math.atan2(ge.position.x,ge.position.z+.69),-.69,.69)*.81;Dn.rotation.y+=(r+.018*Math.sin(Ei*.8)-Dn.rotation.y)*n;let s=No()?.39:ce==="intro"?-.053:ce==="warning"?-.093:.015;Dn.rotation.x+=(s+.015*Math.sin(Ei*2.36)+(t?.037*Math.sin(Ei*8.2):0)-Dn.rotation.x)*n,Dn.position.y=1.207+.003*Math.sin(Ei*1.84),Zs(Ei,No())}requestAnimationFrame(By);var Xd=new Se.Raycaster,Xw=new Se.Plane(oe(0,1,0),-.814);function ky(i){Xd.setFromCamera(Ay(i),ge);let e=Xd.ray.intersectPlane(Xw,oe());return!e||Math.abs(e.x)>=.32||Math.abs(e.z)>=.32?-1:Math.floor(e.x/.08+4)+8*Math.floor(e.z/.08+4)}function Oc(i){if(hi=i,Jr.visible=i>=0,i>=0){let[e,,t]=ud(i);Jr.position.set(e,.838,t)}}function Vy(){if(!on)switch(ce){case"title":Cy();break;case"warning":Dy();break;case"hunt":N0();break;case"snow":ng();break;case"letter":ig();break;case"duel":Wd(!0);break;case"after":Pn!=="leave"?ve("#again").click():ve("#backToTitle").click();break;case"intro":case"closing":j0();break;case"walk":case"chair":case"free":Nc();break;case"result":Fy();break;case"board":!Ar&&cs===1&&(hi===-1?Oc(Yn.keys().next().value):Yn.has(hi)?eg(hi):pa("金色の点に置けます"));break;case"end":sg();break}}function jd(){["title","flip","still","after","exit","blackout","snow","letter","finale"].includes(ce)||(J0(),on=!on,Re("#modal",on),Xi.clear(),Cn=null,Xo())}ve("#start").onclick=Cy;ve("#pause").onclick=ve("#resume").onclick=jd;ve("#action").onclick=()=>ce==="snow"?ng():Nc();ve("#next").onclick=Fy;ve("#box").onclick=j0;var zc=Mg(ve("#wanted")),ga,Fo=!1,Sy=!1,V0=!1,Hy=0,H0=ve("#snow"),tg=ve("#parcel");function Kd(){Sy||(vc(),o0(!0),Sy=!0)}async function Gy(){await p0(),ga=_x(H0),ga.draw(0),ut("snow"),ve("#fade").style.opacity=0,Re("#action",!1),Re("#tips",!1),kt("#action","調べる"),ve("#confirm").setAttribute("aria-label","調べる"),ve("#roomFade").style.opacity=1,Ri=At,da=performance.now(),location.hash!=="#snow"&&Kd()}function ng(){!Fo||!ga.investigate()||(Fo=!1,V0=!0,Xo(),Xi.clear(),Re("#controls",!1),Re("#action",!1))}H0.onpointerdown=i=>{if(ce!=="snow"||i.button!==0||(Kd(),!Fo))return;let e=H0.getBoundingClientRect();ga.point((i.clientX-e.left)/e.width,(i.clientY-e.top)/e.height)&&ng()};function jw(i){let e=At-Ri;Fo=e>.75&&!V0;let[t,n]=Fo?Oy():[0,0],r=ga.draw(V0?i:Math.min(i,.16),t,n),s=Fo&&ga.close();if(Re("#action",s),ve("#confirm").disabled=!s,ve("#roomFade").style.opacity=Math.max(1-e/1.55,ne((r-1.02)/.83)),r>=1.85){ga=null,ut("letter");let a=ve("#end");a.classList.toggle("show-poster",!0),a.setAttribute("aria-labelledby","parcel");for(let o of["#end header","#caseText","#end footer","#wanted"])Re(o,!1);Re("#parcel"),l0(),Hy=At}}var qd=null,ua=0;function ig(){ce!=="letter"||qd||At-Hy<.3||(qd=bg(tg,l0))}tg.onclick=ig;function qw(i){if(qd&&qd(i)){if(!tg.hidden){Re("#parcel",!1),zc.reset(),Re("#wanted"),ve("#end").setAttribute("aria-labelledby","wantedTitle");return}posterFrame(i)}}
const posterHold=5, posterFade=2.85, posterBlackout=.35
function posterFrame(dt){
 const sheet=ve('#wanted')
 if(ua<posterHold){
  if(sheet.classList.contains('turning')||!ve('#wantedTitle').complete)return
  if(ce==='end'&&sheet.getAnimations?.().some(a=>a.animationName==='paper-arrives'&&a.playState==='running'))return
  if(ua+dt>=posterHold){
   zc.stop()
   if(ce==='letter')o0(false)
   sheet.style.pointerEvents='none'
  }
 }
 ua+=dt
 if(ua>=posterHold){
  const fade=1-ne((ua-posterHold)/posterFade)
  // The page view still has the mountain scene behind it. Fade to black.
  if(ce==='end')ve('#end').style.filter='brightness('+fade+')'
  else ve('#end').style.opacity=fade
  if(ua>=posterHold+posterFade+posterBlackout)ut('finale')
 }
}
var Un=0,Hd=!1,rg=()=>Pn==="caught"?wx:m0;function Pr(i){let e=rg(),t=Pn==="caught";if(ce!=="end"||i<0||i>e.length)return;if(!t&&!fa&&!Hd&&p0(),i===e.length&&t){ut("blackout");let s=rx();setTimeout(()=>ut("finale"),s?3050:600);return}if(i===e.length&&!Hd){ut("blackout"),(fa?lx:ax)(()=>{if(Hd=!0,!fa){Gy();return}ut("end"),Pr(i)});return}Un=i;ua=0
 ve('#end').style.filter=''
 ve('#wanted').style.pointerEvents='';
let n=Un===e.length;ve("#end").classList.toggle("show-poster",n),zc.reset(),Re("#wanted",n),Re("#end header",!n),Re("#caseText",!n),ve("#end").setAttribute("aria-labelledby",n?"wantedTitle":"caseTitle"),kt("#casePage",String(Un+1).padStart(2,"0")+" / "+String(e.length).padStart(2,"0"));let r=ve("#caseText");r.replaceChildren(...(e[Un]||[]).map(s=>{let a=document.createElement("p");return a.textContent=s,a})),r.scrollTop=0,Wy(),Re("#retryPage",t&&Un===0),Re("#previousPage",!t||Un!==0);for(let s of["#previousPage","#cancel"])ve(s).disabled=Un===0;kt("#backLabel","前へ"),kt("#nextPage","次へ"),kt("#confirmLabel","次へ")}function Wy(){
 if(ce!=='end'||Un===rg().length)return
 const body=ve('#caseText')
 if(!body.clientWidth||!body.clientHeight)return
 body.style.fontSize=''
 body.classList.remove('compact')
 // Fit to the longest Un in either route; never resize between pages.
 const probe=document.createElement('div')
 probe.className='caseMeasure'
 probe.setAttribute('aria-hidden','true')
 probe.style.width=body.clientWidth+'px'
 probe.style.height=body.clientHeight+'px'
 body.parentElement.append(probe)
 const candidates=[...m0,...wx].map(lines=>lines.map(line=>{
  const p=document.createElement('p');p.textContent=line;return p
 }))
 let size=parseFloat(getComputedStyle(body).fontSize)
 function fits(){
  probe.style.fontSize=size+'px'
  return candidates.every(nodes=>{
   probe.replaceChildren(...nodes)
   return probe.scrollHeight<=probe.clientHeight+1
  })
 }
 while(size>14&&!fits())size=Math.max(14,size-.25)
 probe.remove()
 body.style.fontSize=size+'px'
}
new ResizeObserver(Wy).observe(ve('#unit'))
document.fonts?.ready.then(Wy)
document.fonts?.load('400 16px "Sins Edge Mincho"').then(Wy).catch(()=>{})
function sg(){ce==="end"&&(Un===rg().length?(zc.stop(),ut("finale")):Pr(Un+1))}ve("#previousPage").onclick=()=>Pr(Un-1);ve("#nextPage").onclick=sg;ve("#returnTitle").onclick=ve("#home").onclick=()=>{["#white","#gun","#poster","#snow"].includes(location.hash)&&history.replaceState(null,"",location.pathname),history.replaceState({sinsEdgeReturn:true},""),location.reload()};ve("#sound").onclick=()=>{ve("#waves").setAttribute("d",ix()?"M16 9l6 6m0-6l-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14")};document.fullscreenEnabled||Re("#full",!1);ve("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{pa("全画面表示は利用できません")}};var Tr=ve("#game");Tr.onpointerdown=i=>{on||(Cn={x:i.clientX,y:i.clientY,dist:0,id:i.pointerId},Tr.setPointerCapture(i.pointerId))};Tr.onpointermove=i=>{if(on)return;if(ce==="board"&&cs===1&&!Ar&&i.pointerType!=="touch"){let n=ky(i);Oc(Yn.has(n)?n:-1),Tr.style.cursor=Yn.has(n)?"pointer":"default"}else Tr.style.cursor="default";if(Cn?.id!==i.pointerId)return;let e=i.clientX-Cn.x,t=i.clientY-Cn.y;Cn.x=i.clientX,Cn.y=i.clientY,Cn.dist+=Math.hypot(e,t),ce==="duel"&&O0(e/Tr.clientWidth,t/Tr.clientHeight*.78),["walk","chair","free"].includes(ce)&&(wr-=e*.005,Uo=ne(Uo-t*.004,-1.24,.89))};Tr.onpointerup=i=>{if(Cn?.id!==i.pointerId)return;let e=Cn.dist>12;if(Cn=null,!(e||on)){if(ce==="board"&&cs===1&&!Ar){let t=ky(i);Yn.has(t)?eg(t):pa("金色の点に置けます")}else if(ce==="intro"||ce==="closing"||ce==="warning")j0();else if(["walk","chair","free"].includes(ce)){Xd.setFromCamera(Ay(i),ge);let t=(n,r,s,a)=>Xd.ray.distanceToPoint(oe(n,r,s))<a;!fa&&!os&&Rr===0&&ce!=="free"&&t(-.87,.55,2.51,.32)?it(en,Py)<1.3?(Ly(),Vo()):pa("もう少し近くで調べる"):zo&&t(zo.x,1,zo.z,.89)?Nc():Rr===0&&t(0,1.1,2.74,.75)?Oo==="開ける"?Nc():ce==="chair"&&pa("扉には鍵がかかっている"):Rr===0&&(t(0,1.15,-.69,.58)&&["男に話しかける","男に向けて構える"].includes(Oo)||t(0,.74,.82,.58)&&Oo==="椅子に座る")&&Nc()}}};Tr.onpointercancel=()=>Cn=null;function Xy(i){if(ce==="end"){i==="arrowleft"||i==="arrowup"?Pr(Un-1):sg();return}if(ce==="board"&&cs===1&&!Ar){let e=Array.from(Yn.keys());if(hi<0||!Yn.has(hi)){Oc(e[0]);return}let t=i==="arrowright"?1:i==="arrowleft"?-1:0,n=i==="arrowdown"?1:i==="arrowup"?-1:0,r=1/0,s=hi;for(let a of e)if(a!==hi){let o=a%8-hi%8,l=(a>>3)-(hi>>3),c=o*t+l*n,h=(c>0?c:c===0?12:c+22)+Math.abs(o*n-l*t)*1.5;h<r&&(r=h,s=a)}Oc(s)}}var Wi=ve("#pad");function jy(i){if(i.pointerId!==Yd)return;let e=Wi.getBoundingClientRect(),t=(i.clientX-e.left)/e.width-.5,n=(i.clientY-e.top)/e.height-.5,r=Math.max(.28,Math.hypot(t,n));Bo=[t/r,n/r],Wi.dataset.dir=Math.abs(t)>Math.abs(n)?t<0?"left":"right":n<0?"up":"down"}function Xo(){Yd=null,Bo=[0,0],delete Wi.dataset.dir}Wi.onpointerdown=i=>{ce==="snow"&&Kd(),Wi.setPointerCapture(i.pointerId),Yd=i.pointerId,jy(i),Xy("arrow"+Wi.dataset.dir)};Wi.onpointermove=jy;Wi.onpointerup=Wi.onpointercancel=Wi.onlostpointercapture=i=>{i.pointerId===Yd&&Xo()};ve("#confirm").onclick=()=>{vc(),Vy()};ve("#cancel").onclick=()=>{if(ce!=="hunt"){if(ce==="duel"){Wd(!1);return}if(ce==="end"){Pr(Un-1);return}ce==="board"&&hi>=0?Oc(-1):jd()}};window.onblur=()=>{zc.stop(),J0(),Xi.clear(),Xo(),Cn=null};document.addEventListener("visibilitychange",()=>{da=performance.now(),document.hidden&&window.onblur()});window.onkeyup=i=>{let e=i.key.toLowerCase();Xi.delete(e),e==="k"&&Jd("key"),e==="shift"&&Go===null&&$0(!1)};window.onkeydown=i=>{if(!ve("#loading").hidden)return;let e=i.key.toLowerCase();if(ce==="snow"&&!i.repeat&&Kd(),ce==="letter"){["enter","e"," "].includes(e)&&(i.preventDefault(),i.repeat||ig());return}if(["blackout","flip","still"].includes(ce)){i.preventDefault();return}if(ce==="finale"){["enter","e"," "].includes(e)&&(i.preventDefault(),!i.repeat&&!ve("#finalLinks").hidden&&(i.target===ve("#retryFinal")?ve("#retryFinal").click():ve("#returnTitle").click()));return}if(ce==="end"&&i.repeat){i.preventDefault();return}if(e==="escape"&&ce==="end"){Pr(Un-1);return}if(e==="escape"&&!i.repeat&&!["end","exit"].includes(ce)){jd();return}if(on){e==="enter"&&i.target===document.body&&jd();return}if(ce==="hunt"&&(e==="shift"&&ma.classList.add("pressed"),e==="j"||e==="k")){i.preventDefault(),i.repeat||(e==="j"?Fd():K0("key"));return}if(ce==="duel"&&e==="x"){i.preventDefault(),i.repeat||Wd(!1);return}if(e!=="tab"){if(ce==="duel"&&e===" "){i.preventDefault(),i.repeat||Wd(!0);return}if(!(["enter"," "].includes(e)&&i.target.matches("button:focus-visible")&&i.target.offsetWidth>0)){if(ce==="duel"&&(e==="e"||e==="enter")){i.preventDefault();return}(e.startsWith("arrow")||e===" ")&&i.preventDefault(),Xi.add(e),e.startsWith("arrow")?Xy(e):!i.repeat&&["enter","e"," "].includes(e)&&(i.preventDefault(),Vy())}}};
async function revealGameTitle(){
 const notice=document.getElementById('loading')
 if(!notice.hidden){
  await notice.ready
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   await notice.firstElementChild.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'}).finished
   await notice.animate([{opacity:1},{opacity:0}],{duration:550,fill:'forwards'}).finished
  }
  notice.hidden=true
 }
 document.getElementById('unit').inert=false
 document.getElementById('controls').inert=false
 document.getElementById('start').disabled=false
}
revealGameTitle();
location.hash==="#snow"&&(ut("blackout"),Gy());location.hash==="#poster"&&(Hd=!0,ut("end"),Pr(m0.length));
