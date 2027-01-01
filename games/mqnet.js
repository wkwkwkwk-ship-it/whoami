/* Multiplayer transport over public MQTT brokers (WebSocket), exposed as the small slice of the PeerJS API the game uses.
   No WebRTC, so it works across any network. Every message goes to all brokers at once and is de-duplicated by sequence number,
   so play continues while at least one broker is up. Numbers start at the clock, so a host that reloads and reopens
   the same room is not mistaken for old messages. Voice calls (call/answer) go directly between phones over WebRTC;
   only the call setup travels through the brokers, in one message per side. */
(()=>{
const BROKERS=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],PREFIX="ritvaldi/kring/v1/";
const enc=new TextEncoder(),dec=new TextDecoder();
const str=s=>{const b=enc.encode(s);return[b.length>>8,b.length&255,...b]};
const len=n=>{const o=[];do{let d=n%128;n=Math.floor(n/128);if(n)d|=128;o.push(d)}while(n);return o};
const packet=(h,body)=>new Uint8Array([h,...len(body.length),...body]);
const rid=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>"abcdefghijklmnopqrstuvwxyz0123456789"[b%36]).join("");

class Emitter{constructor(){this._h={}}on(e,f){(this._h[e]=this._h[e]||[]).push(f);return this}emit(e,...a){(this._h[e]||[]).forEach(f=>{try{f(...a)}catch(x){console.error(x)}})}}

/* one broker connection: connect, subscribe to a single topic, publish QoS 0, reconnect until closed */
class Link{
 constructor(url,topic,onMsg,onUp){Object.assign(this,{url,topic,onMsg,onUp,up:false,dead:false,wait:1000});this.open()}
 open(){if(this.dead)return;let ws;try{ws=this.ws=new WebSocket(this.url,"mqtt")}catch(e){return this.retry()}
  ws.binaryType="arraybuffer";this.buf=new Uint8Array(0);
  ws.onopen=()=>ws.send(packet(0x10,[...str("MQTT"),4,2,0,30,...str("rk"+rid(16))]));
  ws.onmessage=e=>{const b=new Uint8Array(this.buf.length+e.data.byteLength);b.set(this.buf);b.set(new Uint8Array(e.data),this.buf.length);this.buf=b;this.parse()};
  ws.onclose=()=>{this.up=false;clearInterval(this.ping);this.retry()};ws.onerror=()=>{}}
 retry(){if(this.dead)return;setTimeout(()=>this.open(),this.wait);this.wait=Math.min(this.wait*2,15000)}
 parse(){for(;;){const b=this.buf;if(b.length<2)return;let n=0,m=1,i=1,d;do{if(i>=b.length)return;d=b[i++];n+=(d&127)*m;m*=128}while(d&128);
  if(b.length<i+n)return;const type=b[0]>>4,body=b.subarray(i,i+n);this.buf=b.slice(i+n);
  if(type==2&&body[1]==0){this.ws.send(packet(0x82,[0,1,...str(this.topic),0]));this.ping=setInterval(()=>{try{this.ws.send(new Uint8Array([0xc0,0]))}catch(e){}},20000)}
  else if(type==9){this.up=true;this.wait=1000;this.onUp()}
  else if(type==3){const tl=(body[0]<<8)|body[1],qos=(b[0]>>1)&3;this.onMsg(dec.decode(body.subarray(2+tl+(qos?2:0))))}}}
 pub(topic,text){if(!this.up)return;try{this.ws.send(packet(0x30,[...str(topic),...enc.encode(text)]))}catch(e){}}
 close(){this.dead=true;this.up=false;clearInterval(this.ping);try{this.ws.send(new Uint8Array([0xe0,0]));this.ws.close()}catch(e){}}}

class Conn extends Emitter{
 constructor(net,id){super();Object.assign(this,{net,id,peer:id,open:false,gone:false})}
 send(m){if(this.open)this.net._out(this.id,"d",m)}
 close(){if(!this.gone){this.net._out(this.id,"bye");this._drop()}}
 _drop(){if(this.gone)return;this.gone=true;this.open=false;clearInterval(this._hi);clearTimeout(this._gone);delete this.net._conns[this.id];this.emit("close")}}

/* one voice call; cid keeps late messages of an old call out of a new one */
class Call extends Emitter{
 constructor(net,id,cid,offer){super();Object.assign(this,{net,peer:id,cid,offer,pc:null,gone:false});net._calls[cid]=this}
 async _start(stream){const pc=this.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]}]});
  stream.getTracks().forEach(t=>pc.addTrack(t,stream));pc.ontrack=e=>this.emit("stream",e.streams[0]);pc.onconnectionstatechange=()=>{if(pc.connectionState=="failed")this.close()};
  try{if(this.offer)await pc.setRemoteDescription(this.offer);await pc.setLocalDescription(this.offer?await pc.createAnswer():await pc.createOffer());
   if(pc.iceGatheringState!="complete")await new Promise(r=>{setTimeout(r,2500);pc.addEventListener("icegatheringstatechange",()=>{if(pc.iceGatheringState=="complete")r()})});
   if(!this.gone)this._tell({sdp:pc.localDescription})}catch(e){if(!this.gone){this.emit("error",e);this.close()}}}
 _tell(d){this.net._out(this.peer,"rtc",{c:this.cid,...d})}
 answer(stream){if(!this.pc&&!this.gone)this._start(stream)}
 close(){if(!this.gone){this._tell({bye:1});this._drop()}}
 _drop(){if(this.gone)return;this.gone=true;delete this.net._calls[this.cid];if(this.pc)this.pc.close();this.emit("close")}}

class Peer extends Emitter{
 constructor(id){super();if(typeof id!="string")id="p-"+rid(12);Object.assign(this,{id,open:false,destroyed:false,_seq:Date.now(),_seen:{},_conns:{},_calls:{}});
  const inbox=PREFIX+id;this._links=BROKERS.map(u=>new Link(u,inbox,t=>this._in(t),()=>{if(!this.open&&!this.destroyed){this.open=true;this.emit("open",id)}}));
  this._fail=setTimeout(()=>{if(!this.open&&!this.destroyed)this.emit("error",{type:"network"})},10000)}
 _out(to,k,d){const t=JSON.stringify({k,f:this.id,s:++this._seq,d});this._links.forEach(l=>l.pub(PREFIX+to,t))}
 _in(text){let m;try{m=JSON.parse(text)}catch(e){return}if(!m||typeof m.f!="string"||!(m.s>(this._seen[m.f]||0)))return;this._seen[m.f]=m.s;
  let c=this._conns[m.f];
  if(m.k=="hi"){if(!c){c=this._conns[m.f]=new Conn(this,m.f);c.open=true;this.emit("connection",c)}this._out(m.f,"ok")}
  else if(m.k=="ok"&&c&&!c.open){clearInterval(c._hi);clearTimeout(c._gone);c.open=true;c.emit("open")}
  else if(m.k=="d"&&c&&c.open)c.emit("data",m.d);
  else if(m.k=="bye"&&c)c._drop();
  else if(m.k=="rtc"&&m.d)this._rtc(m.f,m.d)}
 _rtc(from,d){const c=this._calls[d.c];
  if(c){if(c.peer!==from)return;if(d.bye)c._drop();else if(d.sdp&&d.sdp.type=="answer"&&c.pc&&c.pc.signalingState=="have-local-offer")c.pc.setRemoteDescription(d.sdp).catch(()=>c.close())}
  else if(d.sdp&&d.sdp.type=="offer"&&typeof d.c=="string"&&this._h.call)this.emit("call",new Call(this,from,d.c,d.sdp))}
 call(to,stream){const c=new Call(this,to,rid(12));c._start(stream);return c}
 connect(to){const c=this._conns[to]=new Conn(this,to),hi=()=>this._out(to,"hi");
  hi();c._hi=setInterval(hi,1000);c._gone=setTimeout(()=>{clearInterval(c._hi);if(!c.open&&!this.destroyed)this.emit("error",{type:"peer-unavailable"})},8000);return c}
 reconnect(){}
 destroy(){if(this.destroyed)return;Object.values(this._calls).forEach(c=>c.close());Object.values(this._conns).forEach(c=>{clearInterval(c._hi);clearTimeout(c._gone);c.gone=true;if(c.open)this._out(c.id,"bye")});
  this.destroyed=true;this.open=false;clearTimeout(this._fail);setTimeout(()=>this._links.forEach(l=>l.close()),150)}}

window.Peer=Peer})();
