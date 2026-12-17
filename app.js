'use strict';
(() => {
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const {states,duplex,asr,synthetic}=window.D3_DEMO;
const paths={
  layers:'M2 7 12 2 22 7 12 12ZM2 12l10 5 10-5M2 17l10 5 10-5',expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  captions:'M4 4.5h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2zM10 10a2.5 2.5 0 1 0 0 4m8-4a2.5 2.5 0 1 0 0 4',
  file:'M13.5 2.5H6A1.5 1.5 0 0 0 4.5 4v16A1.5 1.5 0 0 0 6 21.5h12a1.5 1.5 0 0 0 1.5-1.5V8.5z M13.5 2.5V8.5h6M8.5 12.5h7M8.5 16.5h5',
  menu:'M3 6h18M3 12h18M3 18h18',x:'M6 6l12 12M18 6 6 18',
  left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',
  audio:'M2.5 10v4M6.3 6v12M10.1 3v18M13.9 8v8M17.7 5v14M21.5 10v4',
  sliders:'M3 7h3m4 0h11M3 17h11m4 0h3M10.5 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0m8 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
  play:'M5.8 4.8c0-1.3 1.1-1.9 2.3-1.2l12 7.1c1 .6 1 2 0 2.6l-12 7.1c-1.2.7-2.3.1-2.3-1.2z',
  pause:'M6.5 4h2.8v16H6.5zM14.7 4h2.8v16h-2.8z',
  car:'m4.5 10 1.9-4.5A1.7 1.7 0 0 1 8 4.5h8a1.7 1.7 0 0 1 1.6 1l1.9 4.5m-15 0h15L21 12v6H3v-6zM3 9.5l1.5.5M19.5 10l1.5-.5M3.8 18v2.2h2.4V18m11.6 0v2.2h2.4V18m-13.9-4h2m7.4 0h2',
  mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-4 0h8',
  book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1zm0 0v14',
  route:'M8 6a2.75 2.75 0 1 1-5.5 0A2.75 2.75 0 0 1 8 6zm13.5 12a2.75 2.75 0 1 1-5.5 0 2.75 2.75 0 1 1 5.5 0zM8 6h10a3 3 0 1 1 0 6H6a3 3 0 1 0 0 6h10',
  bulb:'M8.7 17c0-3.8-3.7-4-3.7-8a7 7 0 0 1 14 0c0 4-3.7 4.2-3.7 8zm.8 3.5h5',
  radio:'M3 9.5A1.5 1.5 0 0 1 4.5 8h15A1.5 1.5 0 0 1 21 9.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5zm.5-1L18 2M18 14a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M6 12h3M6 15h2',
  check:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M8 12.1l2.6 2.6L16 9.3',
  minus:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M8 12h8',
  info:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M12 11v5M12 7.7v.2',
  users:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0zM2 20v-1a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5v1M17 4.5a3.8 3.8 0 0 1 0 7.1m1.5 3a5.4 5.4 0 0 1 3.5 5',
  chat:'M21 11.5a9 9 0 0 1-9 9 11 11 0 0 1-4.1-.9L3 21l1.5-4.8A9 9 0 1 1 21 11.5zM8 12h.1m3.8 0h.2m3.8 0h.1',
  message:'M20 3.5H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3V22l5-3.5h8a2 2 0 0 0 2-2v-11a2 2 0 0 0-2-2zM7 9h10m-10 4h7',
  hand:'M7.5 13V5a1.6 1.6 0 0 1 3.2 0v6m0-6V3.7a1.6 1.6 0 0 1 3.2 0V11m0-6a1.6 1.6 0 0 1 3.2 0v7m0-4.5a1.6 1.6 0 0 1 3.2 0v6.7q0 7-7 7.6c-3.3.2-5-1-7-4L3 12.5c-1-1.8 1.3-3.3 2.7-1.5l1.8 2.2',
  volume:'M11 4 6 9H2.5v6H6l5 5zM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
  muted:'M11 4 6 9H2.5v6H6l5 5zm5 5 6 6m0-6-6 6',
  restart:'M3 10a9 9 0 1 1 1.4 7M3 4v6h6',
  jump:'M8 3v18M3 8l-1 4 1 4m9-9v10m4-14v18m4-13v8',
  loop:'M5 16a6 6 0 0 1 4-10h10m-3-3 3 3-3 3m3-1a6 6 0 0 1-4 10H5m3-3-3 3 3 3',
  monitor:'M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zm10 12v3m-5 0h10'
};
const icon=n=>'<svg class="icon '+n+'" aria-hidden="true" viewBox="0 0 24 24"><path '+(['play','pause'].includes(n)?'fill="currentColor" ':'')+'d="'+paths[n]+'"/></svg>';
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const clamp=(v,a,b)=>Math.min(Math.max(v,a),b);
const time=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const durationTime=s=>time(Math.max(1,Math.round(s)));
const badge=accept=>'<span class="outcome '+(accept?'':'reject')+'">'+icon(accept?'check':'minus')+(accept?'Accept':'Reject')+'</span>';
const press=(el,val)=>el.setAttribute('aria-pressed',String(val));
const label=(el,txt)=>{el.setAttribute('aria-label',txt);el.title=txt};
$$('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
$$('[data-synthetic]').forEach(t=>t.hidden=!synthetic);
let toastTimer;
function problem(message){
  const el=$('#error'); el.textContent=message;el.hidden=false;
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,6500);
}
function menu(open){
  $('#menu').classList.toggle('open',open);
  const btn=$('#menu-toggle');
  btn.innerHTML=icon(open?'x':'menu');
  btn.setAttribute('aria-expanded',String(open));label(btn,open?'Close menu':'Open menu');
}
$('#menu-toggle').onclick=()=>menu(!$('#menu').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu-toggle')&&$('#menu').classList.contains('open'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#menu').classList.contains('open')){menu(false);$('#menu-toggle').focus()}});
const links=$$('#menu a');
function currentSection(){
  const last=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2;
  let selected=links.filter(l=>$(l.hash).getBoundingClientRect().top<=155).at(-1);
  if(last)selected=links.find(l=>l.hash===location.hash&&$(l.hash).getBoundingClientRect().top>0)||links.at(-1);
  links.forEach(l=>{l.classList.toggle('active',l===selected);if(l===selected)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current')});
}
window.addEventListener('scroll',currentSection,{passive:true});
window.addEventListener('resize',currentSection);window.addEventListener('hashchange',currentSection);currentSection();
function stepper(sel,n,name,cb){
  const box=$(sel);
  box.innerHTML='<button class="icon-btn" aria-label="Previous '+name.toLowerCase()+'">'+icon('left')+'</button><span aria-live="polite"></span><button class="icon-btn" aria-label="Next '+name.toLowerCase()+'">'+icon('right')+'</button>';
  let index=0,count=n;
  function set(i,total=count){
    count=total;index=(i+count)%count;box.hidden=count<2;
    box.querySelector('span').innerHTML=name+' <span class="current">'+(index+1)+'</span> <span class="of">/ '+count+'</span>';
    return index;
  }
  box.firstChild.onclick=()=>cb(set(index-1));
  box.lastChild.onclick=()=>cb(set(index+1));
  set(0);
  return set;
}

// One AudioContext keeps the passenger and both system outputs sample-aligned.
// Each A/B change crossfades the two outputs without seeking either source.
let ctx,active;
const decoded=new Map();
function context(){if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();return ctx}
function loadBuffer(url){
  if(!decoded.has(url)){
    const pending=Promise.resolve(window.D3LocalAudio)
      .then(local=>fetch(local?.[url]||url))
      .then(r=>{if(!r.ok)throw new Error('Missing '+url);return r.arrayBuffer()})
      .then(data=>context().decodeAudioData(data))
      .catch(err=>{decoded.delete(url);throw err});
    decoded.set(url,pending);
    if(decoded.size>20)decoded.delete(decoded.keys().next().value);
  }
  return decoded.get(url);
}
class Player{
  constructor(changed){
    this.changed=changed;this.duration=1;this.buffers=[];this.nodes=[];this.origin=0;this.pos=0;
    this.speed=1;this.muted=[false,false];this.side=1;this.loop=false;this.playing=false;this.waiting=false;this.ticket=0;
  }
  set(clip){
    this.pause();this.ticket++;this.clip=clip;this.buffers=[];this.pos=0;this.duration=clip.duration;this.ready=null;
    this.changed();this.load();
  }
  load(){
    if(this.ready)return this.ready;
    const list=this.clip.files||[this.clip.file], clip=this.clip;
    this.ready=Promise.all(list.map(loadBuffer)).then(buffers=>{
      if(this.clip!==clip)return false;
      this.buffers=buffers;this.duration=Math.max(...buffers.map(b=>b.duration));this.changed();return true;
    }).catch(()=>{
      if(this.clip===clip){this.ready=null;this.changed()}
      return false;
    });
    return this.ready;
  }
  get position(){return this.playing?clamp(this.pos+(context().currentTime-this.origin)*this.speed,0,this.duration):this.pos}
  gainFor(i){return i===0?(this.muted[0]?0:(this.buffers.length===1 ? (this.clip.playbackGain??.94) : .76)):((this.muted[1]||i!==this.side+1)?0:.76)}
  mix(){
    if(!this.nodes.length)return;
    const t=ctx.currentTime;
    this.nodes.forEach(({gain},i)=>{
      gain.gain.cancelScheduledValues(t);
      gain.gain.setTargetAtTime(this.gainFor(i),t,.006);
    });
  }
  async play(){
    if(this.waiting||this.playing)return;
    if(active&&active!==this)active.pause();
    active=this;this.waiting=true;const id=++this.ticket;this.changed();
    try{
      const [,ok]=await Promise.all([context().resume(),this.load()]);
      if(id!==this.ticket)return;
      if(!ok)throw new Error('Audio unavailable');
      this.waiting=false;if(this.pos>=this.duration-.015)this.pos=0;
      this.begin();
    }catch(err){
      if(id!==this.ticket)return;
      this.waiting=false;this.playing=false;this.cleanup();this.changed();
      problem('This clip could not play. Check your connection and try again.');
    }
  }
  begin(){
    this.cleanup();this.origin=ctx.currentTime+.012;
    this.buffers.forEach((b,i)=>{
      const node=ctx.createBufferSource(),gain=ctx.createGain();
      node.buffer=b;node.playbackRate.value=this.speed;
      gain.gain.value=this.gainFor(i);node.connect(gain).connect(ctx.destination);
      this.nodes.push({node,gain});
      if(b.duration>this.pos)node.start(this.origin,this.pos);
    });
    this.playing=true;this.changed();this.watch();
  }
  watch(){
    if(!this.playing)return;
    if(this.position>=this.duration-.001){
      this.cleanup();this.pos=0;this.playing=false;
      if(this.loop)this.begin();else this.changed();
      return;
    }
    this.changed(true);
    this.raf=requestAnimationFrame(()=>this.watch());
  }
  cleanup(){
    cancelAnimationFrame(this.raf);
    this.nodes.forEach(({node,gain})=>{try{node.stop()}catch{}node.disconnect();gain.disconnect()});
    this.nodes=[];
  }
  pause(){
    if(!this.playing&&!this.waiting)return;
    this.ticket++;this.pos=this.position;this.playing=false;this.waiting=false;this.cleanup();this.changed();
  }
  toggle(){if(this.playing||this.waiting)this.pause();else this.play()}
  seek(t){this.pos=clamp(t,0,this.duration);if(this.playing)this.begin();else this.changed()}
  setSpeed(v){this.pos=this.position;this.speed=v;if(this.playing)this.begin();else this.changed()}
  button(btn,what){
    const playing=this.playing||this.waiting;
    btn.innerHTML=icon(playing?'pause':'play');label(btn,(playing?'Pause ':'Play ')+what);
    btn.setAttribute('aria-busy',String(this.waiting));
  }
}
const peaksCache=new WeakMap();
function peaks(buffer,n,span){
  const ck=n+'-'+Math.round(span*1000);
  if(peaksCache.get(buffer)?.key===ck)return peaksCache.get(buffer).values;
  const data=buffer.getChannelData(0),values=[];
  const bucket=buffer.sampleRate*span/n;
  let max=.001;
  for(let i=0;i<n;i++){
    let v=0,top=0;
    const end=Math.min(data.length,Math.floor((i+1)*bucket));
    for(let k=Math.floor(i*bucket);k<end;k++){
      const a=data[k];v+=a*a;top=Math.max(top,Math.abs(a));
    }
    const amp=.6*Math.sqrt(v/bucket)+.4*top;
    values.push(amp);max=Math.max(max,amp);
  }
  values.forEach((a,i)=>values[i]=Math.pow(a/max,.68));
  peaksCache.set(buffer,{key:ck,values});
  return values;
}
function wave(canvas,buffer,span,position=0,kind='short'){
  const ratio=Math.min(window.devicePixelRatio||1,2.5);
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(w<1||h<1)return;
  const ctx2=canvas.getContext('2d'),small=kind==='short';
  const W=Math.round(w*ratio),H=Math.round(h*ratio);
  if(canvas.width!==W)canvas.width=W;
  if(canvas.height!==H)canvas.height=H;
  ctx2.setTransform(ratio,0,0,ratio,0,0);ctx2.clearRect(0,0,w,h);
  const n=Math.floor(w/(small?(w<200?3.5:4.1):(w<600?2.8:3.35))),step=w/n;
  const values=buffer?peaks(buffer,n,span):null;
  const grad=ctx2.createLinearGradient(0,0,w,0);
  grad.addColorStop(0,'#35dccc');grad.addColorStop(.54,'#5aeaf3');grad.addColorStop(1,'#77a1fd');
  ctx2.lineCap='round';ctx2.lineWidth=step*.62;
  for(let i=0;i<n;i++){
    const x=step*(i+.5);
    const v=values?values[i]:0,amplitude=Math.max(.15,v*(h*.455));
    ctx2.strokeStyle=small?((x/w<=position/span)?'#ffffff':grad):(kind==='voice'?'#bca0fd':'#50dcef');
    ctx2.globalAlpha=v<.014 ? .42 : 1;
    ctx2.beginPath();ctx2.moveTo(x,h/2-amplitude);ctx2.lineTo(x,h/2+amplitude);ctx2.stroke();
  }
  ctx2.globalAlpha=1;
}
function slider(what){return '<input type="range" class="scrub" aria-label="Seek '+what+'" min="0" step="0.01" value="0">'}
function updateScrub(input,p){
  input.max=p.duration;input.value=p.position;
  input.setAttribute('aria-valuetext',p.position.toFixed(1)+' of '+p.duration.toFixed(1)+' seconds');
}
function simplePlayer(id,what){
  const root=$(id);
  root.innerHTML='<button class="play-btn"></button><div class="small-wave"><canvas class="wave" aria-hidden="true"></canvas>'+slider(what)+'</div><span class="duration"></span>';
  const button=root.querySelector('button'),canvas=root.querySelector('canvas'),input=root.querySelector('input'),length=root.querySelector('.duration');
  const draw=()=>wave(canvas,p.buffers[0],p.duration,p.position);
  const p=new Player(tick=>{
    if(!tick)p.button(button,what);
    draw();updateScrub(input,p);
    length.textContent=p.position>0?Math.max(0,p.duration-p.position).toFixed(1)+'s':p.duration.toFixed(1)+'s';
  });
  new ResizeObserver(draw).observe(canvas);
  button.onclick=()=>p.toggle();input.oninput=()=>p.seek(Number(input.value));
  return p;
}


const speech=simplePlayer('#speech-player','user speech');
const [stateExample]=states;
let mode=0;
function showState(){
  const s=stateExample;
  $('#state [data-synthetic]').hidden=!(s.synthetic??synthetic);
  $('#state-quote').textContent='“'+s.quote+'”';
  speech.set(s);
  const opts=$('#state-options');
  opts.innerHTML=s.modes.map((m,j)=>'<button class="choice" data-mode="'+j+'">'+icon(m.icon)+esc(m.name)+'</button>').join('');
  opts.querySelectorAll('button').forEach((btn,j)=>btn.onclick=()=>{
    if(mode===j)return;
    mode=j;
    renderDecision();
  });
  renderDecision();
}
function renderDecision(){
  const m=stateExample.modes[mode];
  $$('#state-options button').forEach((b,j)=>press(b,j===mode));
  const result=$('#decision');
  result.innerHTML=badge(m.accept)+'<div><h4>'+esc(m.action)+'</h4><p>'+esc(m.why)+'</p></div>';
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)result.animate([{opacity:.42,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'});
}
showState();

const asrPlayer=simplePlayer('#asr-player','reference speech');
function showASR(i){
  const a=asr[i];asrPlayer.set(a);
  $('#asr-audio-type').textContent=a.voiceMasked?'Voice masked':(a.synthetic??synthetic)?'Synthetic audio':'Recorded audio';
  [['#asr-name',a.name],['#asr-error',a.transcript],['#asr-reference',a.original],['#asr-why',a.why]].forEach(([s,v])=>$(s).textContent=v);
  $('#asr-table').innerHTML=[['Without ASR dropout',a.withoutDropout],['D3',a.accept],['Ground truth',a.accept]].map(([name,ok])=>'<div class="row"><span>'+name+'</span>'+badge(ok)+'</div>').join('');
}
stepper('#asr-steps',asr.length,'Example',showASR);showASR(0);


// Full duplex samples use [shared voice, baseline assistant, D3 assistant].
const rideIndex=duplex.findIndex(d=>d.id==='ride');
let group=0,momentN=0;
const allEvents=()=>conversation.clip.events||[conversation.clip];
const groupName=()=>duplex[group].id;
const interrupt=e=>(e.id||groupName())==='interrupt';
const getItem=e=>duplex.find(v=>v.id===(e.id||groupName()));
const outsider=e=>(e.id||groupName())==='background';
const scenarios=$('#scenarios');
scenarios.innerHTML=duplex.map(d=>'<button class="tab">'+icon(d.icon)+esc(d.name)+'</button>').join('');
scenarios.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>{if(group!==i)select(i,0)});
const clipStep=stepper('#clip-steps',duplex[0].clips.length,'Clip',i=>select(group,i));
const timeline=$('#timeline');
timeline.innerHTML='<div class="track-grid"><div class="stem-labels">'+
  ['Assistant','Passenger'].map((t,i)=>'<div class="stem"><button class="plain-btn" id="mute'+i+'" aria-pressed="false">'+icon('volume')+'<span>'+t+'</span></button></div>').join('')+
  '</div><div class="wave-box"><div id="overlaps"></div><div class="wave-track"><canvas class="wave" id="assistant-wave" aria-hidden="true"></canvas></div><div class="wave-track"><canvas class="wave" id="passenger-wave" aria-hidden="true"></canvas></div><div class="needle"></div>'+slider('conversation')+
  '</div><div class="times" aria-hidden="true"></div></div>'+
  '<div class="transport"><button class="play-btn"></button><button class="plain-btn restart-btn" aria-label="Restart conversation" title="Restart conversation">'+icon('restart')+'</button><span class="clock"></span>'+
  '<div class="right"><button class="plain-btn jump">'+icon('jump')+'Replay overlap</button><button class="plain-btn loop" aria-label="Loop conversation" aria-pressed="false" title="Loop conversation">'+icon('loop')+'</button><button class="speed" title="Change playback speed" aria-label="Change playback speed">1×</button></div></div>';
const duplexButton=$('.transport .play-btn'),rideButton=$('#play-ride'),seekInput=$('.wave-box input');
const assistantWave=$('#assistant-wave'),passengerWave=$('#passenger-wave');
const conversation=new Player(changeTimeline);
function drawTracks(){
  if(!conversation.clip)return;
  const b=conversation.buffers,d=conversation.duration;
  wave(assistantWave,b[conversation.side+1],d,0,'assistant');
  wave(passengerWave,b[0],d,0,'voice');
}
new ResizeObserver(drawTracks).observe(assistantWave);
function syncControls(){
  conversation.button(duplexButton,'conversation');
  const riding=group===rideIndex&&(conversation.playing||conversation.waiting);
  $('#listen').innerHTML=icon(riding?'pause':'play')+(riding?'Pause demo':'Play demo');
  const rideSec=Math.round(duplex[rideIndex].clips[0].duration);
  rideButton.innerHTML=icon(riding?'pause':'play')+(riding?'Pause ride':group===rideIndex&&conversation.pos>0?'Resume ride':'Play full ride')+'<span id="ride-time">'+rideSec+'s</span>';
  $$('.system-tabs button').forEach((e,i)=>press(e,conversation.side===i));
  const voice=groupName()==='background'?'Background':groupName()==='ride'?'Incoming':'Passenger';
  [1,0].forEach((stem,i)=>{
    const button=$('#mute'+i),isMuted=conversation.muted[stem],name=stem?'Assistant':voice;
    press(button,isMuted);label(button,(isMuted?'Unmute ':'Mute ')+name.toLowerCase()+' track');
    button.innerHTML=icon(isMuted?'muted':'volume')+'<span>'+name+'</span>';
    button.parentElement.classList.toggle('muted',isMuted);
    $$('.wave-track')[i].classList.toggle('muted',isMuted);
  });
}
function showCaption(t){
  const c=conversation.clip;
  if(!c)return;
  const sub=$('#caption');
  const track=c.captions?.[conversation.side]||[];
  const current=track.find(([a,b])=>t>=a&&t<b);
  const listening=allEvents().some(e=>e.respond[conversation.side]&&t>=e.cut&&t<e.replyStart);
  const text=current?current[2]:listening?'[Assistant pauses]':track.length?'[Silence]':'[No captions]';
  if(sub.textContent!==text){
    sub.textContent=text;
    sub.classList.toggle('quiet',!current);
  }
}
function changeTimeline(tick){
  const {position:t,duration:d}=conversation;
  if(!conversation.clip)return;
  if(!tick){
    syncControls();
    drawTracks();
    $('#overlaps').innerHTML=allEvents().map(e=>'<div class="overlap" style="left:'+100*e.start/d+'%;width:'+100*(e.end-e.start)/d+'%"></div>').join('');
    $('.times').innerHTML=Array.from({length:6},(_,i)=>'<span>'+(d*i/5).toFixed(1)+'s</span>').join('');
  }
  $('.needle').style.left=(100*t/d)+'%';updateScrub(seekInput,conversation);
  showCaption(t);
  const clock='<span>'+time(t)+'</span> / '+durationTime(d);
  if($('.clock').innerHTML!==clock)$('.clock').innerHTML=clock;
  const ix=allEvents().findLastIndex(e=>t>=(e.fromSec||0));
  if(ix>=0&&momentN!==ix){momentN=ix;renderMoment()}
}
function renderMoment(){
  const e=allEvents()[momentN],d=getItem(e),baseline=conversation.side===0;
  const conversationLabel=outsider(e)?'Background voice':'Passenger';
  $('#speaker-label').innerHTML=icon(outsider(e)?'radio':'audio')+conversationLabel+(group===rideIndex?' · '+esc(d.name):'');
  $('#clip-quote').textContent='“'+e.quote+'”';
  $$('.moment').forEach((el,i)=>press(el,i===momentN));
  const responds=interrupt(e),answers=e.respond[conversation.side],unwanted=answers&&!responds,missed=!answers&&responds;
  const status=missed?'Missed request':responds?'Respond':unwanted?'False acceptance':'Resume';
  let line;
  if(missed)line='The assistant keeps speaking and misses the direct request.';
  else if(responds)line=baseline?'The assistant stops speaking and answers the request.':'D3 accepts the request. The assistant stops speaking and answers.';
  else if(unwanted)line=d.description+' The assistant stops mid-sentence and replies anyway.';
  else line=d.description+(baseline?' The assistant continues speaking.':' D3 rejects the utterance, so the assistant continues speaking.');
  $('#readout').innerHTML='<span class="status '+(unwanted||missed?'interrupted':'')+'">'+icon(unwanted||missed?'minus':'check')+status+'</span><p>'+esc(line)+'</p>';
}
function select(g,i){
  conversation.pause();
  group=g;momentN=0;
  const set=duplex[g],clip=set.clips[i];
  $('.clip-meta [data-synthetic]').hidden=!(clip.synthetic??synthetic);
  clipStep(i,set.clips.length);
  $$('#scenarios button').forEach((b,j)=>press(b,j===g));
  conversation.set(clip);
  const moments=$('#moments');moments.hidden=!clip.events;
  moments.innerHTML=clip.events?'<div class="moment-list">'+clip.events.map(e=>'<button class="moment"><time>'+time(e.start)+'</time>'+esc(e.name)+'</button>').join('')+'</div>':'';
  $$('.moment').forEach((el,j)=>el.onclick=()=>cue(clip.events[j].start-.8));
  renderMoment();
}
function cue(point){conversation.seek(Math.max(0,point));if(!conversation.playing)conversation.play()}
$$('.system-tabs button').forEach((el,i)=>el.onclick=()=>{
  conversation.side=i;conversation.mix();syncControls();drawTracks();renderMoment();showCaption(conversation.position);
});
[1,0].forEach((stem,i)=>$('#mute'+i).onclick=()=>{
  conversation.muted[stem]=!conversation.muted[stem];conversation.mix();syncControls()
});
rideButton.onclick=()=>{
  if(group!==rideIndex)select(rideIndex,0);
  conversation.toggle();
};
duplexButton.onclick=()=>conversation.toggle();
seekInput.oninput=()=>conversation.seek(Number(seekInput.value));
$('.restart-btn').onclick=()=>cue(0);
$('.jump').onclick=()=>cue(allEvents()[momentN].start-.85);
$('.loop').onclick=e=>{conversation.loop=!conversation.loop;press(e.currentTarget,conversation.loop)};
$('.speed').onclick=e=>{
  const list=[1,1.25,1.5,.75],value=list[(list.indexOf(conversation.speed)+1)%list.length];
  conversation.setSpeed(value);e.currentTarget.textContent=value+'×';
  label(e.currentTarget,'Change playback speed, currently '+value+' times');
};
$('#listen').onclick=()=>{
  if(group===rideIndex&&(conversation.playing||conversation.waiting)){conversation.pause();return}
  $('#duplex').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  if(group!==rideIndex)select(rideIndex,0);
  conversation.play();
};
const dialog=$('#figure-dialog'),zoom=$('#zoom-figure'),viewport=$('.image-viewport');
const expandedImage=zoom.querySelector('img');
function setZoom(large){
  press(zoom,large);label(zoom,large?'Fit image to window':'Zoom in');
  $('#zoom-help').textContent=large?'Scroll to inspect the details. Select again to fit.':'Select the image to zoom in.';
}
$$('[data-figure]').forEach(figure=>{
  const img=figure.querySelector('img');
  function openFigure(){
    $('#diagram-title').textContent=figure.dataset.figure;
    dialog.classList.toggle('table-view',figure.classList.contains('result-table'));
    dialog.classList.toggle('portrait',Number(img.getAttribute('height'))>Number(img.getAttribute('width')));
    expandedImage.src=img.src;
    expandedImage.alt=img.alt;
    expandedImage.width=Number(img.getAttribute('width'));
    expandedImage.height=Number(img.getAttribute('height'));
    setZoom(false);
    dialog.showModal();
    viewport.scrollTop=viewport.scrollLeft=0;
    document.body.classList.add('reading');
  }
  figure.querySelectorAll('button').forEach(btn=>btn.onclick=openFigure);
});
$('#close-figure').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>document.body.classList.remove('reading'));
zoom.onclick=e=>{
  const r=zoom.getBoundingClientRect(),x=e.detail?(e.clientX-r.left)/r.width:.5,y=e.detail?(e.clientY-r.top)/r.height:.5;
  const b=zoom.getAttribute('aria-pressed')!=='true'; setZoom(b);
  viewport.scrollLeft=b?zoom.offsetWidth*x-viewport.clientWidth/2:0;
  viewport.scrollTop=b?zoom.offsetHeight*y-viewport.clientHeight/2:0;
};
select(0,0);
window.addEventListener('pagehide',()=>active?.pause());
})();
