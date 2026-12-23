// The last sounds in after.mp3 end at 14.6 s. Hold a little of the silence.
export const IMPACT=13.99, NIGHT_END=15.95
const W=320,H=240,N=W*H
const clamp=x=>Math.max(0,Math.min(1,x))
function fade(a,b,t){
 const u=clamp((t-a)/(b-a))
 return u*u*(3-2*u)
}
const gate=(t,a,b,c,d)=>fade(a,b,t)*(1-fade(c,d,t))
const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
function random(seed){
 return ()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
}
function layer(w=W,h=H){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 const ctx=c.getContext('2d',{willReadFrequently:true})
 ctx.imageSmoothingEnabled=false
 return ctx
}
function halo(ctx,x,y,r,col){
 const light=ctx.createRadialGradient(x,y,0,x,y,r)
 light.addColorStop(0,col);light.addColorStop(1,'rgba(0,0,0,0)')
 ctx.fillStyle=light;ctx.fillRect(x-r,y-r,r*2,r*2)
}
// The crowns overlap in three planes. Keep the opening in the middle clear.
function treeline(rand,level){
 const c=layer(416,320)
 c.fillStyle=['#1b2b34','#0c1820','#04090e'][level]
 for(let i=0;i<26-level*8;i++){
  const x=rand()*416,h=65+rand()*126+level*27
  const y=320-h+Math.sin(x/96)*21
  if(level>0&&Math.abs(x-198)<69)continue
  c.save()
  c.translate(x,y);c.rotate((204-x)*.00076)
  c.fillRect(-1,0,2,h+45)
  for(let j=0;j<36;j++){
   const a=j/36,v=a*h,side=j%2?1:-1
   const w=side*(.32+rand()*.68)*(.02+.22*a)*h
   c.beginPath();c.moveTo(0,v-10)
   for(let k=1;k<=10;k++){
    const u=k/10
    c.lineTo(w*u,v+u*14-6-rand()*5)
   }
   for(let k=10;k>=0;k--)c.lineTo(w*k/10,v+k*1.35+rand()*6)
   c.fill()
  }
  c.restore()
 }
 return c.canvas
}

// The inserts use the same meshes and PS1 rasterizer as the room. Each copy
// owns its light buffers. No joints, transforms or visibility in play are touched.
export function nightCamera(canvas,{T,raster,bat,door,chair},reduced=false){
 canvas.width=W;canvas.height=H
 const out=canvas.getContext('2d',{alpha:false}),bg=layer()
 const rand=random(8801),trees=[0,1,2].map(n=>treeline(rand,n))
 const snow=Array.from({length:186},()=>[rand()*380,rand()*270,rand(),rand()*7])
 const camera=new T.PerspectiveCamera(52,4/3,.035,9)
 const colour=out.createImageData(W,H),rgba=colour.data
 const target={width:W,height:H,pv:new T.Matrix4(),frustum:new T.Frustum(),depth:new Float32Array(N),
  rgba,post:new Float32Array(N*2),flash:0}
 const falloff=new Float32Array(N),grain=new Float32Array(N*2)
 const normal=new T.Vector3(),pos=new T.Vector3(),matrix=new T.Matrix3()
 for(let i=0;i<N;i++){
  const x=i%W,y=i/W|0
  falloff[i]=clamp(1.22-3.1*((x/W-.51)**2+(y/H-.48)**2))
  target.post[2*i]=31/255
  target.post[2*i+1]=bayer[(x&3)+(y&3)*4]/16
  grain[i]=rand()-.5;grain[i+N]=rand()-.5
  rgba[i*4+3]=255
 }
 const white={image:{width:1,height:1},px:[255,255,255,255]}
 function piece(parent,geo,kind,tex=white,tint=[1,1,1]){
  const n=geo.attributes.position.count,o=new T.Mesh(geo,null)
  for(const name of ['base','lamp'])geo.setAttribute(name,new T.BufferAttribute(new Float32Array(n*3),3))
  o.userData={kind,tex,tint,arr:new Float32Array(n*8)}
  parent.add(o);return o
 }
 function prop(model){
  const group=new T.Group()
  for(const o of model.children){
   if(!o.isMesh)continue
   const {kind,tex,tint}=o.userData
   const obj=piece(group,o.geometry.clone(),kind,tex,tint)
   obj.position.copy(o.position);obj.quaternion.copy(o.quaternion);obj.scale.copy(o.scale)
  }
  return group
 }
 const seat=prop(chair),panel=prop(door),club=prop(bat)
 const planks=new T.Group()
 for(let i=0;i<14;i++){
  const board=piece(planks,new T.BoxGeometry(2.8,.05,.143,14,1,3),'floor',chair.children[6+i%2].userData.tex)
  board.position.set(0,-.025,(i-5)*.145)
 }
 const hand=new T.Group(),sleeves=new T.Group(),up=new T.Vector3(0,1,0)
 const joint=(parent,x,y,z,rx,ry,rz,kind)=>{
  const o=piece(parent,new T.SphereGeometry(1,9,6),kind)
  o.position.set(x,y,z);o.scale.set(rx,ry,rz);return o
 }
 // Two tightly cropped hands around the taped grip. The shoulders stay out of view.
 const arms=[]
 for(const s of [-1,1]){
  const y=s*.051
  joint(hand,.012,y,.003,.053,.058,.048,'hand')
  for(let j=0;j<4;j++)joint(hand,-.014,y+.022*(j-1.5),.027,.031,.013,.019,'hand')
  joint(hand,.019,y+.029,.034,.017,.033,.019,'hand').rotation.z=.78
  const model=piece(sleeves,new T.CylinderGeometry(.092,.053,1,9,5),'sleeve')
  const cuff=piece(sleeves,new T.CylinderGeometry(.061,.056,.058,10),'cuff')
  arms.push({s,model,cuff,at:new T.Vector3(),dir:new T.Vector3()})
 }
 const pivot=new T.Group()
 pivot.add(club,hand);club.position.y=-.135
 const shoulder=joint(sleeves,.68,-.13,-.04,.267,.49,.24,'sleeve')
 const view=(x,y,z,tx,ty,tz,fov,roll=0)=>{
  camera.position.set(x,y,z);camera.lookAt(tx,ty,tz);camera.rotateZ(roll)
  camera.fov=fov;camera.updateProjectionMatrix();camera.updateMatrixWorld()
  target.pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  target.frustum.setFromProjectionMatrix(target.pv)
 }
 function project(x,y,z){
  pos.set(x,y,z).applyMatrix4(target.pv)
  return [(1+pos.x)*W/2,(1-pos.y)*H/2]
 }
 function draw(root,stage,t,gain=1){
  root.updateMatrixWorld(true)
  root.traverseVisible(obj=>{
   if(!obj.isMesh)return
   matrix.getNormalMatrix(obj.matrixWorld)
   const {normal:n,position:p,base}=obj.geometry.attributes
   const {kind,tint}=obj.userData
   for(let i=0;i<n.count;i++){
    normal.fromBufferAttribute(n,i).applyMatrix3(matrix).normalize()
    pos.fromBufferAttribute(p,i).applyMatrix4(obj.matrixWorld)
    const {x,y,z}=normal
    let r,g,b
    if(kind==='alloy'||kind==='barrel'){
     const edge=clamp(-.52*x+.6*y+.61*z),rim=clamp(-.81*x+.56*y+.19*z)
     const beam=clamp(1-Math.abs(pos.x*.47+pos.y-.13*Math.sin(t*4))*.91)
     const glint=(.07+.39*edge**18+.53*rim**12)*beam
     // A moving line source runs down the barrel as it crosses the light.
     const hot=clamp(.65*x+.67*y+.31*z)**12
     r=glint*.8+hot*.21;g=glint*.97+hot*.14;b=glint*1.18+hot*.083
     if(kind==='barrel'&&stage>=4){
      const sweep=stage===4?gate(t,13.54,13.73,13.82,13.95):.6
      const strip=stage===4?clamp(.93*y+.368*z):clamp(-.76*x+.649*z)
      const centre=stage===4?.58+(t-13.71)*1.16:.62+.22*Math.cos((t-5)*4.87)
      const width=stage===4?.32:.2
      const gleam=.57*strip**9*clamp(1-Math.abs(p.getY(i)+.245-centre)/width)*sweep
      r+=gleam*.7;g+=gleam*.86;b+=gleam
     }
    }else if(kind==='hand'||kind==='sleeve'||kind==='cuff'){
     const edge=clamp(-x*.7+y*.69-z*.19)**4
     const k=kind==='hand'?.195:kind==='cuff'?.083:.12
     const fill=kind==='hand'?.024:.009
     r=fill+edge*k*.59;g=fill+edge*k*.81;b=fill+edge*k
    }else if(stage===1){
     const distance=(pos.x+.34)**2+(pos.z+.66)**2
     const rim=clamp(-.48*x+.44*y-.72*z)
     const diagonal=clamp(1.05-Math.abs(pos.x+pos.z*.36+.12)*1.6)
     const u=(.018+.45*rim+.14*Math.abs(x))*(.12+.88*diagonal)/(.8+distance*.85)
     r=u;g=u*.78;b=u*.59
    }else{
     const edge=clamp(.6*x+.27*y-.63*z)
     const warm=clamp(-x*.23+.48*y-.86*z)
     const u=.018+.13*warm+.063*edge
     r=u*.99;g=u*.91;b=u*.84
    }
    base.setXYZ(i,r*gain*tint[0],g*gain*tint[1],b*gain*tint[2])
   }
   raster(obj,target)
  })
 }
 function forest(t,dx,dy,brightness){
  bg.save();bg.globalAlpha=brightness
  const dusk=bg.createLinearGradient(0,0,0,H)
  dusk.addColorStop(0,'#0a151f');dusk.addColorStop(.6,'#374c58');dusk.addColorStop(1,'#17222a')
  bg.fillStyle=dusk;bg.fillRect(0,0,W,H)
  halo(bg,128+dx,81+dy,102,'#78949e9c')
  for(let j=0;j<3;j++){
   bg.drawImage(trees[j],Math.round(-48+dx*(1+j*.34)),Math.round(-42+dy*(1+j*.24)))
   if(j===0)halo(bg,137+dx,149+dy,131,'#60767c55')
  }
  bg.restore()
 }
 function flakes(t,light,near=false){
  bg.fillStyle='#c0d6e3'
  for(const [x,y,d,seed] of snow){
   if((d>.84)!==near)continue
   const wind=reduced?2:10
   const px=((x+t*wind*(.6+d)+Math.sin(seed+1.14*t)*7+380)%380)-27
   const py=((y+t*(.35+d*d)*29+6*Math.sin(t+seed))%270)-13
   bg.globalAlpha=light*(.31+.66*d)*(.76+.23*Math.sin(t*2+seed))
   bg.fillRect(px|0,py|0,near?2:1,near?2:1)
  }
  bg.globalAlpha=1
 }
 function plate(){
  rgba.set(bg.getImageData(0,0,W,H).data);target.depth.fill(0)
 }
 function scrape(t){
  const step=fade(.97,1.66,t),jolt=gate(t,1.77,1.84,1.85,2.06)
  const scrapeNoise=step*(1-step)*.012*Math.sin(t*44)
  seat.position.set(-.12+.13*step,scrapeNoise+.008*jolt,.18-.27*step+.008*jolt)
  seat.rotation.set(.05*jolt,-.17+.21*step,scrapeNoise)
  view(.39,.118,.815,.076,.075,.161,33,-.048)
  plate();draw(planks,1,t);draw(seat,1,t)
  // Occlusion on the boards travels with each foot.
  for(let k=0;k<4;k++){
   const o=seat.children[[0,1,3,4][k]]
   pos.set(0,-.215,0).applyMatrix4(o.matrixWorld)
   const [x,y]=project(pos.x,0,pos.z)
   for(let v=Math.max(0,(y-10)|0);v<Math.min(H,y+26);v++)for(let u=Math.max(0,(x-25)|0);u<Math.min(W,x+86);u++){
    const q=clamp(1-((u-x)/91)**2-((v-y-(u-x)*.19)/10)**2)
    const index=(v*W+u)*4
    for(let ch=0;ch<3;ch++)rgba[index+ch]*=1-.85*q
   }
  }
  return gate(t,.19,.89,1.9,2.53)*1.17
 }
 function take(t){
  const pull=fade(2.93,3.64,t)
  view(.02,.04,.498,0,0,0,29,-.21)
  pivot.position.set(-.153+.06*pull,-.506+.41*pull,.04+.064*pull)
  pivot.rotation.set(-.12+.33*pull,.52-1.26*pull,-.29-.47*pull,'ZXY')
  club.rotation.y=.8+.84*pull;hand.visible=false
  plate();draw(pivot,2,t,.76+gate(t,2.95,3.02,3.09,3.25)*.79)
  return gate(t,2.43,2.94,3.41,4.1)
 }
 function passage(t){
  const walk=(t-5)*Math.PI/.645
  view(.03,.05,.55,0,0,0,43,.23)
  const sway=Math.sin(walk)
  pivot.position.set(.194+sway*.039,.502+.024*Math.cos(walk*2),-.103+.061*sway)
  pivot.rotation.set(.29+.09*sway,-.11,2.83-.18*sway,'ZXY')
  club.rotation.y=.52+.39*sway;hand.visible=false
  halo(bg,103+24*sway,105,134,'#5e413059')
  // Thin slats of window light pass behind the swinging metal.
  bg.save();bg.translate(350-(t-4.1)*120,0);bg.rotate(.18)
  bg.fillStyle='#415d742b'
  bg.fillRect(0,-55,24,364);bg.fillRect(30,-55,9,364)
  bg.restore()
  plate();draw(pivot,5,t,.81)
  return gate(t,4.08,4.91,7.19,7.79)*(.79+.16*Math.cos(walk*2))
 }
 function threshold(t){
  const open=fade(8.04,9.86,t)
  view(.819,1.071,-.806,.936,1.052,.015,38,-.062)
  panel.rotation.set(0,-.65*open,0)
  forest(t,-14*open,4,1)
  flakes(t,.83)
  const edge=project(1.043,1,0)
  bg.save();bg.translate(edge[0],edge[1]);bg.rotate(-.062)
  bg.fillStyle='#050609';bg.fillRect(-W,-H,W+1,2*H)
  bg.fillStyle='rgba(63,80,89,'+(.72*open)+')';bg.fillRect(-1,-H,2,2*H)
  bg.restore()
  plate();draw(panel,3,t,1-open*.73)
  return gate(t,7.54,8.03,9.88,10.67)
 }
 function arc(t){
  const pace=(t-10.95)*5.53,walk=1-fade(12.54,13.39,t)
  const sway=reduced?0:Math.sin(pace)*walk,step=Math.cos(pace*2)*walk
  const raise=fade(12.05,13.45,t)
  const wind=fade(13.32,13.65,t)
  const fall=clamp((t-13.6)/.397)
  const cut=fall**2*(1.72-.72*fall)
  const dx=3*sway-4*raise,dy=1.4*step+10*raise
  view(0,0,1.07,.016*sway,.005*step,0,55,-.06-.02*sway)
  forest(t,dx,dy,.87)
  flakes(t,.78)
  plate()
  hand.visible=true
  pivot.position.set(.48-.27*raise+.06*wind-.24*cut+.026*sway,-.285+.39*raise+.017*step+.023*wind-.4*cut,-.06+.09*raise+.24*cut)
  pivot.rotation.set(-.49+.34*raise+.91*cut,-.55+.31*raise,2.84+.14*sway-1.74*raise-.38*wind+2.22*cut,'ZXY')
  club.rotation.y=.8-raise*.61+cut*.77
  pivot.updateMatrixWorld(true)
  shoulder.position.set(.77-.06*raise+.023*sway,-.24+.07*raise-.12*cut,-.1)
  for(const {s,model,cuff,at,dir} of arms){
   at.set(.025,.052*s,0).applyMatrix4(pivot.matrixWorld)
   dir.set(.62+.04*s+.02*sway,-.356+.29*raise-.24*cut+.065*s,-.088+s*.13).sub(at)
   model.position.copy(at).addScaledVector(dir,.51)
   model.scale.y=dir.length()
   model.quaternion.setFromUnitVectors(up,dir.normalize())
   cuff.position.copy(at).addScaledVector(dir,.076);cuff.quaternion.copy(model.quaternion)
  }
  draw(sleeves,4,t)
  draw(pivot,4,t,.55+.47*raise+.35*gate(t,13.71,13.78,13.82,13.95))
  return gate(t,10.24,11.02,13.958,IMPACT)*(.73+.19*raise)
 }
 function finish(t,light){
  const tick=Math.floor(t*(reduced?7:24)),offset=(tick*6413)%N
  const tearing=!reduced&&t>=IMPACT&&t<IMPACT+.146
  const snap=tearing?1-(t-IMPACT)/.146:0
  for(let i=0;i<N;i++){
   const j=i*4,noise=grain[i+offset]
   const gate=falloff[i]*light
   const y=(i/W)|0
   const speck=tearing?(grain[y+offset]>.27?noise*118+24:noise*26)*snap:0
   const grit=((y&1)?-.9:.55)+noise*(reduced?3:8)
   for(let c=0;c<3;c++){
    const v=rgba[j+c]*gate+grit*light+speck*(.82+c*.13)*falloff[i]
    rgba[j+c]=Math.max(0,Math.floor(v/5+target.post[2*i+1])*5)
   }
  }
  out.putImageData(colour,0,0)
  if(tearing){
   for(let i=0;i<9;i++){
    const row=(tick*89+i*47)%H
    out.drawImage(canvas,0,row,W,3,(grain[row+offset]*59)|0,row,W,3)
   }
  }
 }
 return function frame(t){
  bg.fillStyle='#010205';bg.fillRect(0,0,W,H)
  let light
  if(t<2.47)light=scrape(t)
  else if(t<4.1)light=take(t)
  else if(t<7.65)light=passage(t)
  else if(t<10.45)light=threshold(t)
  else if(t<IMPACT)light=arc(t)
  else{
   // Discontinuity, then the same wind with nothing left in frame.
   flakes(t,.42);plate()
   light=gate(t,14.12,14.53,15.12,NIGHT_END)*.74
  }
  finish(t,light)
  if(t>10.45){
   bg.clearRect(0,0,W,H);flakes(t,.32*light,true)
   out.drawImage(bg.canvas,0,0)
  }
 }
}

// One clock for speakers, hardware mute, the in-game mute and missing audio.
// Resume at the current frame when a phone interrupts the audio context.
export function nightReel(done,props,audio,buffer,master){
 const unit=document.getElementById('unit')
 const canvas=document.createElement('canvas')
 canvas.setAttribute('aria-hidden','true')
 canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:9;visibility:visible;pointer-events:none;background:#000;image-rendering:pixelated'
 unit.append(canvas)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let draw,source,raf,finished=false,elapsed=0,started=performance.now(),prev=-1
 const now=()=>elapsed+(performance.now()-started)*.001
 function silence(){
  if(!source)return
  try{source.stop()}catch{}
  source.disconnect();source=null
 }
 function end(){
  if(finished)return
  finished=true
  cancelAnimationFrame(raf);silence()
  document.removeEventListener('visibilitychange',visibility)
  audio?.removeEventListener('statechange',soundtrack)
  canvas.remove()
  done()
 }
 function soundtrack(){
  silence()
  if(finished||document.hidden||!buffer||audio?.state!=='running')return
  const offset=now()
  if(offset>=buffer.duration)return
  try{
   source=audio.createBufferSource();source.buffer=buffer
   source.connect(master);source.start(0,offset)
  }catch{silence()}
 }
 function update(){
  if(finished||document.hidden)return
  const t=now()
  if(t>=NIGHT_END){end();return}
  const frame=Math.floor(t*24)
  if(frame!==prev){
   try{draw(t)}catch(err){console.error(err);end();return}
   prev=frame
  }
  raf=requestAnimationFrame(update)
 }
 function visibility(){
  if(document.hidden){
   elapsed=now();cancelAnimationFrame(raf);silence()
  }else{
   started=performance.now();soundtrack();update()
  }
 }
 try{draw=nightCamera(canvas,props,reduced)}
 catch(err){console.error(err);end();return}
 started=performance.now()
 document.addEventListener('visibilitychange',visibility)
 if(audio&&buffer){
  audio.addEventListener('statechange',soundtrack)
  if(audio.state==='suspended')audio.resume().catch(()=>{})
  soundtrack()
 }
 update()
}
