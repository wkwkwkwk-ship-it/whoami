/* ---------- setup ---------- */
const $=id=>document.getElementById(id),esc=t=>String(t).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const CUP=.054,BR=.02135,GR=14,VE=4,G=9.81*5/7,STIMP=9.5,DECEL=1.83*1.83/(2*STIMP*.3048),GRAB=.8,SLOW=1,STEP=100000,START=0,MAXBET=5000000,AIMTIME=20,PULL=240;
const COLORS=["#2468c8","#e23b3b","#8a4bd0","#ff8a1f","#1fb7c9","#ff5aa5"];
const BOTS=[{n:"Bang Nekat",c:"#e23b3b",skin:"#b97a4e",over:.6,sa:1.05,sv:1.1,win:["Gas terus, Bos!","Kring kring! Setor!"],lose:["Kurang kenceng tadi.","Besok gue hajar."]},
 {n:"Om Santai",c:"#8a4bd0",skin:"#f0bd93",over:.18,sa:.85,sv:1,win:["Pelan asal masuk.","Rezeki orang sabar."],lose:["Santai, masih panjang.","Kopi dulu."]},
 {n:"Si Sok Jago",c:"#ff8a1f",skin:"#d99a6c",over:.35,sa:1.15,sv:.95,win:["Udah gue bilang kan?","Ini namanya kelas."],lose:["Anginnya ganggu.","Greennya miring sih."]}];
let me={name:"Kamu",color:"#2468c8"};try{Object.assign(me,JSON.parse(localStorage.getItem("kringme")||"{}"))}catch(e){}
let money,wins,hn=0,bet=STEP,phase="menu",hole,balls=[],players=[],aim=0,power=3,form=.09,clockNow=()=>performance.now()/1000,aimEnd=0,hitAt=0,view=0,lead=[0,1],simT=0,drag=null,muted=false,winner=-1,celebT=0,lastSec=99,log=[];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),pick=a=>a[Math.random()*a.length|0];
const rp=n=>(n<0?"-":"")+"Rp"+(Math.abs(n)>=1e6?(Math.abs(n)/1e6).toLocaleString("id-ID",{maximumFractionDigits:1})+" jt":Math.abs(n)/1000+(n?" rb":""));
const gauss=()=>Math.sqrt(-2*Math.log(Math.random()||1e-9))*Math.cos(6.2832*Math.random());
/* ---------- green: the bigger the bet, the longer and steeper ---------- */
const TIERS=[{max:300000,n:"Santai",s:.012},{max:900000,n:"Sedang",s:.02},{max:2900000,n:"Curam",s:.029},{max:Infinity,n:"Ekstrem",s:.04}];
/* distance grows evenly with the bet: 4 m at 100rb up to 12 m at 5 jt */
const lenOf=b=>4+8*(b-STEP)/(MAXBET-STEP);
const tierOf=b=>TIERS.find(t=>b<=t.max);
function makeHole(b,seed){const T=tierOf(b);let s=seed%2147483646+1;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<8;i++)r();
 const L=lenOf(b);
 const ta=r()*6.28,bumps=Array.from({length:4},()=>({x:(r()-.5)*14,y:(r()-.5)*14,s:2+r()*3,a:(r()<.5?-1:1)*(.05+r()*.14)}));let k=1;
 const raw=(x,y)=>{let z=.012*(Math.cos(ta)*x+Math.sin(ta)*y);for(const q of bumps)z+=q.a*Math.exp(-((x-q.x)**2+(y-q.y)**2)/(2*q.s*q.s));return z};
 const z=(x,y)=>k*raw(x,y),gr=(x,y)=>[(z(x+.05,y)-z(x-.05,y))/.1,(z(x,y+.05)-z(x,y-.05))/.1];
 let mx=0;for(let x=-9;x<=9;x+=.6)for(let y=-9;y<=9;y+=.6)mx=Math.max(mx,Math.hypot(...gr(x,y)));k=T.s/mx;
 let cup=[0,0],base=0;for(let i=0;i<300;i++){const c=[(r()-.5)*3,(r()-.5)*3];if(Math.hypot(...gr(...c))<=Math.min(.022,T.s*.8)){cup=c;break}}base=r()*6.28;
 /* four places on one arc, same distance, about one person apart */
 const da=.9/L,spots=[0,1,2,3].map(i=>{const a=base+(i-1.5)*da;return[cup[0]+Math.cos(a)*L,cup[1]+Math.sin(a)*L]});
 return{z,gr,cup,spots,L,T,base}}
const surface=p=>{const d=Math.hypot(...p);return d<GR?0:d<GR+1.2?1:2};
/* ---------- physics: same rolling and cup model as The Long Putt, plus ball to ball ---------- */
const mkBall=p=>({p:[...p],v:[0,0],in:false,lip:false,moved:false,sunkAt:0});
function rollOne(H,b,dt,cupOn){if(b.in)return 0;const v=b.v,s=Math.hypot(...v),A=DECEL*(1+GRAB*Math.max(0,1-s/SLOW))*[1,2.6,7][surface(b.p)],g=H.gr(...b.p);
 if(s<=A*dt&&G*Math.hypot(...g)<A){v[0]=v[1]=0;return 0}
 const f=s>A*dt?(s-A*dt)/s:0;v[0]=v[0]*f-G*g[0]*dt;v[1]=v[1]*f-G*g[1]*dt;
 const p=[b.p[0],b.p[1]];b.p[0]+=v[0]*dt;b.p[1]+=v[1]*dt;if(!cupOn)return 0;
 const c=H.cup,dx=b.p[0]-p[0],dy=b.p[1]-p[1],t=clamp(((c[0]-p[0])*dx+(c[1]-p[1])*dy)/(dx*dx+dy*dy||1),0,1),q=[p[0]+t*dx,p[1]+t*dy],off=dist(q,c);
 if(off<CUP){const sp=Math.hypot(...v);
  const gone=v[0]*(c[0]-b.p[0])+v[1]*(c[1]-b.p[1])<0;
  if(sp<(gone?.55:Math.max(.8,1.63*(1-(off/CUP)**2)))){b.in=true;b.p=[c[0],c[1]];b.v=[0,0];return 2}
  const dc=dist(b.p,c);if(gone&&dc<CUP&&dc>1e-4){const pull=16*(dc/CUP)*dt,slow=Math.exp(-5*dt);v[0]=(v[0]+(c[0]-b.p[0])/dc*pull)*slow;v[1]=(v[1]+(c[1]-b.p[1])/dc*pull)*slow}
  if(!b.lip){b.lip=true;return 3}}
 else b.lip=false;return 0}
function collide(list){let hit=0;for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){const a=list[i],b=list[j];if(a.in||b.in)continue;
 const dx=b.p[0]-a.p[0],dy=b.p[1]-a.p[1],d=Math.hypot(dx,dy);if(d>=2*BR||!d)continue;const nx=dx/d,ny=dy/d,push=(2*BR-d)/2;a.p[0]-=nx*push;a.p[1]-=ny*push;b.p[0]+=nx*push;b.p[1]+=ny*push;
 const rel=(a.v[0]-b.v[0])*nx+(a.v[1]-b.v[1])*ny;if(rel>0){const k=rel*.96;a.v[0]-=k*nx;a.v[1]-=k*ny;b.v[0]+=k*nx;b.v[1]+=k*ny;hit=Math.max(hit,rel)}}return hit}
/* speed that rolls "flat" metres on level grass, grab included */
const rollDist=v=>{const k=GRAB/SLOW,a=1+GRAB,u=Math.min(v,SLOW);return(a*Math.log(a/(a-k*u))-k*u)/(k*k*DECEL)+Math.max(0,v*v-SLOW*SLOW)/(2*DECEL)};
const speedFor=flat=>{let lo=0,hi=20;for(let i=0;i<40;i++){const m=(lo+hi)/2;if(rollDist(m)<flat)lo=m;else hi=m}return lo};
const velocity=(dir,flat)=>{const s=speedFor(flat);return[-Math.sin(dir)*s,Math.cos(dir)*s]};
const headTo=(a,b)=>Math.atan2(-(b[0]-a[0]),b[1]-a[1]);
function ghost(H,from,dir,flat,cupOn){const b=mkBall(from);b.v=velocity(dir,flat);for(let i=0;i<240*14;i++){rollOne(H,b,1/240,cupOn);if(b.in||(!b.v[0]&&!b.v[1]))break}return b}
/* a bot reads the green: adjust line and speed until the ball would die just past the cup */
function solve(H,from,over){let dir=headTo(from,H.cup),flat=H.L+over;const d=dist(from,H.cup),u=[(H.cup[0]-from[0])/d,(H.cup[1]-from[1])/d],goal=[H.cup[0]+u[0]*over,H.cup[1]+u[1]*over];let best={e:1e9,dir,flat};
 for(let i=0;i<30;i++){const b=ghost(H,from,dir,flat,false),ex=b.p[0]-goal[0],ey=b.p[1]-goal[1],e=Math.hypot(ex,ey);if(e<best.e)best={e,dir,flat};if(e<.03)break;
  const along=ex*u[0]+ey*u[1],lat=-ex*u[1]+ey*u[0];dir-=lat/(d+over)*.7;flat=clamp(flat-along*.6,.2,40)}
 if(!ghost(H,from,best.dir,best.flat,true).in){outer:for(const da of[0,.003,-.003,.007,-.007,.012,-.012])for(const df of[1,.96,1.04,.92,1.09])if(ghost(H,from,best.dir+da,best.flat*df,true).in){best.dir+=da;best.flat*=df;break outer}}
 return best}
/* bots follow how close YOUR ball finishes (collisions ignored), a little at a time */
/* bots also learn as the round goes on: loose on hole 1, sharpest on hole 18 */
const practice=()=>2.1-1.25*Math.min(hn,17)/17;
const level=()=>clamp(clamp(form/.064,.6,6)*practice(),.6,7);
function botShot(H,i,from){const B=BOTS[i],s=solve(H,from,B.over),k=level();return{dir:s.dir+gauss()*(.009+.065/H.L)*B.sa*k,flat:Math.max(.2,s.flat*(1+gauss()*.07*B.sv*k)),lag:clamp(gauss()*.14,-.4,.4)}}
/* ---------- sound ---------- */
let ac;function audio(){ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!="running")ac.resume();return ac}
try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(e){}
function blip(f0,f1,dur,vol,type,delay,at){if(muted||!ac)return;const t=at||ac.currentTime+(delay||0),o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+.005);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+dur+.02)}
function noise(dur,f0,f1,vol,q,delay,swell){if(muted||!ac)return;const t=ac.currentTime+(delay||0),n=Math.ceil(ac.sampleRate*dur),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type="bandpass";f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+dur*swell);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f).connect(g).connect(ac.destination);s.start(t)}
const sfx={cheer(){noise(2,700,1500,.3,.7,0,.3);noise(1.6,1900,2600,.12,1.5,.1,.35)},ooh(){noise(1,620,330,.3,3,0,.35);blip(420,250,.8,.1,"sawtooth")},tok(){blip(1500,900,.05,.3,"square");blip(260,90,.1,.45,"sine")},klak(v){blip(2900,2100,.035,Math.min(.4,.1+v*.2),"square");blip(1900,1500,.06,.2,"triangle")},
 cup(){[0,.07,.13].forEach((t,i)=>blip(520-i*90,260-i*40,.07,.3,"sine",t))},lip(){blip(900,500,.2,.18,"triangle")},
 kring(){for(let r=0;r<2;r++)for(let i=0;i<9;i++){const t=r*.55+i*.04;blip(2093,2080,.09,.14,"triangle",t);blip(2637,2620,.07,.09,"sine",t+.02)}[523,659,784,1047].forEach((f,i)=>blip(f,f,.3,.18,"triangle",1.15+i*.11))},
 sad(){[392,370,349,294].forEach((f,i)=>blip(f,i==3?f*.8:f,i==3?.6:.22,.16,"sawtooth",i*.24))},nobizz(){blip(196,185,.22,.22,"square");blip(147,120,.4,.22,"square",.24)},beep(f){blip(f,f,.14,.28,"square")}};
const TUNE=[72,0,76,79,0,76,81,79, 77,0,74,77,0,74,71,74, 72,0,76,79,0,84,83,79, 81,77,74,71,72,0,0,67],BASS=[48,53,48,43],midi=m=>440*Math.pow(2,(m-69)/12);
let beat=0,beatAt=0;setInterval(()=>{if(!ac||muted||document.hidden||ac.state!="running"){beatAt=0;return}const E=.2,soft=phase=="roll"?.3:1;if(beatAt<ac.currentTime)beatAt=ac.currentTime+.05;
 while(beatAt<ac.currentTime+.35){const i=beat%32,n=TUNE[i],b=BASS[i>>3],at=beatAt+(i%2?.03:0);if(n){blip(midi(n),midi(n),.16,.045*soft,"triangle",0,at);blip(midi(n+12),midi(n+12),.05,.015*soft,"sine",0,at)}
  if(i%2==0)blip(midi(b+(i%4?7:0))*1.1,midi(b+(i%4?7:0)),.14,.085*soft,"sine",0,at);else blip(1400,1000,.03,.018*soft,"square",0,at);beat++;beatAt+=E}},90);
for(const ev of["pointerdown","touchend","click","keydown"])document.addEventListener(ev,()=>{try{audio()}catch(e){}},true);
$("hM").onclick=()=>{muted=!muted;$("hM").textContent=muted?"🔇":"🔊"};
/* ---------- 3D ---------- */
const R=new THREE.WebGLRenderer({canvas:$("c"),antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color("#a9d9f5");scene.fog=new THREE.Fog("#a9d9f5",40,120);
const camera=new THREE.PerspectiveCamera(58,1,.05,400);const hemi=new THREE.HemisphereLight(0xffffff,0x3a6b32,.7);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff0c8,.55);sun.position.set(14,22,8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16});scene.add(sun);
const L=c=>new THREE.MeshLambertMaterial({color:c}),Bs=c=>new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide});
const Y=(p,o=0)=>hole.z(p[0],p[1])*VE+o,V=(p,o=0)=>new THREE.Vector3(p[0],Y(p,o),-p[1]);
let zoomLock=false,zoomUntil=0,zoomOn=false,world,aimLine,cross,flag,gridM,chevs=[],cam=null;
function add(geo,mat,par,x,y,z){const m=new THREE.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);(par||world).add(m);return m}
let grassTex,wordTex;
function grassTexture(){if(!grassTex){const c=document.createElement("canvas");c.width=c.height=256;const g=c.getContext("2d");g.fillStyle="#e4e4e4";g.fillRect(0,0,256,256);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<5200;i++){const x=r()*256,y=r()*256,v=r()<.5?150+r()*50|0:235+r()*20|0;g.strokeStyle="rgb("+v+","+v+","+v+")";g.lineWidth=1+r()*1.4;for(const ox of[0,-256,256])for(const oy of[0,-256,256]){g.beginPath();g.moveTo(x+ox,y+oy);g.lineTo(x+ox+(r()-.5)*4,y+oy-3-r()*6);g.stroke()}}
  grassTex=new THREE.CanvasTexture(c);grassTex.wrapS=grassTex.wrapT=THREE.RepeatWrapping;grassTex.repeat.set(30,30);grassTex.anisotropy=R.capabilities.getMaxAnisotropy()}
 return grassTex}
function paint(mid,right,up,w){if(!wordTex){const c=document.createElement("canvas");c.width=1024;c.height=256;const g=c.getContext("2d");g.textAlign="center";g.textBaseline="middle";g.font="900 italic 118px system-ui,-apple-system,sans-serif";g.lineJoin="round";g.lineWidth=16;g.strokeStyle="rgba(20,70,25,.85)";g.strokeText("KRING KRINGAN",512,132,990);g.fillStyle="#ffe04a";g.fillText("KRING KRINGAN",512,132,990);wordTex=new THREE.CanvasTexture(c);wordTex.anisotropy=R.capabilities.getMaxAnisotropy()}
 const geo=new THREE.PlaneGeometry(w,w/4,48,12),p=geo.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),q=[mid[0]+right[0]*a+up[0]*b,mid[1]+right[1]*a+up[1]*b];p.setXYZ(i,q[0],Y(q,.008),-q[1])}
 const t=wordTex.clone();t.needsUpdate=true;add(geo,new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.82,depthWrite:false,side:THREE.DoubleSide}))}
let signTex;
function board_(p,face,w){if(!signTex){const c=document.createElement("canvas");c.width=1024;c.height=256;const g=c.getContext("2d");g.fillStyle="#ffd21f";g.fillRect(0,0,1024,256);g.strokeStyle="#0f3d22";g.lineWidth=18;g.strokeRect(9,9,1006,238);g.fillStyle="#0f3d22";g.textAlign="center";g.textBaseline="middle";g.font="900 120px system-ui,-apple-system,sans-serif";g.fillText("KRING KRINGAN",512,136,950);signTex=new THREE.CanvasTexture(c);signTex.anisotropy=R.capabilities.getMaxAnisotropy()}
 const grp=new THREE.Group(),h=w/4;world.add(grp);grp.position.copy(V(p));grp.rotation.y=Math.atan2(face[0]-p[0],-(face[1]-p[1]));const t=signTex.clone();t.needsUpdate=true;
 add(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}),grp,0,.3+h/2,.012);add(new THREE.PlaneGeometry(w,h),Bs("#0f3d22"),grp,0,.3+h/2,-.012);for(const x of[-w*.42,w*.42])add(new THREE.CylinderGeometry(.03,.03,.7,8),L("#e8e8e8"),grp,x,.15,0)}
/* what happened, for the replay and the ball trails */
let close=[9,9,9,9],lipped=false,hist=[],replay=null,trails=[];const TRAIL=420;
function clearTrails(){for(const q of trails){q.born=[];q.n=0;q.last=null;q.m.geometry.setDrawRange(0,0)}}
function makeTrails(){trails=players.map(pl=>{const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(new Float32Array(TRAIL*18),3));const col=new Float32Array(TRAIL*24),c=new THREE.Color(pl.color);for(let k=0;k<TRAIL*6;k++)col.set([c.r,c.g,c.b,0],k*4);g.setAttribute("color",new THREE.BufferAttribute(col,4));g.setDrawRange(0,0);const m=add(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,side:THREE.DoubleSide,depthWrite:false}));m.frustumCulled=false;return{m,n:0,last:null,born:[]}})}
/* a trail stays solid for a moment, then melts away */
function fadeTrails(now){for(const q of trails){const c=q.m.geometry.attributes.color;for(let k=0;k<q.n;k++){const age=now-q.born[k],a=age<0?0:.7*clamp(1-(age-.8)/2.2,0,1);for(let j=0;j<6;j++)c.setW(k*6+j,a)}c.needsUpdate=true}}
function trail(i,p){const q=trails[i];if(!q.last){q.last=[...p];return}const dx=p[0]-q.last[0],dy=p[1]-q.last[1],d=Math.hypot(dx,dy);if(d<.07||q.n>=TRAIL)return;
 if(d<1){const nx=-dy/d*.012,ny=dx/d*.012,a=q.last,at=q.m.geometry.attributes.position,c=[[a[0]-nx,a[1]-ny],[a[0]+nx,a[1]+ny],[p[0]+nx,p[1]+ny],[p[0]-nx,p[1]-ny]];
  [0,1,2,0,2,3].forEach((k,j)=>at.setXYZ(q.n*6+j,c[k][0],Y(c[k],.012),-c[k][1]));at.needsUpdate=true;q.born[q.n]=clockNow();q.n++;q.m.geometry.setDrawRange(0,q.n*6)}q.last=[...p]}
function avatar(color,skin){const g=new THREE.Group(),body=new THREE.Group();g.add(body);const cyl=(a,b,h)=>new THREE.CylinderGeometry(a,b,h,12),sph=r=>new THREE.SphereGeometry(r,16,12),cast=m=>(m.castShadow=true,m);
 for(const x of[-.11,.11]){cast(add(cyl(.075,.075,.6),L("#2e3440"),body,x,.33,0));add(sph(.1),L("#ffffff"),body,x,.05,.04).scale.set(1,.6,1.5)}
 cast(add(cyl(.17,.24,.62),L(color),body,0,.93,0));cast(add(sph(.27),L(skin),body,0,1.5,0));cast(add(sph(.285),L(color),body,0,1.63,-.03)).scale.set(1,.6,1);add(cyl(.17,.17,.035),L(color),body,0,1.66,.23);
 for(const x of[-.09,.09])add(sph(.035),Bs("#161616"),body,x,1.48,.245);const mouth=add(new THREE.TorusGeometry(.07,.016,6,14,Math.PI),Bs("#7a2b22"),body,0,1.4,.255);mouth.rotation.z=Math.PI;
 const arms=new THREE.Group();arms.position.set(0,1.15,0);body.add(arms);for(const x of[-1,1]){const a=add(cyl(.05,.05,.52),L(skin),arms,x*.17,-.19,.16);a.rotation.set(-.6,0,x*.45)}
 const club=new THREE.Group();arms.add(club);add(cyl(.015,.015,.82),L("#d7dde3"),club,0,-.72,.46).rotation.x=-.35;add(new THREE.BoxGeometry(.18,.06,.09),L("#30343a"),club,0,-1.11,.6);
 const brows=[-.09,.09].map(x=>add(new THREE.BoxGeometry(.09,.022,.02),Bs("#2a1a10"),body,x,1.555,.255));
 g.scale.setScalar(.72);g.userData={body,arms,mouth,brows};return g}
/* each golfer celebrates their own way */
function dance(u,who,t){const a=u.arms,b=u.body;let jy=0;
 if(who==0){jy=Math.abs(Math.sin(t*6))*.45;b.rotation.y=t<2.4?t*5:0;a.rotation.x=-2.3+Math.sin(t*12)*.35}
 else if(who==1){jy=Math.abs(Math.sin(t*9))*.3;a.rotation.x=-1.4+Math.sin(t*9)*1.2;b.rotation.x=-.18}
 else if(who==2){b.rotation.z=Math.sin(t*3)*.28;a.rotation.x=-2.7;a.rotation.z=Math.sin(t*3)*.6;jy=Math.abs(Math.sin(t*3))*.08}
 else{b.position.x=Math.sin(t*2.2)*.5;b.rotation.y=Math.sin(t*4.4)*.7;a.rotation.x=-.4;a.rotation.z=t*11;jy=Math.abs(Math.sin(t*4.4))*.12}
 return jy}
function nameTag(text,color){const c=document.createElement("canvas");c.width=256;c.height=64;const g=c.getContext("2d");g.fillStyle=color;g.beginPath();g.moveTo(16,4);g.arcTo(252,4,252,60,26);g.arcTo(252,60,4,60,26);g.arcTo(4,60,4,4,26);g.arcTo(4,4,252,4,26);g.fill();g.fillStyle="#fff";g.font="800 30px system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(text,128,34,230);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));s.scale.set(.6,.15,1);return s}
const HEAT=[[40,70,255],[0,215,255],[255,245,70],[255,140,0],[255,35,35]];
const heat=t=>{t=clamp(t,0,1)*4;const i=Math.min(3,t|0),f=t-i;return HEAT[i].map((v,k)=>Math.round(v+(HEAT[i+1][k]-v)*f))};
let hLo=0,hSpan=1;const heatAt=p=>heat((hole.z(p[0],p[1])-hLo)/hSpan);
function heatRange(){let lo=1e9,hi=-1e9;const R_=hole.L+1;for(let x=-R_;x<=R_;x+=.3)for(let y=-R_;y<=R_;y+=.3){if(x*x+y*y>R_*R_)continue;const h=hole.z(hole.cup[0]+x,hole.cup[1]+y);lo=Math.min(lo,h);hi=Math.max(hi,h)}hSpan=Math.max(.02,hi-lo);hLo=(lo+hi-hSpan)/2}
const DAY=[{n:"Pagi",sky:"#a9d9f5",sun:"#fff0c8",si:.55,hi:.7,hc:"#ffffff",cloud:"#ffffff"},{n:"Sore",sky:"#f6a56b",sun:"#ffb05a",si:.65,hi:.55,hc:"#ffd9c0",cloud:"#ffd0b0"},{n:"Malam",sky:"#0c1834",sun:"#b9cbff",si:.4,hi:.62,hc:"#c4d4ff",cloud:"#26345c"}];
let crowd=[],clouds=[];const dayOf=()=>DAY[Math.min(2,hn/6|0)];
function scenery(rnd){const T=dayOf();scene.background.set(T.sky);scene.fog.color.set(T.sky);sun.color.set(T.sun);sun.intensity=T.si;hemi.intensity=T.hi;hemi.color.set(T.hc);
 const blob=(p,rx,ry,color,o)=>{const g=new THREE.CircleGeometry(1,28,0,6.2832),a=g.attributes.position,an=rnd()*6.28;for(let i=0;i<a.count;i++){const x=a.getX(i)*rx,y=a.getY(i)*ry,q=[p[0]+x*Math.cos(an)-y*Math.sin(an),p[1]+x*Math.sin(an)+y*Math.cos(an)];a.setXYZ(i,q[0],Y(q,o),-q[1])}add(g,Bs(color))};
 const ring=(k,n,d)=>{const a=(k+rnd()*.5)/n*6.283;return[Math.cos(a)*d,Math.sin(a)*d]};
 for(let i=0;i<5;i++){const p=ring(i,5,GR+2.2);blob(p,2.1,1.3,hn>=12?"#8d7f58":"#e8d596",.03)}
 for(let i=0;i<2;i++){const p=ring(i+.4,2,GR+3.4);blob(p,3.2,2.2,hn>=12?"#14305a":hn>=6?"#c98a70":"#3f9fd8",.05)}
 crowd=[];const shirts=["#e23b3b","#2468c8","#ffd21f","#ffffff","#8a4bd0","#ff8a1f"];
 for(let i=0;i<28;i++){const p=ring(i,28,GR+.7+rnd()*.5),g=new THREE.Group();world.add(g);g.position.copy(V(p));add(new THREE.CylinderGeometry(.13,.2,.62,8),L(shirts[i%6]),g,0,.31,0);add(new THREE.SphereGeometry(.15,8,6),L(["#f0bd93","#d99a6c","#b97a4e"][i%3]),g,0,.77,0);crowd.push({g,y:g.position.y,f:rnd()*6})}
 clouds=[];const puff=L(T.cloud);puff.fog=false;puff.emissive.set(T.cloud);puff.emissiveIntensity=.55;const ball=new THREE.SphereGeometry(1,10,8);
 for(let i=0;i<7;i++){const g=new THREE.Group();world.add(g);const a=i/7*6.283+rnd();g.position.set(Math.cos(a)*55,9+rnd()*9,Math.sin(a)*55);for(let k=0;k<4;k++){const m=add(ball,puff,g,(k-1.5)*2.2,rnd()*.8,rnd()*1.5);m.scale.set(2+rnd()*1.4,1.1+rnd()*.6,1.8)}clouds.push(g)}
 if(hn>=12){const st=[];for(let i=0;i<220;i++){const a=rnd()*6.283,e=.08+rnd()*1.3;st.push(Math.cos(a)*Math.cos(e)*90,Math.sin(e)*90,Math.sin(a)*Math.cos(e)*90)}const sg=new THREE.BufferGeometry();sg.setAttribute("position",new THREE.Float32BufferAttribute(st,3));const pm=new THREE.PointsMaterial({color:"#ffffff",size:2,sizeAttenuation:false,fog:false});world.add(new THREE.Points(sg,pm));
  for(let i=0;i<6;i++){const p=ring(i,6,GR+4.5),y=Y(p);add(new THREE.CylinderGeometry(.07,.1,5,8),L("#9aa4b2")).position.set(p[0],y+2.5,-p[1]);const lamp=Bs("#fff7c2");lamp.fog=false;add(new THREE.SphereGeometry(.42,10,8),lamp).position.set(p[0],y+5.1,-p[1])}}}
function animateScene(t,dt){const hop=phase=="result"&&winner>=0&&!replay;for(const c of crowd)c.g.position.y=c.y+(hop?Math.abs(Math.sin(t*7+c.f))*.35:0);
 for(const c of clouds){c.position.x+=dt*.5;if(c.position.x>65)c.position.x=-65}}
function build(seed){heatRange();if(world){scene.remove(world);world.traverse(o=>{o.geometry&&o.geometry.dispose();if(o.material){o.material.map&&o.material.map.dispose();o.material.dispose()}})}world=new THREE.Group();scene.add(world);
 const geo=new THREE.PlaneGeometry(56,56,224,224),pos=geo.attributes.position,col=[],c=new THREE.Color();
 for(let i=0;i<pos.count;i++){const p=[pos.getX(i),pos.getY(i)],sf=surface(p),g=hole.gr(...p),st=Math.floor((p[0]+p[1])/1.4)&1;pos.setZ(i,Y(p));c.set(sf==0?(st?"#519b39":"#47892f"):sf==1?"#3b7429":"#2c5c23").offsetHSL(0,0,clamp((g[0]-g[1])*2.2,-.1,.1));col.push(c.r,c.g,c.b)}
 geo.setAttribute("color",new THREE.Float32BufferAttribute(col,3));geo.computeVertexNormals();const gm=add(geo,new THREE.MeshLambertMaterial({vertexColors:true,map:grassTexture()}));gm.rotation.x=-Math.PI/2;gm.receiveShadow=true;
 /* grid every half metre, each point coloured by its height */
 const lp=[],lc=[],HW=.008,strip=(a,b,nx,ny)=>{const q=[[a[0]-nx,a[1]-ny],[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny],[b[0]-nx,b[1]-ny]];for(const i of[0,1,2,0,2,3]){lp.push(q[i][0],Y(q[i],.014),-q[i][1]);const k=heatAt(q[i]);lc.push(k[0]/255,k[1]/255,k[2]/255)}};
 const G_=Math.min(12,Math.ceil(hole.L+2)),cx=Math.round(hole.cup[0]*2)/2,cy=Math.round(hole.cup[1]*2)/2;
 for(let a=-G_;a<=G_;a+=1)for(let b=-G_;b<G_;b+=.25){strip([cx+a,cy+b],[cx+a,cy+b+.25],HW,0);strip([cx+b,cy+a],[cx+b+.25,cy+a],0,HW)}
 const lg=new THREE.BufferGeometry();lg.setAttribute("position",new THREE.Float32BufferAttribute(lp,3));lg.setAttribute("color",new THREE.Float32BufferAttribute(lc,3));gridM=add(lg,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,fog:false,transparent:true,opacity:.75,depthWrite:false}));gridM.visible=false;
 /* small arrows that slide downhill, only along the way to the hole */
 const cg=new THREE.BufferGeometry();cg.setAttribute("position",new THREE.Float32BufferAttribute([.07,0,0, -.04,0,-.075, -.012,0,0, .07,0,0, -.012,0,0, -.04,0,.075],3));chevs=[];
 for(let i=0;i<80;i++){const m=add(cg,new THREE.MeshBasicMaterial({color:"#ffffff",side:THREE.DoubleSide,transparent:true,depthWrite:false}));m.visible=false;m.scale.setScalar(1.35);chevs.push({m,t:(i*.37)%1})}
 /* name painted on the grass: beyond the hole and on both sides, clear of the putting lines */
 {const f=[-Math.cos(hole.base),-Math.sin(hole.base)],r=[f[1],-f[0]],c=hole.cup,d=hole.L,out=d*.4+3,at=(a,b)=>[c[0]+f[0]*a+r[0]*b,c[1]+f[1]*a+r[1]*b];
  paint(at(2.6,0),r,f,6);for(const k of[-1,1])paint(at(-d*.45,(out-.2)*k),[f[0]*k,f[1]*k],[-r[0]*k,-r[1]*k],Math.min(7,d+1.5));
  board_(at(4.6,0),c,4.6);for(const k of[-1,1]){board_(at(1.5,(out+1.3)*k),at(-d*.5,0),3.6);board_(at(-d*.75,(out+1.3)*k),at(-d*.4,0),3.6)}board_(at(-d-4,0),c,4.6)}
 add(new THREE.CircleGeometry(CUP,32),Bs("#0a0a0a")).rotation.x=-Math.PI/2;world.children[world.children.length-1].position.copy(V(hole.cup,.016));
 add(new THREE.RingGeometry(CUP,CUP+.012,40),Bs("#f4f4f4")).rotation.x=-Math.PI/2;world.children[world.children.length-1].position.copy(V(hole.cup,.017));
 flag=new THREE.Group();world.add(flag);flag.position.copy(V(hole.cup));add(new THREE.CylinderGeometry(.008,.008,1.9,8),L("#f4f4f4"),flag,0,.95,0);add(new THREE.PlaneGeometry(.45,.28),Bs("#e8312f"),flag,.23,1.76,0);
 let s=seed%99991+7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 scenery(rnd);
 for(let i=0;i<90;i++){const a=rnd()*6.283,d=19+rnd()*16,p=[Math.cos(a)*d,Math.sin(a)*d],h=2.5+rnd()*4;const t=add(new THREE.ConeGeometry(h*.3,h,7),L(rnd()<.5?"#1f5b31":"#2e7a3a"));t.position.copy(V(p,h/2))}
 for(let i=0;i<70;i++){const a=rnd()*6.283,d=GR+1.5+rnd()*3,p=[Math.cos(a)*d,Math.sin(a)*d];add(new THREE.SphereGeometry(.12,8,6),L(pick(["#ffd83b","#ff6f91","#ffffff","#ff9f43"]))).position.copy(V(p,.1))}
 aimLine=add(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:"#ffffff",transparent:true,opacity:.85}));
cross=add(new THREE.RingGeometry(.045,.062,32),Bs("#ffe04a"));cross.rotation.x=-Math.PI/2;
 players.forEach((pl,i)=>{pl.g=avatar(pl.color,pl.skin);world.add(pl.g);pl.tag=nameTag(pl.name,pl.color);world.add(pl.tag);
  pl.m=add(new THREE.SphereGeometry(1,18,12),L(i?pl.color:"#ffffff"));pl.m.castShadow=true;pl.ring=add(new THREE.RingGeometry(.055,.072,24),Bs(i?pl.color:"#ffffff"));pl.ring.rotation.x=-Math.PI/2;pl.swing=0;pl.jump=0});
 makeTrails();cam=null}
/* ---------- multiplayer: the host runs the game, the others send shots and draw what it sends ---------- */
let mode="solo",mi=0,peer=null,conns=[],hostConn=null,seatList=[],room="",myStart=0,locked=false,mpShots={},betEnds=0,sentAt=0,sounds=[],chooser=0,overFlag=false;
const canon=l=>(l+mi)%4,loc=c=>(c-mi+4)%4,rot=a=>[0,1,2,3].map(l=>a[canon(l)]),multi=()=>mode!="solo";
const humans=()=>seatList.map((q,i)=>q&&!q.bot&&!q.gone?i:-1).filter(i=>i>=0);
const send=(c,m)=>{try{c&&c.open&&c.send(m)}catch(e){}},cast=m=>conns.forEach(c=>c&&send(c,m));
const cleanName=n=>String(n||"").replace(/[\u0000-\u001f]/g,"").trim().slice(0,12)||"Pemain";
const maxBet=()=>MAXBET;
function dropNet(){const p=peer;peer=null;conns=[];hostConn=null;mode="solo";mi=0;locked=false;seatList=[];if(p)try{p.destroy()}catch(e){}}
function netFail(t){dropNet();phase="menu";modal("<h2>Multiplayer putus</h2><p>"+t+"</p><button class='main' id='again'>Kembali</button>");$("again").onclick=()=>{dropNet();startScreen()}}
/* same-network only: STUN, no TURN relay (the PeerJS default relay is dead and only slows failure) */
const PEERCFG=window.PEERCFG||{config:{iceServers:[{urls:"stun:stun.l.google.com:19302"}]}};
function newPeer(id){if(typeof Peer=="undefined")throw new Error("nolib");return id?new Peer(id,PEERCFG):new Peer(PEERCFG)}
function hostRoom(){dropNet();const A="ABCDEFGHJKMNPQRSTUVWXYZ23456789";room=Array.from({length:5},()=>A[Math.random()*A.length|0]).join("");
 modal("<p>Menyiapkan room…</p>");try{peer=newPeer("kringkringan-"+room)}catch(e){return netFail("Komponen multiplayer gagal dimuat.")}mode="host";mi=0;seatList=[{name:me.name,color:me.color},null,null,null];
 const p=peer,wait=setTimeout(()=>{if(peer===p&&!p.open)netFail("Server penghubung tidak bisa dijangkau. Multiplayer hanya jalan di website dengan internet.")},12000);
 p.on("open",()=>{clearTimeout(wait);lobby()});p.on("disconnected",()=>{if(peer===p&&!p.destroyed)try{p.reconnect()}catch(e){}});
 p.on("error",e=>{if(peer===p&&phase=="menu"&&!conns.some(Boolean))netFail("Gagal membuat room ("+esc(e.type||"error")+").")});
 p.on("connection",c=>{c.seen=Date.now();c.on("data",m=>hostData(c,m));c.on("close",()=>leave(c));c.on("error",()=>leave(c))})}
function leave(c){const i=conns.indexOf(c);if(i<0||mode!="host")return;conns[i]=null;
 if(phase=="menu"&&overFlag){seatList[i].gone=true;return}
 if(phase=="menu"&&!seatList.started){seatList[i]=null;lobby();return}
 seatList[i].gone=true;say(esc(seatList[i].name)+" keluar, diganti bot");
 if(phase=="bet"&&chooser==i)newHole()}
function hostData(c,m){c.seen=Date.now();if(!m||mode!="host"||m.t=="hb")return;const i=conns.indexOf(c);
 if(m.t=="join"){if(i>=0)return;const k=seatList.findIndex((q,n)=>n&&!q);if(seatList.started||k<0){send(c,{t:"no",why:seatList.started?"Game sudah mulai.":"Room penuh."});return}
  conns[k]=c;const used=seatList.filter(Boolean).map(q=>q.color);seatList[k]={name:cleanName(m.name),color:COLORS.includes(m.color)&&!used.includes(m.color)?m.color:COLORS.find(x=>!used.includes(x))};lobby();return}
 if(i<0)return;
 if(m.t=="bet"&&phase=="bet"&&chooser==i&&Number.isFinite(m.bet)){bet=clamp(Math.round(m.bet/STEP)*STEP,STEP,maxBet());if(m.lock)hostAim();else{preview();hud();cast({t:"preview",bet})}}
 if(m.t=="shot"&&(phase=="aim"||phase=="roll")&&m.hn===hn&&Number.isFinite(m.aim)&&Number.isFinite(m.flat)&&!launched[i]){shots[i]={dir:m.aim,flat:clamp(m.flat,.05,maxPower()),soft:!!m.soft};launch(i)}}
function lobbyList(list){return"<table>"+list.map((q,i)=>"<tr><td style='text-align:left'>"+(q?"<span class='dot' style='background:"+q.color+"'></span>"+esc(q.name)+(i==0?" <small>host</small>":""):"<span style='opacity:.5'>Kosong (diisi bot "+esc(BOTS[i-1].n)+")</span>")+"</td></tr>").join("")+"</table>"}
function lobby(){const list=seatList.slice(0,4),n=list.filter(Boolean).length,link=location.protocol.startsWith("http")?location.origin+location.pathname+"?room="+room:"";
 modal("<p>Kode room</p><h1 style='letter-spacing:.15em'>"+room+"</h1>"+lobbyList(list)+"<p><small>Jangan tutup atau pindah aplikasi terlalu lama, HP kamu jadi servernya. Semua pemain harus di WiFi yang sama.</small></p><button class='main' id='share'>Bagikan "+(link?"link":"kode")+"</button><button class='main' id='go'"+(n<2?" disabled style='opacity:.4'":"")+">"+(n<2?"Menunggu teman…":"Mulai ▶ ("+n+" pemain)")+"</button><button class='main' id='back' style='background:#777'>Batal</button>");
 cast({t:"lobby",list,room});
 $("share").onclick=()=>{const text="Main Kring Kringan yuk! Kode room: "+room+(link?"\n"+link:"");if(navigator.share)navigator.share({text}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(text).then(()=>$("share").textContent="Tersalin ✓")};
 $("back").onclick=()=>{dropNet();startScreen()};
 $("go").onclick=()=>{if(seatList.filter(Boolean).length<2)return;seatList=seatList.map((q,i)=>q||{name:BOTS[i-1].n,color:BOTS[i-1].c,bot:true});seatList.started=true;closeModal();money=[START,START,START,START];wins=[0,0,0,0];hn=0;bet=STEP;form=.09;log=[];newHole()}}
function joinRoom(code){dropNet();room=code;modal("<p>Menyambung ke room <b>"+esc(code)+"</b>…</p><button class='main' id='back' style='background:#777'>Batal</button>");$("back").onclick=()=>{dropNet();startScreen()};
 try{peer=newPeer()}catch(e){return netFail("Komponen multiplayer gagal dimuat.")}mode="join";const p=peer;
 const wait=setTimeout(()=>{if(peer===p&&!(hostConn&&hostConn.open))netFail("Tidak bisa tersambung. Pastikan semua HP terhubung ke WiFi yang sama (bukan data seluler), kodenya benar, dan host masih membuka game.")},15000);
 p.on("error",e=>{if(peer===p&&!(hostConn&&hostConn.open))netFail(e.type=="peer-unavailable"?"Room "+esc(code)+" tidak ditemukan.":"Gagal menyambung ("+esc(e.type||"error")+").")});
 p.on("open",()=>{if(hostConn)return;const c=hostConn=p.connect("kringkringan-"+code,{reliable:true,serialization:"json"});
  c.on("open",()=>{clearTimeout(wait);c.seen=Date.now();send(c,{t:"join",name:me.name,color:me.color})});c.on("data",m=>{if(peer===p)joinData(m)});c.on("close",()=>{if(peer===p&&!overFlag)netFail("Host keluar, game selesai.")})})}
function joinData(m){if(hostConn)hostConn.seen=Date.now();if(!m||m.t=="hb")return;
 if(m.t=="no")netFail(esc(m.why));
 else if(m.t=="lobby"){overFlag=false;modal("<p>Room <b>"+esc(m.room)+"</b></p>"+lobbyList(m.list)+"<p>Menunggu host menekan Mulai…</p><button class='main' id='back' style='background:#777'>Keluar</button>");$("back").onclick=()=>{dropNet();startScreen()}}
 else if(m.t=="bet"){closeModal();if(m.hn==0)log=[];mi=m.you;seatList=m.seats;seatList.started=true;money=rot(m.money);wins=rot(m.wins);hn=m.hn;seedBase=m.seed;bet=m.bet;chooser=m.chooser;openBet()}
 else if(m.t=="preview"){bet=m.bet;preview();hud()}
 else if(m.t=="aim"){bet=m.bet;preview();startAim()}
 else if(m.t=="s"){if(phase!="roll"&&phase!="aim")return;rot(m.b).forEach((q,i)=>{const b=balls[i];b.p=[q[0],q[1]];b.v=[q[2],q[3]];if(q[4]&&!b.in){b.in=true;b.sunkAt=clockNow()}if(q[5]&&!launched[i]){launched[i]=true;b.moved=true;players[i].swing=.01;stand(players[i],spotOf(i),q[6]);sfx.tok()}});
   for(const e of m.e){if(e=="cup")sfx.cup();else if(e=="lip")sfx.lip();else sfx.klak(e)}}
 else if(m.t=="result"){if(phase!="roll"&&phase!="aim")return;rot(m.b).forEach((q,i)=>{balls[i].p=[q[0],q[1]];balls[i].v=[0,0];balls[i].in=!!q[4]});const before=money[0];money=rot(m.money);wins=rot(m.wins);overFlag=m.over;showResult(m.winner<0?-1:loc(m.winner),m.inn,before,m.quote)}
 else if(m.t=="end"){overFlag=true;finish()}}
const QUIET=20000;setInterval(()=>{const now=Date.now();if(mode=="host"){cast({t:"hb"});for(const c of[...conns])if(c&&now-c.seen>QUIET){leave(c);try{c.close()}catch(e){}}}
 else if(mode=="join"&&hostConn&&hostConn.open){send(hostConn,{t:"hb"});if(now-hostConn.seen>QUIET&&!overFlag)netFail("Sambungan ke host terputus.")}},2000);
const spotOf=i=>hole.spots[(canon(i)+hn%4)%4];
function hostAim(){if(!multi()){startAim();return}cast({t:"aim",bet});preview();startAim()}
/* host: bots hit at their own moment, late players get a soft tap */
function hostTurns(t){const all=humans().every(i=>launched[i]);
 for(let i=0;i<4;i++){if(launched[i])continue;const q=seatList[i];
  if(q.bot||q.gone){if(all)botAt[i]=Math.min(botAt[i],t+.1+Math.random()*.3);if(t>=botAt[i]){shots[i]=botShot(hole,i-1,balls[i].p);launch(i)}}
  else if(t>aimEnd+3){shots[i]={dir:headTo(balls[i].p,hole.cup),flat:hole.L*.22,soft:true};launch(i)}}}
function roll(t,dt){const n=Math.max(1,Math.ceil(dt*480));for(let k=0;k<n;k++){balls.forEach((b,i)=>{if(!launched[i])return;const r=rollOne(hole,b,dt/n,true);if(r==2){b.sunkAt=t;sfx.cup();sounds.push("cup")}else if(r==3){sfx.lip();sounds.push("lip")}});
  /* a ball that has not been hit yet cannot be knocked away */
  const c=collide(balls.filter((b,i)=>launched[i]));if(c>.05){sfx.klak(c);sounds.push(c)}}}
const allStopped=t=>launched.filter(Boolean).length==4&&(balls.every(b=>b.in||(!b.v[0]&&!b.v[1]))||t-lastLaunch>25);
const pack=()=>balls.map((b,i)=>[b.p[0],b.p[1],b.v[0],b.v[1],b.in?1:0,launched[i]?1:0,shots[i]?shots[i].dir:0]);
/* ---------- screens ---------- */
function modal(html){$("card").innerHTML=html;$("modal").style.display="flex"}
const closeModal=()=>$("modal").style.display="none";
function foot(html){$("foot").innerHTML=html}
function say(t){$("msg").style.display=t?"block":"none";$("msg").innerHTML=t||""}
function big(t,color,size){const b=$("big");b.style.top=phase=="result"?"9%":"26%";b.textContent=t;b.style.color=color||"#fff";b.style.fontSize=(size||96)+"px";b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop")}
function hud(){$("hH").textContent=(hn+1)+"/18";$("hB").textContent=rp(money[0]);$("hT").textContent=phase=="bet"||phase=="menu"?"-":rp(bet)}
function seats(){players=multi()&&seatList.started?rot(seatList).map((q,l)=>({name:q.name,color:q.color,skin:q.bot?BOTS[canon(l)-1].skin:"#e8b48a",bot:q.bot?canon(l)-1:undefined})):[{name:me.name,color:me.color,skin:"#e8b48a"},...BOTS.map((b,i)=>({name:b.n,color:b.c,skin:b.skin,bot:i}))]}
let seedBase=1;
function place(){balls=players.map((p,i)=>mkBall(spotOf(i)));myStart=spotOf(0);aim=headTo(balls[0].p,hole.cup);power=hole.L;winner=-1;
 players.forEach((pl,i)=>{stand(pl,balls[i].p,headTo(balls[i].p,hole.cup));pl.swing=0})}
function stand(pl,p,dir){const f=[-Math.sin(dir),Math.cos(dir)],side=[f[1],-f[0]];pl.home=[p[0]-side[0]*.42,p[1]-side[1]*.42];pl.g.position.copy(V(pl.home));
 /* face the ball, side on to the line */pl.g.rotation.y=Math.atan2(side[0],-side[1])}
function newHole(){seedBase=(Math.random()*2e9|0)+hn*7919;bet=clamp(bet,STEP,maxBet());if(mode=="host"){const h=humans();chooser=h[hn%h.length];conns.forEach((c,i)=>c&&send(c,{t:"bet",you:i,seats:seatList,money,wins,hn,seed:seedBase,bet,chooser}))}openBet()}
function openBet(){pin=0;phase="bet";locked=false;betEnds=clockNow()+30;seats();preview();if(!multi()||chooser==mi){betUI();say("Hole "+(hn+1)+" · "+dayOf().n+" · pasang bet dulu")}else{hud();say("Hole "+(hn+1));foot("<div class='row' style='font-weight:800'>"+esc(seatList[chooser].name)+" lagi pasang bet…</div>")}big("");$("timer").style.display="none";$("read").style.display="none";$("gauge").style.display="none"}
function preview(){hole=makeHole(bet,seedBase);build(seedBase);place();miniMap()}
function betUI(){const max=maxBet(),T=tierOf(bet);hud();
 foot("<div class='row'><button id='bm' aria-label='Kurangi bet'>−100rb</button><div class='amt'><b>"+rp(bet)+"</b><span>"+T.n+" · "+hole.L.toFixed(1)+" m · menang +"+rp(bet*3)+"</span></div><button id='bp' aria-label='Tambah bet'>+100rb</button></div><div class='row'><button id='bmin'>Min</button><button id='b1'>1 jt</button><button id='b3'>3 jt</button><button id='ball'>Maks</button><button id='lock' class='go wide'>Pasang ▶</button></div>");
 const set=v=>{bet=clamp(Math.round(v/STEP)*STEP,STEP,max);preview();betUI();if(mode=="host")cast({t:"preview",bet});else if(mode=="join")send(hostConn,{t:"bet",bet})};
 $("bm").onclick=()=>set(bet-STEP);$("bp").onclick=()=>set(bet+STEP);$("bmin").onclick=()=>set(STEP);$("b1").onclick=()=>set(1000000);$("b3").onclick=()=>set(3000000);$("ball").onclick=()=>set(max);$("lock").onclick=()=>{if(mode=="join"){send(hostConn,{t:"bet",bet,lock:true});$("lock").disabled=true}else hostAim()}}
const VIEWS=["Posisiku","Belakang pin","Atas","Keliling"];const mirror=()=>view==1?-1:1;
function startAim(){close=[9,9,9,9];lipped=false;launched.length=0;shots=[];sounds=[];simT=0;hist=[];replay=null;clearTrails();botAt=[0,1,2,3].map(()=>clockNow()+3+Math.random()*9);phase="aim";locked=false;view=0;zoomLock=false;zoomUntil=0;power=0;aimEnd=clockNow()+AIMTIME;lastSec=99;hud();say("Geser ← → bidik · tarik ↓ lalu <b>lepas</b>");$("timer").style.display="block";$("read").style.display="block";
 foot("<div class='row'><button id='al' aria-label='Bidik kiri'>◀</button><button id='vw' class='wide'></button><button id='zm' class='wide'>🔍 Zoom</button><button id='ar' aria-label='Bidik kanan'>▶</button></div><div class='row' style='font-size:12px;opacity:.85;text-align:center'>Tarik layar ke bawah untuk tenaga, lepas untuk memukul.<br>Batal: dorong balik ke atas.</div>");
 const n=s=>{aim+=s*mirror()*Math.atan(.02/hole.L);if(view==0)zoomUntil=clockNow()+1.6;ui()};$("zm").onclick=()=>{zoomLock=!zoomLock;zoomUntil=0;if(zoomLock){view=0;label()}$("zm").textContent=zoomLock?"🔍 Zoom: ON":"🔍 Zoom";ui()};$("al").onclick=()=>n(1);$("ar").onclick=()=>n(-1);
 const label=()=>$("vw").textContent="👁 "+VIEWS[view];$("vw").onclick=()=>{view=(view+1)%4;if(view){zoomLock=false;zoomUntil=0;$("zm").textContent="🔍 Zoom"}label();ui()};label();ui()}
const maxPower=()=>hole.L*1.8+1;
function ui(){if(phase!="aim")return;const b=balls[0].p,d=hole.L,dz=(hole.z(...hole.cup)-hole.z(...b))*100,u=[(hole.cup[0]-b[0])/d,(hole.cup[1]-b[1])/d];let side=0;
 for(let i=0;i<20;i++){const q=hole.gr(b[0]+u[0]*d*(i+.5)/20,b[1]+u[1]*d*(i+.5)/20);side+=(q[0]*u[1]-q[1]*u[0])/20}
 const off=Math.tan(clamp(aim-headTo(b,hole.cup),-1.2,1.2))*d;
 $("read").innerHTML="<b>"+d.toFixed(1)+" m</b>"+(Math.abs(dz)<2?"Datar":dz>0?"▲ nanjak "+Math.round(dz)+" cm":"▼ turun "+Math.round(-dz)+" cm")+"<br>Break "+(Math.abs(side)<.002?"lurus":(side>0?"ke kiri ":"ke kanan ")+Math.abs(side*100).toFixed(1)+"%")+"<br>Bidik "+(Math.abs(off)<.03?"ke hole":Math.round(Math.abs(off)*100)+" cm "+(off>0?"kiri":"kanan"))+(view==2?"<div style='height:7px;border-radius:4px;margin-top:5px;background:linear-gradient(90deg,#2846ff,#00d7ff,#fff546,#ff8c00,#ff2323)'></div><div style='display:flex;justify-content:space-between;font-size:10px'><span>rendah</span><span>tinggi</span></div>":"<div style='margin-top:4px;font-size:11px;font-weight:800'>› datar <span style='color:#ffd21f'>› sedang</span> <span style='color:#ff5a4f'>› curam</span></div>");
 const max=maxPower(),g=$("gauge");g.style.display="block";g.innerHTML="<i style='height:"+(power/max*186)+"px'></i><u style='bottom:"+(2+d/max*186)+"px'></u><span style='bottom:"+(d/max*186-6)+"px'>hole</span><span style='bottom:-18px;left:0'>"+(power?power.toFixed(1)+" m":"tarik")+"</span>"}
let shots=[],auto=false;
function strike(flat,timedOut){if(phase!="aim"||locked)return;
 if(multi()){locked=true;drag=null;$("gauge").style.display="none";foot("<div class='row' style='font-weight:800'>Siap! Menunggu pemain lain… ⏳</div>");
  if(mode=="join")send(hostConn,{t:"shot",hn,aim,flat,soft:timedOut});else{shots[0]={dir:aim,flat,soft:timedOut};launch(0)}beginRoll(timedOut);return}
 shots=[{dir:aim,flat,lag:0,soft:timedOut}];for(let i=1;i<4;i++){const b=botShot(hole,i-1,balls[i].p);b.lag=Math.random()*.3;shots.push(b)}beginRoll(timedOut)}
function beginRoll(timedOut){$("read").style.display="none";phase="roll";view=0;locked=false;auto=timedOut;drag=null;hitAt=clockNow();lastSec=99;$("timer").style.display="none";$("gauge").style.display="none";
 say(timedOut?"Waktu habis! Bolamu dipukul pelan banget":"");
 foot("<div class='row' style='font-weight:800'>Bola jalan… 👀</div>");lead=[-Math.sin(aim),Math.cos(aim)];update(0)}
/* ---------- each frame of logic ---------- */
const launched=[];let lastLaunch=0,botAt=[];
function launch(i){const s=shots[i];launched[i]=true;lastLaunch=clockNow();balls[i].v=velocity(s.dir,s.flat);balls[i].moved=true;players[i].swing=.01;stand(players[i],balls[i].p,s.dir);sfx.tok()}
function update(dt){const t=clockNow();
 if(phase=="bet"&&mode=="host"&&chooser!=0&&t>betEnds)hostAim();
 if(phase=="aim"){const left=aimEnd-t,s=Math.ceil(left);$("timer").textContent=Math.max(0,s);$("timer").classList.toggle("hot",s<=5);if(s!=lastSec){lastSec=s;if(s<=5&&s>0)sfx.beep(660)}if(left<=0&&!locked){if(multi())aim=headTo(balls[0].p,hole.cup);strike(hole.L*.22,true)}}
 const live=phase=="aim"||phase=="roll";
 if(live&&mode=="join")balls.forEach((b,i)=>{if(!b.in&&launched[i]){b.p[0]+=b.v[0]*dt;b.p[1]+=b.v[1]*dt}})
 if(live&&mode=="host"){hostTurns(t);roll(t,dt);if(t-sentAt>.04&&launched.some(Boolean)){sentAt=t;cast({t:"s",b:pack(),e:sounds.splice(0,6)})}if(allStopped(t))settle()}
 if(phase=="roll"&&mode=="solo"){const off=t-hitAt;for(let i=0;i<4;i++)if(!launched[i]&&off>=shots[i].lag)launch(i);roll(t,dt);if(allStopped(t))settle()}
 if(phase=="result")celebT+=dt}
function settle(){const inn=balls.map((b,i)=>b.in?i:-1).filter(i=>i>=0),W=inn.length==1?inn[0]:-1,before=money[0];
 /* your form: where your ball would have finished with nobody in the way */
 const people=multi()?humans():[0],qs=people.filter(i=>shots[i]&&!shots[i].soft).map(i=>{const g=ghost(hole,spotOf(i),shots[i].dir,shots[i].flat,true);return g.in?0:Math.min(.8,dist(g.p,hole.cup)/hole.L)});
 if(qs.length)form=form*.7+qs.reduce((x,y)=>x+y)/qs.length*.3;
 if(W>=0){for(let i=0;i<4;i++)money[i]+=i==W?bet*3:-bet;wins[W]++}
 const quote=W>=0&&players[W].bot!==undefined?pick(BOTS[players[W].bot].win):"",over=hn>=17;
 overFlag=over;if(mode=="host")cast({t:"result",b:pack(),money,wins,winner:W,inn:inn.length,quote,over});showResult(W,inn.length,before,quote)}
function showResult(W,innN,before,quote){phase="result";celebT=0;winner=-1;drag=null;big("");say("");$("read").style.display="none";$("gauge").style.display="none";$("timer").style.display="none";
 const sunk=balls.filter(b=>b.in),first=sunk.length?Math.min(...sunk.map(b=>b.sunkAt)):0,go=()=>reveal(W,innN,before,quote);
 if(!sunk.length||hist.length<3){go();return}
 const from=Math.max(hist[0].t,first-1.8),to=Math.min(hist[hist.length-1].t,first+.7);replay={t:from,to,go};big("REPLAY","#fff",40);
 foot("<div class='row'><button id='skip' class='wide'>Lewati replay ⏭</button></div>");$("skip").onclick=endReplay}
function endReplay(){if(!replay)return;const go=replay.go;replay=null;cam=null;big("");go()}
function reveal(W,innN,before,quote){celebT=0;winner=W;if(W>=0)sfx.cheer();
 /* everyone walks up to the hole: winner in front, the rest behind */
 const v=[Math.cos(hole.base),Math.sin(hole.base)],w=[-v[1],v[0]],at=(f,r)=>[hole.cup[0]+v[0]*f+w[0]*r,hole.cup[1]+v[1]*f+w[1]*r];let k=0;
 players.forEach((pl,i)=>{const spot=winner<0?at(-.3,(i-1.5)*.62):i==winner?at(.7,0):at(-.9,[-.75,0,.75][k++]);pl.home=spot;pl.g.position.copy(V(spot));pl.g.rotation.y=Math.atan2(v[0],-v[1]);pl.swing=0});
 log.push({w:winner,bet,inn:innN,h:hn+1,L:hole.L,mine:balls[0].in,lip:lipped&&!balls[0].in});hud();say("");
 const head=W==0?"KRING! KRING! 🔔":W>0?esc(players[W].name)+" menang":"NO BIZZ",sub=W==0?"Kamu masuk sendirian · <b>+"+rp(money[0]-before)+"</b>":W>0?"Kamu bayar <b>"+rp(bet)+"</b>"+(quote?" · <i>“"+esc(quote)+"”</i>":""):innN?innN+" bola masuk, saling hapus":"Nggak ada yang masuk";
 if(W==0){sfx.kring();big("KRING!","#ffe04a",72)}else if(W>0){sfx.sad();big("💸")}else{sfx.nobizz();big("NO BIZZ","#ff8a7a",60)}
 let fx="";if(W==0)for(let i=0;i<44;i++)fx+="<i style='left:"+(i*137%100)+"%;animation-delay:"+(i%14)*.11+"s'>"+["🔔","💰","🎉","✨","💵"][i%5]+"</i>";
 foot("<div class='row'><div class='amt'><b style='font-size:20px'>"+head+"</b><span style='font-size:13px'>"+sub+"</span></div></div><div class='row'>"+(mode=="join"?"<span style='font-weight:800'>Menunggu host lanjut…</span>":"<button id='next' class='go wide'>"+(overFlag?"Lihat hasil ▶":"Hole berikutnya ▶")+"</button>")+"</div>"+(fx?"<div class='fx'>"+fx+"</div>":""));
 if(W!=0&&winner!=0&&shots.length){const lose=balls[0].in?"Masuk bareng, hapus!":dist(balls[0].p,hole.cup)<.3?"Nyaris banget!":"Bolamu sisa "+dist(balls[0].p,hole.cup).toFixed(1)+" m";say(lose)}
 if(mode!="join")$("next").onclick=()=>{if(overFlag){cast({t:"end"});finish()}else{hn++;newHole()}}}
function board(){return"<table>"+players.map((p,i)=>({p,i})).sort((a,b)=>money[b.i]-money[a.i]).map(({p,i})=>"<tr class='"+(i?"":"me")+"'><td><span class='dot' style='background:"+p.color+"'></span>"+esc(p.name)+" <small>"+wins[i]+"x menang</small></td><td>"+rp(money[i])+"</td></tr>").join("")+"</table>"}
/* who paid whom: money only moves between you and an opponent when one of you wins the hole */
function summary(){const vs=[0,1,2,3].map(i=>({i,got:0,paid:0}));for(const l of log){if(l.w==0)for(let i=1;i<4;i++)vs[i].got+=l.bet;else if(l.w>0)vs[l.w].paid+=l.bet}
 const won=log.filter(l=>l.w==0),mine=log.filter(l=>l.mine),far=mine.length?Math.max(...mine.map(l=>l.L)):0,top=won.length?won.reduce((a,b)=>b.bet>a.bet?b:a):null;
 return{vs:vs.slice(1),net:money[0],rank:1+money.filter(m=>m>money[0]).length,stats:[["Hole kamu menangkan",won.length+" dari "+log.length],["Bolamu masuk",mine.length+"x"],["Putt masuk terjauh",far?far.toFixed(1)+" m":"-"],["Lip out",log.filter(l=>l.lip).length+"x"],["Menang terbesar",top?"+"+rp(top.bet*3)+" (hole "+top.h+")":"-"],["No bizz",log.filter(l=>l.w<0).length+" hole"]]}}
const signed=n=>(n>0?"+":"")+rp(n);
const verdict=n=>n>0?"Kamu menang "+rp(n):n<0?"Kamu kalah "+rp(-n):"Impas";
function finish(){phase="menu";const S=summary();
 modal("<h2>"+(S.net>0?"🤑 Cuan!":S.net<0?"😅 Tekor":"😐 Impas")+"</h2><p>Peringkat "+S.rank+" dari 4</p><h1>"+signed(S.net)+"</h1>"
 +"<p><b>Lawan per lawan</b></p><table>"+S.vs.map(v=>{const n=v.got-v.paid;return"<tr><td><span class='dot' style='background:"+players[v.i].color+"'></span>"+esc(players[v.i].name)+"<br><small>dapat "+rp(v.got)+" · bayar "+rp(v.paid)+"</small></td><td>"+(n>0?"Menang "+rp(n):n<0?"Kalah "+rp(-n):"Impas")+"</td></tr>"}).join("")+"</table>"
 +"<p><b>Skor akhir</b></p>"+board()+"<p><b>Statistik kamu</b></p><table>"+S.stats.map(r=>"<tr><td>"+r[0]+"</td><td>"+r[1]+"</td></tr>").join("")+"</table><div id='story'></div><p><small>Semua uang di game ini uang mainan.</small></p><button class='main' id='share' style='background:#b0306f'>📸 Share ke IG Story</button><button class='main' id='again'>Main lagi ▶</button>");
 $("card").scrollTop=0;$("share").onclick=share;$("again").onclick=()=>{dropNet();startScreen()};
 if(multi()){$("again").textContent="Keluar";const q=document.createElement(mode=="host"?"button":"p");if(mode=="host"){q.className="main";q.textContent="🔁 Main lagi di room ini";q.onclick=rematch}else q.innerHTML="<b>Menunggu host kalau mau main lagi…</b>";$("again").before(q)}}
/* same room, same friends: free the bot seats and go back to the lobby */
function rematch(){seatList=seatList.map(q=>q&&!q.bot&&!q.gone?q:null);overFlag=false;phase="menu";lobby()}
function storyCanvas(){const S=summary(),c=document.createElement("canvas");c.width=1080;c.height=1920;const g=c.getContext("2d");
 const bg=g.createLinearGradient(0,0,0,1920);bg.addColorStop(0,"#17663a");bg.addColorStop(1,"#07251a");g.fillStyle=bg;g.fillRect(0,0,1080,1920);
 const txt=(t,x,y,size,color,align,w)=>{g.font="900 "+size+"px system-ui,-apple-system,sans-serif";g.fillStyle=color;g.textAlign=align||"center";g.fillText(t,x,y,w||960)};
 g.fillStyle="#ffd21f";g.fillRect(90,230,900,170);txt("KRING KRINGAN",540,345,92,"#0f3d22","center",860);
 txt(me.name=="Kamu"?"Hasil 18 hole":me.name+" · 18 hole",540,480,48,"#ffffff");txt(signed(S.net),540,630,136,S.net<0?"#ff8a7a":"#ffe04a");txt("Peringkat "+S.rank+" dari 4",540,700,46,"#cfe8d8");
 let y=820;const head=t=>{txt(t,90,y,40,"#ffd21f","left");y+=70},row=(a,b,dot)=>{if(dot){g.fillStyle=dot;g.beginPath();g.arc(106,y-15,15,0,7);g.fill()}txt(a,dot?140:90,y,44,"#ffffff","left",520);txt(b,990,y,44,"#ffffff","right",400);y+=68};
 head("LAWAN PER LAWAN");for(const v of S.vs){const n=v.got-v.paid;row(players[v.i].name,n>0?"menang "+rp(n):n<0?"kalah "+rp(-n):"impas",players[v.i].color)}
 y+=40;head("STATISTIK");for(const r of S.stats)row(r[0],r[1]);
 txt("Uang mainan · bukan judi",540,1700,34,"#9fc4ad");return c}
/* phones that can hand a picture to Instagram get the share sheet; the rest get the picture to save */
function share(){const c=storyCanvas(),url=c.toDataURL("image/png"),show=()=>{$("story").innerHTML="<img alt='Hasil Kring Kringan' style='width:100%;border-radius:12px;-webkit-touch-callout:default' src='"+url+"'><p><small>Tekan lama gambarnya untuk simpan, lalu unggah ke IG Story.</small></p>";$("story").scrollIntoView({behavior:"smooth"})};
 const bin=atob(url.split(",")[1]),arr=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);let file=null;try{file=new File([arr],"kring-kringan.png",{type:"image/png"})}catch(e){}
 if(file&&navigator.canShare&&navigator.canShare({files:[file]}))navigator.share({files:[file]}).catch(e=>{if(e.name!="AbortError")show()});else show()}
function startScreen(){phase="menu";
 modal("<h1>🔔 Kring<br>Kringan</h1><p>Adu putting 18 hole, 4 pemain.</p><input id='nm' maxlength='12' placeholder='Nama kamu' value=\""+(me.name=="Kamu"?"":esc(me.name))+"\"><div class='row' style='margin:10px 0'>"+COLORS.map(c=>"<button class='sw"+(c==me.color?" on":"")+"' aria-label='Warna baju' data-c='"+c+"' style='background:"+c+"'></button>").join("")+"</div><p style='text-align:left;font-size:13px'>💰 Semua mulai dari Rp0, boleh minus (uang mainan).<br>🎚️ Bet 100rb sampai 5 jt.<br>🏆 Masuk sendirian: 3 lawan bayar sebesar bet.<br>🤝 Masuk 2 atau lebih, atau nihil: <b>no bizz</b>.<br>📈 Bet makin besar, putt 4 m sampai 12 m dan makin curam.<br>👆 Tarik ↓ lalu lepas, maksimal 20 detik.</p><button class='main' id='play'>Lawan Bot ▶</button><button class='main' id='mk' style='background:#1d4f91'>👥 Multiplayer: buat room</button><div class='row' style='margin-top:8px'><input id='code' maxlength='5' placeholder='KODE ROOM' autocapitalize='characters' value='"+esc(invite)+"'><button id='jn' style='background:#1d4f91;color:#fff'>Gabung</button></div><p style='font-size:12px;opacity:.65;margin-top:6px'>Multiplayer: semua HP harus di WiFi yang sama.</p>");
 $("card").querySelectorAll(".sw").forEach(b=>b.onclick=()=>{me.color=b.dataset.c;$("card").querySelectorAll(".sw").forEach(x=>x.classList.toggle("on",x==b))});
  const keep=()=>{me.name=$("nm").value.trim()||"Kamu";try{localStorage.setItem("kringme",JSON.stringify(me))}catch(e){}},named=()=>{keep();if(me.name=="Kamu"){$("nm").focus();$("nm").placeholder="Isi nama dulu ya";return false}return true};
 $("play").onclick=()=>{keep();dropNet();closeModal();money=[START,START,START,START];wins=[0,0,0,0];hn=0;bet=STEP;form=.09;log=[];newHole()};
 $("mk").onclick=()=>{if(named()){overFlag=false;hostRoom()}};
 $("jn").onclick=()=>{const c=$("code").value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(c.length!=5){$("code").value="";$("code").placeholder="5 huruf";return}if(named()){overFlag=false;joinRoom(c)}}}
let invite=(new URLSearchParams(location.search).get("room")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5);
/* ---------- input: sideways aims, down adds power ---------- */
const cv=$("c");
cv.onpointerdown=e=>{if(phase!="aim"||locked)return;if(view==3){view=0;$("vw").textContent="👁 "+VIEWS[0]}drag={x:e.clientX,y:e.clientY,aim,mode:null};say("Tarik ↓ lalu <b>lepas</b> · dorong balik = batal");cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!drag||phase!="aim")return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.mode){if(Math.hypot(dx,dy)<12)return;drag.mode=dy>Math.abs(dx)*1.3?"power":"aim"}
 if(drag.mode=="aim"){aim=drag.aim-mirror()*dx*.004/hole.L;if(view==0)zoomUntil=clockNow()+1.2}else{zoomUntil=0;power=dy<24?0:clamp((dy-24)/PULL*maxPower(),.2,maxPower())}ui()};
cv.onpointerup=()=>{const d=drag;drag=null;if(d&&d.mode=="power"&&phase=="aim"){if(power>0)strike(power,false);else say("Batal. Tarik lagi ↓")}};
cv.onpointercancel=()=>{drag=null;if(phase=="aim"){power=0;ui()}};
/* ---------- drawing ---------- */
const probe=new THREE.PerspectiveCamera();
function fitAll(a){const cup=hole.cup,d=hole.L,pts=[V(cup,1.9),V(cup)];for(const pl of players)if(pl.home)pts.push(V(pl.home),V(pl.home,1.45));
 const mid=[cup[0]+Math.cos(a)*d*.5,cup[1]+Math.sin(a)*d*.5],look=V(mid,.4);let want;probe.fov=58;probe.aspect=camera.aspect;probe.near=.05;probe.far=400;probe.updateProjectionMatrix();
 for(let k=1;k<=4;k+=.08){const r=(d*.5+3)*k;want=V([mid[0]+Math.cos(a)*r,mid[1]+Math.sin(a)*r],(2.2+d*.3)*k);probe.position.copy(want);probe.lookAt(look);probe.updateMatrixWorld();
  if(pts.every(p=>{const q=p.clone().project(probe);return Math.abs(q.x)<.88&&q.y<.72&&q.y>-.84}))break}
 return[want,look]}
/* the flag is pulled when a ball comes close, so it never gets in the way */
let pin=0;
function liftPin(dt){const near=p=>dist(p,hole.cup)<1.8,up=replay||phase!="bet"&&phase!="menu"&&balls.some((b,i)=>launched[i]&&(b.in||(b.v[0]||b.v[1])&&near(b.p)))||phase=="result"&&balls.some(b=>b.in||near(b.p));
 pin+=((up?1:0)-pin)*(1-Math.exp(-dt*7));flag.position.y=Y(hole.cup)+pin*2.6;flag.visible=pin<.97}
function draw(dt){const t=clockNow();
 if((phase=="aim"||phase=="roll")&&launched.some(Boolean)){hist.push({t,b:balls.map(b=>[b.p[0],b.p[1],b.in?b.sunkAt:0])});if(hist.length>2400)hist.shift();balls.forEach((b,i)=>launched[i]&&!b.in&&trail(i,b.p))}
 if(phase=="aim"||phase=="roll")balls.forEach((b,i)=>{if(!launched[i]||close[i]<0)return;const q=dist(b.p,hole.cup);if(b.in)close[i]=-1;else if(q<close[i])close[i]=q;else if(close[i]<.16&&q>close[i]+.08){close[i]=-1;sfx.ooh()}});
 let ghostAt=null;if(replay){replay.t+=dt*.7;if(replay.t>=replay.to+.5)endReplay();else{let k=hist.findIndex(h=>h.t>=replay.t);ghostAt=hist[k<0?hist.length-1:k]}}
 players.forEach((pl,i)=>{let b=balls[i];const u=pl.g.userData,br=.032;if(ghostAt){const q=ghostAt.b[i];b={p:[q[0],q[1]],v:[0,0],in:!!q[2]&&q[2]<=replay.t,sunkAt:q[2]}}
  if(i==0&&!ghostAt&&launched[0]&&!b.in&&dist(b.p,hole.cup)<CUP+.012)lipped=true;
  const now=ghostAt?replay.t:t,sunk=b.in?Math.min(1,(now-b.sunkAt)*4):0;const dc=dist(b.p,hole.cup),dip=!b.in&&dc<CUP?.022*(1-(dc/CUP)**2):0;pl.m.position.copy(V(b.p,br-sunk*.11-dip));pl.m.scale.setScalar(br);pl.m.visible=sunk<1;pl.ring.position.copy(V(b.p,.018));pl.ring.visible=!b.in&&phase!="result";
  const putt=phase=="aim"&&i==0?-power/maxPower()*.7:0;u.arms.rotation.set(0,0,0);u.body.rotation.set(0,0,0);u.body.position.x=0;
  if(pl.swing){pl.swing+=dt;const q=pl.swing;/* backswing, through, hold the finish */u.arms.rotation.z=q<.22?-.75*Math.sin(q/.22*1.57):q<.5?-.75+(q-.22)/.28*1.45:q<1.1?.7:Math.max(0,.7-(q-1.1)*1.5);if(q>.4)u.body.rotation.y=Math.min(.55,(q-.4)*1.2);if(q>1.6)pl.swing=0}else u.arms.rotation.z=putt;
  let jy=0;u.mouth.rotation.z=Math.PI;u.mouth.position.y=1.4;u.mouth.scale.set(1,1,1);u.brows.forEach((w,k)=>{w.rotation.z=0;w.position.y=1.555});
  const tense=(phase=="aim"&&i==0&&power>0)||(phase=="aim"&&launched[i]&&!balls[i].in);
  if(tense){u.brows.forEach((w,k)=>w.rotation.z=k?.35:-.35);u.mouth.scale.set(.6,1.5,1)}
  if(phase=="aim"&&!launched[i]&&!(i==0&&power>0))u.body.rotation.z=Math.sin(t*2+i*1.7)*.025;
  if(phase=="result"&&!replay){if(winner==i)jy=dance(u,(canon(i))%4,celebT);else if(winner>=0){u.body.rotation.x=.3;u.mouth.rotation.z=0;u.mouth.position.y=1.36;u.brows.forEach((w,k)=>{w.rotation.z=k?-.3:.3});u.arms.rotation.x=(canon(i)%2)?-2.4:0}}
  pl.g.visible=!replay&&!(phase=="roll"&&t-hitAt>.22);u.body.position.y=jy/.72;pl.tag.position.copy(pl.g.position);pl.tag.position.y+=1.45+jy;pl.tag.visible=phase=="bet"||phase=="result"&&!replay||phase=="aim"&&view==1})
 ;const b0=balls[0].p,f=[-Math.sin(aim),Math.cos(aim)],cup=hole.cup,d=hole.L;let want,look;
 zoomOn=phase=="aim"&&view==0&&(zoomLock||t<zoomUntil);const fov=zoomOn?clamp(2*Math.atan(1.25/d)*180/Math.PI,9,36):58;if(Math.abs(camera.fov-fov)>.05){camera.fov+=(fov-camera.fov)*(1-Math.exp(-dt*8));camera.updateProjectionMatrix()}
 if(zoomOn)players.forEach(pl=>{pl.g.visible=false;pl.tag.visible=false});cross.visible=zoomOn;if(zoomOn)cross.position.copy(V([b0[0]+f[0]*d,b0[1]+f[1]*d],.03));
 aimLine.visible=phase=="aim";if(aimLine.visible){const pts=[],reach=zoomOn?d:1.54;for(let i=1;i<=14;i++)pts.push(V([b0[0]+f[0]*i*reach/14,b0[1]+f[1]*i*reach/14],.035));aimLine.geometry.dispose();aimLine.geometry=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),14,.009,4)}
 const back=[-Math.cos(hole.base),-Math.sin(hole.base)];/* from the arc towards the cup */
 if(phase=="bet"||phase=="menu"){[want,look]=fitAll(hole.base+Math.sin(t*.25)*.2)}
 else if(phase=="aim"){const mid=[(b0[0]+cup[0])/2,(b0[1]+cup[1])/2];
  if(zoomOn){want=V([b0[0]+f[0]*.3,b0[1]+f[1]*.3],1.7+d*.22);look=V([b0[0]+f[0]*d,b0[1]+f[1]*d])}
  else if(view==1){want=V([b0[0]+f[0]*(d+3.2),b0[1]+f[1]*(d+3.2)],2.7+d*.1);look=V([b0[0]+f[0]*d*.45,b0[1]+f[1]*d*.45],.2)}
  else if(view==2){const h=d*1.1+4;want=V([mid[0]-f[0]*h*.12,mid[1]-f[1]*h*.12],h);look=V(mid)}
  else if(view==3){const a=t*.55,r=d*.65+3.2;want=V([mid[0]+Math.cos(a)*r,mid[1]+Math.sin(a)*r],2.2+d*.3);look=V(mid,.2)}
  else{want=V([b0[0]-f[0]*4.4,b0[1]-f[1]*4.4],3.6+d*.14);look=V([b0[0]+f[0]*d*.45,b0[1]+f[1]*d*.45])}}
 else if(phase=="roll"){
  /* ride behind your ball; once it has stopped or dropped, follow whichever is still moving */
  const moving=b=>!b.in&&(b.v[0]||b.v[1]),m=!launched[0]?balls[0]:moving(balls[0])?balls[0]:balls.filter(moving).sort((a,b)=>dist(a.p,cup)-dist(b.p,cup))[0];
  if(m){const sp=Math.hypot(...m.v);if(sp>.25){const k=Math.min(1,dt*3);lead=[lead[0]+(m.v[0]/sp-lead[0])*k,lead[1]+(m.v[1]/sp-lead[1])*k]}const n=Math.hypot(...lead)||1,u=[lead[0]/n,lead[1]/n];want=V([m.p[0]-u[0]*2.2,m.p[1]-u[1]*2.2],1.35);look=V([m.p[0]+u[0]*.8,m.p[1]+u[1]*.8])}
  else{want=V([cup[0]-lead[0]*2.4,cup[1]-lead[1]*2.4],1.7);look=V(cup)}}
 else if(replay){const a=hole.base+2.5+(replay.to-replay.t)*.25;want=V([cup[0]+Math.cos(a)*1.25,cup[1]+Math.sin(a)*1.25],.6);look=V(cup,.03)}
 else{const a=hole.base+Math.sin(celebT*.7)*.18,r=winner>=0?3.7:3.9;want=V([cup[0]+Math.cos(a)*r,cup[1]+Math.sin(a)*r],1.6);look=V(cup,.6)}
 if(!cam)cam={p:want.clone(),l:look.clone()};else{const k=drag&&drag.mode=="aim"?1:1-Math.exp(-dt*(phase=="roll"?9:4));cam.p.lerp(want,k);cam.l.lerp(look,k)}
 cam.p.y=Math.max(cam.p.y,Y([cam.p.x,-cam.p.z],.6));camera.position.copy(cam.p);camera.lookAt(cam.l);
 fadeTrails(replay?replay.t:t);animateScene(t,dt);liftPin(dt);
 gridM.visible=phase=="aim"&&view==2;arrows(dt);R.render(scene,camera);miniMap()}
const STEEP=[[.009,"#ffffff"],[.018,"#ffd21f"],[9,"#ff3b2f"]];
function arrows(dt){const b=myStart,c=hole.cup,len=dist(b,c),u=[(c[0]-b[0])/len,(c[1]-b[1])/len],cols=4,rows=Math.min(20,Math.ceil(len/.5));
 chevs.forEach((q,i)=>{const row=i/cols|0,col=i%cols;q.m.visible=phase=="aim"&&row<rows;if(!q.m.visible)return;
  const a=(row+.5)*len/rows,l=(col-1.5)*.42,base=[b[0]+u[0]*a-u[1]*l,b[1]+u[1]*a+u[0]*l],g=hole.gr(...base),m=Math.hypot(...g)||1e-6,dir=[-g[0]/m,-g[1]/m];
  q.t=(q.t+dt*(.25+m*38))%1;const d=(q.t-.5)*.4,p=[base[0]+dir[0]*d,base[1]+dir[1]*d];q.m.position.copy(V(p,.022));q.m.rotation.y=Math.atan2(dir[1],dir[0]);
  q.m.material.color.set(STEEP.find(s=>m<s[0])[1]);q.m.material.opacity=Math.sin(q.t*Math.PI)*.95})}
function miniMap(){const g=$("mm").getContext("2d"),k=Math.min(26,90/(hole.L+.6)),c=hole.cup,S=p=>[112+(p[0]-c[0])*k,112-(p[1]-c[1])*k];g.clearRect(0,0,224,224);g.fillStyle="#2f6b24";g.fillRect(0,0,224,224);g.lineWidth=2;const hs=1,H_=Math.ceil(112/k);
 for(let a=-H_;a<=H_;a+=hs)for(let b=-H_;b<H_;b+=hs){for(const[p,q]of[[[a,b],[a,b+hs]],[[b,a],[b+hs,a]]]){const P=[c[0]+p[0],c[1]+p[1]],Q=[c[0]+q[0],c[1]+q[1]];g.strokeStyle="rgb("+heatAt(P).join()+")";g.beginPath();g.moveTo(...S(P));g.lineTo(...S(Q));g.stroke()}}
 g.strokeStyle="#fff";g.lineWidth=2;const n=hole.L>5?2:1;for(let x=-10;x<=10;x+=n)for(let y=-10;y<=10;y+=n){const p=S([c[0]+x,c[1]+y]);if(p[0]<8||p[0]>216||p[1]<8||p[1]>216)continue;const q=hole.gr(c[0]+x,c[1]+y),m=Math.hypot(...q)||1,l=Math.min(18,m*500),u=[-q[0]/m,q[1]/m],e=[p[0]+u[0]*l,p[1]+u[1]*l];g.beginPath();g.moveTo(...p);g.lineTo(...e);g.moveTo(e[0]-u[0]*5-u[1]*4,e[1]-u[1]*5+u[0]*4);g.lineTo(...e);g.lineTo(e[0]-u[0]*5+u[1]*4,e[1]-u[1]*5-u[0]*4);g.stroke()}
 const dot=(p,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(...S(p),r,0,7);g.fill()};dot(c,8,"#111");dot(c,4,"#e8312f");balls.forEach((b,i)=>!b.in&&dot(b.p,6,i?players[i].color:"#fff"))}
function resize(){const r=$("wrap").getBoundingClientRect();R.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix()}
addEventListener("resize",resize);
let last=performance.now();function frame(now){const dt=clamp((now-last)/1000,0,.05);last=now;if(phase!="menu")update(dt);draw(dt);requestAnimationFrame(frame)}
money=[START,START,START,START];wins=[0,0,0,0];seats();hole=makeHole(STEP,12345);build(12345);place();$("timer").style.display="none";$("read").style.display="none";$("gauge").style.display="none";say("");hud();resize();startScreen();requestAnimationFrame(frame);
