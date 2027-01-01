/* Chat and voice for /juragan, over the Peer class in mqnet.js. Same code as the copies inside kring/game.js and golf/game.js. */
/* ---------- room chat, quick stickers and voice (multiplayer only) ---------- */
const Chat=(()=>{
let net,L,ui,toasts,panel,bChat,bMic,stream=null,muted=false,busyMic=false,bound=null,lastList="",lastSend=0,tick=0;
const calls=new Map(),pending=new Map(),voiceConns=new Set(),auds=new Map();let ids=[],seen=[];
const el=(tag,cls,text,par)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;if(par)par.appendChild(e);return e};
const open=()=>net.conns().filter(c=>c&&c.open),send=(c,m)=>{try{c&&c.open&&c.send(m)}catch(e){}};
function show(name,color,text){const t=el("div","ct",null,toasts),b=el("b",null,name+" ",t);b.style.color=color;el("span",null,text,t);seen.push(name+": "+text);while(toasts.children.length>4)toasts.firstChild.remove();setTimeout(()=>t.remove(),6000)}
const clean=s=>String(s==null?"":s).replace(/\s+/g," ").trim().slice(0,80);
function relay(who,text){const m={t:"cm",name:who.name,color:who.color,text};show(m.name,m.color,text);open().forEach(c=>send(c,m))}
function say(text){text=clean(text);if(!text||!net.active()||Date.now()-lastSend<700)return false;lastSend=Date.now();if(net.host())relay(net.me(),text);else send(net.up(),{t:"cm",text});return true}
/* messages arriving from the other side; true means the game can ignore it */
function data(m,c){if(!m||!m.t)return false;
 if(m.t=="cm"){if(net.host()){const who=c&&net.who(c),text=clean(m.text);if(who&&text&&!(Date.now()-(c.chatAt||0)<500)){c.chatAt=Date.now();relay(who,text)}}else show(clean(m.name).slice(0,14),/^#[0-9a-f]{3,8}$/i.test(m.color)?m.color:"#fff",clean(m.text));return true}
 if(m.t=="cv"){if(net.host()&&c&&net.who(c)){m.on?voiceConns.add(c):voiceConns.delete(c);hostList(true)}return true}
 if(m.t=="cvl"){if(!net.host()&&Array.isArray(m.ids)){ids=m.ids.filter(x=>typeof x=="string").slice(0,8);apply()}return true}
 return false}
/* voice: the host only keeps the list of who has the mic on; audio goes directly between players */
function hostList(force){for(const c of voiceConns)if(!c.open)voiceConns.delete(c);ids=[...voiceConns].map(c=>c.peer);if(stream&&net.peer())ids.unshift(net.peer().id);const s=ids.join();if(force||s!==lastList){lastList=s;open().forEach(c=>send(c,{t:"cvl",ids}))}apply()}
function drop(id){const c=calls.get(id);calls.delete(id);if(c)try{c.close()}catch(e){}const a=auds.get(id);auds.delete(id);if(a){a.srcObject=null;a.remove()}}
function hook(call){calls.set(call.peer,call);call.on("stream",s=>{let a=auds.get(call.peer);if(!a){a=el("audio",null,null,document.body);a.autoplay=true;a.setAttribute("playsinline","");auds.set(call.peer,a)}a.srcObject=s;const p=a.play();p&&p.catch(()=>{})});
 const gone=()=>{if(calls.get(call.peer)===call)drop(call.peer)};call.on("close",gone);call.on("error",gone)}
function apply(){const p=net.peer();if(!p)return;const me=p.id;for(const id of[...calls.keys()])if(!stream||!ids.includes(id))drop(id);
 if(!stream||!ids.includes(me))return;
 for(const id of ids){if(id===me||calls.has(id))continue;const w=pending.get(id);if(w){pending.delete(id);hook(w);w.answer(stream)}else if(me<id){const c=p.call(id,stream);if(c)hook(c)}}}
function incoming(call){if(!stream)return call.close();if(ids.includes(call.peer)){hook(call);call.answer(stream)}else pending.set(call.peer,call)}
const session=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch(e){}};
async function micOn(){if(busyMic||stream)return;busyMic=true;session("play-and-record");
 try{const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});if(!net.active()){s.getTracks().forEach(t=>t.stop());session("playback")}else{stream=s;muted=false;announce(true);show("🎤","#8f8",L.on)}}
 catch(e){session("playback");show("🎤","#f88",L.denied)}busyMic=false;paint()}
function announce(on){if(net.host())hostList(true);else send(net.up(),{t:"cv",on})}
function micOff(){if(!stream)return;stream.getTracks().forEach(t=>t.stop());stream=null;pending.clear();for(const id of[...calls.keys()])drop(id);if(net.active())announce(false);session("playback");paint()}
function toggle(){if(!stream)return micOn();muted=!muted;stream.getAudioTracks().forEach(t=>t.enabled=!muted);paint()}
function paint(){if(!ui)return;bMic.textContent=!stream?"🎙️":muted?"🔇":"🎤";bMic.className="cb"+(stream?muted?" mut":" live":"");panel.querySelector(".cx").style.display=stream?"block":"none"}
function build(){const css=el("style",null,`#chatui{display:none;position:fixed;inset:0;pointer-events:none;z-index:60;font-family:system-ui,sans-serif}
#chatui .cbs{position:absolute;left:8px;top:38%;display:flex;flex-direction:column;gap:8px;pointer-events:auto}#chatui .cb{width:40px;height:40px;border-radius:50%;border:0;background:#000a;color:#fff;font-size:19px;padding:0;margin:0}#chatui .cb.live{background:#1e8e3e}#chatui .cb.mut{background:#c62828}
#chatui .cts{position:absolute;left:8px;right:60px;bottom:calc(62% + 8px);display:flex;flex-direction:column;gap:4px;align-items:flex-start}#chatui .ct{background:#000b;color:#fff;border-radius:12px;padding:5px 10px;font-size:13px;max-width:100%;overflow-wrap:anywhere}
#chatui .cp{display:none;position:absolute;left:8px;right:8px;bottom:78px;background:#10231a;border:1px solid #d9bd7a;border-radius:14px;padding:9px;pointer-events:auto}#chatui .cq{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}#chatui .cp button{border:0;border-radius:16px;background:#f6f1e3;color:#10231a;font-size:14px;font-weight:700;padding:7px 11px;margin:0;width:auto}
#chatui .cr{display:flex;gap:6px}#chatui input{flex:1;min-width:0;border-radius:10px;border:0;padding:8px;font-size:16px;margin:0;text-align:left;text-transform:none}#chatui .cx{display:none;margin-top:8px!important;background:#c62828!important;color:#fff!important}`,document.head);
 ui=el("div",null,null,document.body);ui.id="chatui";toasts=el("div","cts",null,ui);const bs=el("div","cbs",null,ui);bChat=el("button","cb","💬",bs);bMic=el("button","cb","🎙️",bs);bChat.setAttribute("aria-label","Chat");bMic.setAttribute("aria-label","Voice");
 panel=el("div","cp",null,ui);const q=el("div","cq",null,panel);L.quick.forEach(t=>el("button",null,t,q).onclick=()=>{if(say(t))panel.style.display="none"});
 const r=el("div","cr",null,panel),inp=el("input",null,null,r),go=el("button",null,L.send,r);inp.maxLength=80;inp.placeholder=L.ph;const sub=()=>{if(say(inp.value)){inp.value="";inp.blur();panel.style.display="none"}};go.onclick=sub;
 el("button","cx",L.leave,panel).onclick=()=>{micOff();panel.style.display="none"};
 for(const ev of["keydown","keyup","pointerdown","pointerup","touchstart","touchend","mousedown","click"])ui.addEventListener(ev,e=>e.stopPropagation());inp.addEventListener("keydown",e=>{if(e.key=="Enter")sub()});
 bChat.onclick=()=>{panel.style.display=panel.style.display=="block"?"none":"block"};bMic.onclick=toggle;
 addEventListener("pointerdown",()=>auds.forEach(a=>{if(a.paused){const p=a.play();p&&p.catch(()=>{})}}),true);paint()}
function watch(){if(!ui){if(!net.active())return;build()}
 const on=net.active();ui.style.display=on?"block":"none";if(!on){if(stream)micOff();voiceConns.clear();ids=[];lastList="";panel.style.display="none";toasts.textContent="";return}
 const p=net.peer();if(p!==bound){bound=p;p.on("call",c=>{if(net.peer()===p)incoming(c);else c.close()})}
 if(net.host())hostList(++tick%6==0);else{if(stream&&++tick%6==0&&!ids.includes(p.id))announce(true);apply()}}
return{init(n,labels){net=n;L=labels;setInterval(watch,500)},data,say,micOn,micOff,state:()=>({voice:!!stream,calls:calls.size,ids:ids.length,playing:[...auds.values()].filter(a=>a.currentTime>0&&!a.paused).length,seen})}})();
