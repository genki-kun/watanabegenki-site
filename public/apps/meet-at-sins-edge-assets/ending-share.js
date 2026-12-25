export const shareContent=Object.freeze({
  title:'MEET AT SIN’S EDGE',
  text:'「一局どうだ。勝ったら、ここを出ていい。」',
  url:'https://www.watanabegenki.com/apps/meet-at-sins-edge.html'
})
// Only expose the stone colour, never a game-state or preview link.
const colors=new Map([
  ['snow','red'],['caught','black'],['hidden','white'],['spare','gray'],['leave','glass'],
  ['shot','red'],['miss','gray'],['empty','gray']
])
export function contentForEnding(ending){
  const color=colors.get(ending)
  if(!color)return shareContent
  return {...shareContent,url:shareContent.url.replace(/\.html$/, '/'+color+'.html')}
}
const caption=content=>`${content.text}\n\n${content.title}`
export const shareText=(content=shareContent)=>`${caption(content)}\n${content.url}`
export function xIntent(content){
  const url=new URL('https://x.com/intent/tweet')
  url.searchParams.set('text',caption(content))
  url.searchParams.set('url',content.url)
  return url.href
}

// A native share promise can indicate that the sheet handed off the content, not that a post was published.
export async function shareEnding({content=shareContent,nativeShare,copy,manual,emit=()=>{}}){
  emit('requested')
  if(nativeShare){
    try{await nativeShare({...content});emit('completed','native');return 'native'}
    catch(e){if(e?.name==='AbortError')return 'cancelled'}
  }
  try{if(await copy(shareText(content))){emit('completed','copy');return 'copied'}}catch{}
  manual(content.url)
  return 'manual'
}

export function visibleButtons(links){
  return Array.from(links.querySelectorAll('button')).filter(b=>!b.hidden&&!b.disabled)
}
export function initEndingShare(){
  bindShareMenu('after','aftermath','afterX','afterMore','afterFeedback','afterManual','backToTitle')
  bindShareMenu('finale','finalLinks','shareX','shareFinal','shareFeedback','shareManual','returnTitle')
}
function bindShareMenu(stage,...ids){
  const [links,x,share,feedback,manual,back]=ids.map(id=>document.getElementById(id))
  if(!links||!x||!share||!back||!feedback||!manual)return
  let busy=false,timer
  const ready=()=>document.body.dataset.state===stage&&!links.hidden
  const emit=(action,method)=>document.dispatchEvent(new CustomEvent('sins-edge-share',{detail:{action,method}}))
  const say=(value='')=>{
    clearTimeout(timer);feedback.textContent=value;feedback.hidden=!value
    if(stage==='after')feedback.textContent=({'COPIED':'コピーしました','COPY LINK':'リンクをコピー'})[value]||value
    if(value==='COPIED')timer=setTimeout(()=>{feedback.hidden=true},2600)
  }
  const copy=async text=>{
    if(navigator.clipboard?.writeText){try{await navigator.clipboard.writeText(text);return true}catch{}}
    const active=document.activeElement,area=document.createElement('textarea')
    area.value=text;area.readOnly=true;area.style.cssText='position:fixed;left:0;top:0;opacity:0;width:1px;height:1px;'
    document.body.append(area);area.select()
    let success=false
    try{success=!!document.execCommand?.('copy')}catch{}
    area.remove();active?.focus?.({preventScroll:true});return success
  }
  const showManual=url=>{
    if(!ready())return
    manual.value=url;manual.hidden=false;manual.focus({preventScroll:true});manual.select();say('COPY LINK')
  }
  const current=()=>contentForEnding(document.body.dataset.ending)
  x.addEventListener('click',()=>{
    if(!ready()||busy)return
    manual.hidden=true;say()
    const intent=xIntent(current())
    emit('requested','x')
    window.open(intent,'_blank','noopener,noreferrer')
  })
  share.addEventListener('click',async()=>{
    if(!ready()||busy)return
    const content=current()
    busy=true;manual.hidden=true;say()
    try{
      const nativeShare=typeof navigator.share==='function'&&(!navigator.canShare||navigator.canShare(content))?d=>navigator.share(d):null
      const result=await shareEnding({content,nativeShare,copy,manual:showManual,emit})
      if(result==='copied'&&ready())say('COPIED')
    }catch{if(ready())showManual(content.url)}
    finally{busy=false}
  })
  // The game has a global confirm handler for the old return button. Override it
  // only when the ending menu is visible, so SHARE also works via keyboard.
  window.addEventListener('keydown',e=>{
    if(!ready()||e.target===manual||e.ctrlKey||e.metaKey||e.altKey)return
    const k=e.key.toLowerCase(),items=visibleButtons(links)
    let index=items.indexOf(document.activeElement)
    if(['arrowup','arrowdown','arrowleft','arrowright'].includes(k)&&items.length){
      e.preventDefault();e.stopImmediatePropagation()
      const step=(k==='arrowup'||k==='arrowleft')?-1:1
      index=index<0?(step>0?0:items.length-1):(index+step+items.length)%items.length
      items[index].focus({preventScroll:true});return
    }
    if(['enter','e',' '].includes(k)){
      e.preventDefault();e.stopImmediatePropagation()
      const fallback=stage==='after'?items[0]:back
      if(!e.repeat&&!busy)(items[index]||fallback).click()
    }
  },true)
  const reset=()=>{if(!ready()){say();manual.hidden=true}}
  const obs=new MutationObserver(reset)
  obs.observe(document.body,{attributes:true,attributeFilter:['data-state']})
  obs.observe(links,{attributes:true,attributeFilter:['hidden']})
}
if(typeof document!=='undefined')initEndingShare()
