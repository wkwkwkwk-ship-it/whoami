/* Sambungan antar HP lewat broker MQTT publik (WebSocket). Antarmukanya dibuat mirip Peer. */
(()=>{
if(!window.mqtt)return;
const BROKERS=window.BJ_BROKERS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const BEAT=5000,DEAD=30000,ROOT='bjnk1/';
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(9)),b=>b.toString(16).padStart(2,'0')).join('');
class Emitter{constructor(){this.h={}}on(e,f){(this.h[e]??=[]).push(f)}emit(e,a){(this.h[e]||[]).forEach(f=>f(a))}}
/* sambung ke satu broker dan subscribe; null kalau gagal */
function open(url,topics){
  return new Promise(res=>{
    const m=window.mqtt.connect(url,{connectTimeout:5000,reconnectPeriod:2000,keepalive:30,clean:true});
    let done=false;const end=ok=>{if(done)return;done=true;clearTimeout(t);if(!ok)m.end(true);res(ok?m:null)};
    const t=setTimeout(()=>end(false),6000);
    m.once('connect',()=>m.subscribe(topics,{qos:1},err=>end(!err)));
    m.on('error',()=>end(false));
  });
}
const post=(m,topic,o)=>m.publish(topic,JSON.stringify(o),{qos:1});
const read=b=>{try{return JSON.parse(b.toString())}catch(e){return null}};

class Link extends Emitter{
  constructor(out){super();this.open=false;this.n=0;this.got=0;this.at=Date.now();this.out=out}
  send(d){if(this.open)this.out({t:'d',n:++this.n,d})}
  take(x){this.at=Date.now();if(x.t==='d'&&x.n>this.got){this.got=x.n;this.emit('data',x.d)}}
  shut(){if(!this.open)return;this.open=false;this.emit('close')}
}

window.Peer=class extends Emitter{
  constructor(id){
    super();this.destroyed=false;this.links=new Map();this.m=null;this.id=id;
    if(id)this.host();else setTimeout(()=>this.emit('open'),0);
  }
  reconnect(){}
  async host(){
    const base=ROOT+this.id;
    for(const url of BROKERS){
      const m=await open(url,[base+'/up']);
      if(this.destroyed){m?.end(true);return}
      if(!m)continue;
      this.m=m;
      m.on('message',(_,b)=>{
        const x=read(b);if(!x||typeof x.c!=='string'||!/^[0-9a-f]{18}$/.test(x.c))return;
        const down=base+'/down/'+x.c;let l=this.links.get(x.c);
        if(x.t==='hi'){
          if(!l){l=new Link(o=>post(m,down,o));l.open=true;this.links.set(x.c,l);this.emit('connection',l)}
          l.at=Date.now();post(m,down,{t:'ok'});
        }else if(!l){if(x.t!=='bye')post(m,down,{t:'bye'})}
        else if(x.t==='bye'){this.links.delete(x.c);l.shut()}
        else l.take(x);
      });
      this.beat=setInterval(()=>{
        post(m,base+'/all',{t:'ping'});
        for(const [c,l] of this.links)if(Date.now()-l.at>DEAD){this.links.delete(c);post(m,base+'/down/'+c,{t:'bye'});l.shut()}
      },BEAT);
      this.emit('open');return;
    }
    this.emit('error',{type:'no-broker'});
  }
  connect(hostId){
    const base=ROOT+hostId,cid=uid(),up=base+'/up';
    let m=null;
    const link=new Link(o=>post(m,up,{...o,c:cid}));
    const bye=()=>{if(m)post(m,up,{t:'bye',c:cid})};
    (async()=>{
      let reached=false;
      for(const url of BROKERS){
        const c=await open(url,[base+'/down/'+cid,base+'/all']);
        if(this.destroyed){c?.end(true);return}
        if(!c)continue;
        reached=true;
        /* tuan rumah ada di broker ini? */
        const ok=await new Promise(res=>{
          const t=setTimeout(()=>res(false),4000);
          c.on('message',(topic,b)=>{
            const x=read(b);if(!x)return;
            if(x.t==='ok'){clearTimeout(t);res(true)}
            else if(!link.open)return;
            else if(x.t==='bye'&&!topic.endsWith('/all')){link.shut();c.end()}
            else link.take(x);
          });
          c.on('message',()=>{});post(c,up,{t:'hi',c:cid});
        });
        if(this.destroyed||!ok){c.end(true);continue}
        m=c;this.m=c;link.open=true;link.at=Date.now();
        this.beat=setInterval(()=>{
          post(m,up,{t:'ping',c:cid});
          if(Date.now()-link.at>DEAD){clearInterval(this.beat);link.shut();m.end()}
        },BEAT);
        this.bye=bye;addEventListener('pagehide',bye);
        link.emit('open');return;
      }
      this.emit('error',{type:reached?'peer-unavailable':'no-broker'});
    })();
    return link;
  }
  destroy(){
    this.destroyed=true;clearInterval(this.beat);this.bye?.();
    removeEventListener('pagehide',this.bye);this.m?.end();
  }
};
})();
