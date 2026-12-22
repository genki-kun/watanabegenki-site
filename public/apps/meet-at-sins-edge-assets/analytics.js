/* Standalone gameplay telemetry. No SDK, cookies, recordings, identifiers tied
   to a person, or game-loop network calls. This module observes UI state only. */
import {analyticsConfig} from './analytics-config.js'

export function createJourney(emit) {
  let stage='title', started=false, boardAttempt=0, actionAttempt=0, route='', ending='', complete=false
  let milestones=new Set(), acquired=false, epilogue=false, revealed=false, last='title', finalBoard=false
  const event=(name,properties={})=>{last=name;emit(name,properties)}
  function finish(code){
    if(complete)return
    ending=code;complete=true;event('game_completed',{ending,route:route||'other'})
  }
  function state(next,view={}){
    if(next===stage)return
    const before=stage;stage=next
    if(!started&&next==='motion'&&before==='title'){
      started=true;event('game_start');return
    }
    if(!started)return
    if(next==='intro')event('dialogue_started')
    if(next==='board'){
      boardAttempt++;milestones=new Set();finalBoard=false;route='othello';complete=false;ending='';epilogue=false;revealed=false
      event('othello_started',{attempt:boardAttempt})
    }
    if(next==='closing'&&!finalBoard){
      finalBoard=true;const black=view.black,white=view.white
      if(Number.isInteger(black)&&Number.isInteger(white)&&black>=0&&white>=0&&black+white<=64&&black+white>=4){
        event('othello_finished',{attempt:boardAttempt,result:black>white?'win':black<white?'loss':'draw',black,white,moves:black+white-4})
      }
    }
    if(next==='flip') {route='action';event('action_route_started')}
    if(next==='hunt'){
      route='action';actionAttempt++;acquired=false;complete=false;ending='';epilogue=false;revealed=false
      event('action_attempt_started',{attempt:actionAttempt})
    }
    if(next==='duel')event('action_showdown',{attempt:actionAttempt})
    if(next==='end'&&!epilogue){
      epilogue=true;if(before==='still'){ending='action_caught';route='action'}else if(route!=='action'){route='othello';ending='othello_other'}
      event('epilogue_started',{route})
    }
    if(next==='blackout'&&before==='end')event('epilogue_finished',{route})
    if(next==='snow'){
      route='othello';ending='othello_snow';event('snow_reached')
    }
    if(next==='letter')event('poster_found')
    if(next==='after'){
      const labels={leave:'early_exit',shot:'action_shot',miss:'action_miss',empty:'action_empty',spare:'action_spare'}
      const code=labels[view.outcome]||'action_other'
      if(code==='early_exit')route='leave'
      finish(code)
    }
    if(next==='finale')finish(ending||'other')
  }
  function score(black,white){
    if(!started||stage!=='board'||!Number.isInteger(black)||!Number.isInteger(white)||black<0||white<0||black+white>64)return
    const moves=black+white-4
    for(const mark of [16,32,48])if(moves>=mark&&!milestones.has(mark)){
      milestones.add(mark);event('othello_progress',{attempt:boardAttempt,moves:mark})
    }
  }
  function weapon(visible){
    if(!started||stage!=='hunt'||!visible||acquired)return
    acquired=true;event('action_weapon_acquired',{attempt:actionAttempt})
  }
  function poster(visible){
    if(!started||!visible||revealed||!['end','letter'].includes(stage))return
    revealed=true;if(ending==='othello_other')ending='othello_hidden'
    event('poster_opened',{route})
  }
  return {state,score,weapon,poster,snapshot:()=>({stage,last_event:last,ending:ending||'none',started,complete})}
}

export function eventPayload(config,visit,event,properties){
  return {api_key:config.token,distinct_id:visit,event,properties:{game:'meet_at_sins_edge',schema_version:1,environment:config.environment||'preview',...properties,$process_person_profile:false,$geoip_disable:true}}
}

function sourceCategory(){
  try{
    if(!document.referrer)return 'direct'
    const ref=new URL(document.referrer).hostname.toLowerCase()
    if(ref===location.hostname||ref.endsWith('.watanabegenki.com')||ref==='watanabegenki.com')return 'own_site'
    if(/(^|\.)(x\.com|twitter\.com|t\.co|instagram\.com|facebook\.com|threads\.net|bsky\.app|reddit\.com|tiktok\.com|youtube\.com)$/.test(ref))return 'social'
    if(/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.co\.jp)$/.test(ref))return 'search'
    return 'other'
  }catch{return 'other'}
}
function init(){
  const config=analyticsConfig
  if(!config?.token||!['https://us.i.posthog.com','https://eu.i.posthog.com'].includes(config.host))return
  if(['#snow','#white','#gun','#poster'].includes(location.hash))return
  // Respect browser privacy preferences, and never start if permission is absent.
  if(navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1')return
  if(!globalThis.crypto?.randomUUID)return
  const $=id=>document.getElementById(id), storageKey='sins-edge-analytics-consent-v1'
  const endpoint=config.host+'/i/v0/e/'
  let visit=crypto.randomUUID(),allowed=false,choice='unset',sent=0,closed=false,visitSent=false
  let startedAt=0,visibleSince=0,activeMs=0
  let journey=createJourney(send)
  try{choice=sessionStorage.getItem(storageKey)||'unset'}catch{}
  const display=matchMedia('(pointer:coarse)').matches?'touch':'pointer'
  const source=sourceCategory()
  function activeSeconds(){return Math.round((activeMs+(visibleSince?performance.now()-visibleSince:0))/1000)}
  function send(name,props={}){
    if(!allowed||closed||sent>=64)return
    if(name==='game_start'&&!startedAt){startedAt=performance.now();if(!document.hidden)visibleSince=startedAt}
    sent++
    const payload=eventPayload(config,visit,name,{source,display,active_seconds:activeSeconds(),...props})
    try{fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,body:JSON.stringify(payload)}).catch(()=>{})}catch{}
  }
  function syncChoice(){
    const title=$('telemetry-title'),modal=$('telemetry-modal')
    const label=choice==='allow'?'匿名プレイ統計：許可中':'匿名プレイ統計：送信しない'
    for(const panel of [title,modal])if(panel){
      panel.hidden=false;panel.querySelector('.telemetry-state').textContent=label
      panel.querySelector('[data-allow]').setAttribute('aria-pressed',String(choice==='allow'))
      panel.querySelector('[data-deny]').setAttribute('aria-pressed',String(choice==='deny'))
    }
  }
  function allow(value){
    if(!value){allowed=false;choice='deny';visitSent=false;visit=crypto.randomUUID();sent=0;activeMs=0;visibleSince=0;startedAt=0}
    else{
      allowed=true;choice='allow'
      if(!visitSent){
        visitSent=true;activeMs=0;visibleSince=0;startedAt=0
        const snap=journey.snapshot()
        if(snap.started){startedAt=performance.now();if(!document.hidden)visibleSince=startedAt}
        send('game_visit',{consent_stage:snap.stage})
      }
    }
    try{sessionStorage.setItem(storageKey,choice)}catch{}
    syncChoice()
  }
  const style=document.createElement('style')
  style.textContent=`.telemetry-panel{font:12px/1.45 system-ui,sans-serif;color:#cecac0;letter-spacing:0;max-width:100%;text-align:left;pointer-events:auto}.telemetry-panel button{font:inherit;letter-spacing:0;text-shadow:none;display:inline-block;margin:0 3px 0 0;padding:5px 9px;border:1px solid #76766d;background:#11161cbb;min-height:30px;border-radius:2px}.telemetry-panel button[aria-pressed=true]{border-color:#e4bc7c;color:#e4bc7c}.telemetry-panel p{margin:0 0 3px}.telemetry-panel a{color:inherit;text-decoration:underline}#telemetry-title{position:absolute;left:3%;bottom:3%;z-index:2;max-width:65%;padding:4px 7px;background:#06090cc9;border-radius:2px}#telemetry-modal{margin:1.1em 0;color:#d3cfc5}@media(max-height:430px) and (min-aspect-ratio:1/1){#telemetry-title{font-size:11px;bottom:1.5%;padding:2px 5px}#telemetry-title button{min-height:25px;padding:3px 5px}}@media(max-aspect-ratio:1/1){#telemetry-title{left:2%;bottom:2%;max-width:95%;font-size:11px}}`
  document.head.append(style)
  function panel(id,parent){
    const section=document.createElement('div');section.id=id;section.className='telemetry-panel';section.hidden=true
    section.innerHTML='<p class="telemetry-state"></p><p>進行・選択・所要時間をPostHogで集計。<a href="https://posthog.com/privacy" target="_blank" rel="noopener noreferrer">詳細</a></p><button type="button" data-allow>許可する</button><button type="button" data-deny>送信しない</button>'
    section.querySelector('[data-allow]').onclick=()=>allow(true)
    section.querySelector('[data-deny]').onclick=()=>allow(false)
    parent.append(section);return section
  }
  if($('title'))panel('telemetry-title',$('title'))
  if($('modal')?.querySelector('article')){
    const article=$('modal').querySelector('article'),settings=panel('telemetry-modal',article)
    const resume=$('resume');if(resume)article.insertBefore(settings,resume)
  }
  if(choice==='allow')allow(true);else syncChoice()
  const number=id=>Number($(id)?.textContent||NaN)
  function view(){
    const content=$('outcome')?.textContent||''
    let outcome=''
    if(content.startsWith('扉は、'))outcome='leave'
    else if(content.startsWith('最後の銃声'))outcome='shot'
    else if(content.startsWith('銃弾は、'))outcome='miss'
    else if(content.startsWith('引き金を'))outcome='empty'
    else if(content.startsWith('夜が明ける'))outcome='spare'
    return {black:number('black'),white:number('white'),outcome}
  }
  const onState=()=>{
    const v=view();journey.state(document.body.dataset.state||'title',v)
    journey.score(v.black,v.white);journey.weapon($('mag')&&!$('mag').hidden);journey.poster($('wanted')&&!$('wanted').hidden)
  }
  const observer=new MutationObserver(onState)
  observer.observe(document.body,{attributes:true,attributeFilter:['data-state']})
  for(const name of ['black','white'])if($(name))observer.observe($(name),{childList:true,characterData:true,subtree:true})
  for(const name of ['mag','wanted'])if($(name))observer.observe($(name),{attributes:true,attributeFilter:['hidden']})
  onState()
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&visibleSince){activeMs+=performance.now()-visibleSince;visibleSince=0}
    else if(!document.hidden&&startedAt&&!visibleSince)visibleSince=performance.now()
  })
  addEventListener('pagehide',e=>{
    if(e.persisted||closed)return
    const snap=journey.snapshot()
    if(snap.started)send('game_exit',snap)
    closed=true
  })
}
if(typeof document!=='undefined'){
  // This script is optional. The game continues even if analytics is unavailable.
  try{init()}catch{}
}
