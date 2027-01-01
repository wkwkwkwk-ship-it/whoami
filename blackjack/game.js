const $=id=>document.getElementById(id);
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- 3D ---------- */
let renderer,scene,camera,dealerG,playerG,chipG,dirty=true,anims=[];
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function noise(g,w,h,n,a){for(let i=0;i<n;i++){g.fillStyle=(Math.random()<.5?'rgba(0,0,0,':'rgba(255,255,255,')+Math.random()*a+')';g.fillRect(Math.random()*w,Math.random()*h,2,2)}}
const std=o=>new THREE.MeshStandardMaterial(Object.assign({roughness:.8,metalness:0},o));
function add(mesh,cast,recv,parent){mesh.castShadow=cast;mesh.receiveShadow=recv;(parent||scene).add(mesh);return mesh}
let oval,tall=true;
function init3D(){
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){return false}
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  $('stage').prepend(renderer.domElement);
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(40,1,.1,100);
  camera.position.set(0,8.8,7.5);camera.lookAt(0,0,.15);
  scene.add(new THREE.HemisphereLight(0xfff1dc,0x10231b,.62));
  const lamp=new THREE.SpotLight(0xffe4bd,.75,30,.75,.7);lamp.position.set(-2.5,10,2);lamp.castShadow=true;
  lamp.shadow.mapSize.set(1024,1024);lamp.shadow.bias=-.0004;scene.add(lamp);

  const felt=tex(1024,1024,g=>{
    const r=g.createRadialGradient(512,500,60,512,512,540);r.addColorStop(0,'#23845c');r.addColorStop(1,'#0c4430');
    g.fillStyle=r;g.fillRect(0,0,1024,1024);noise(g,1024,1024,45000,.07);
    g.strokeStyle='#e8c468aa';g.lineWidth=3;
    g.beginPath();g.arc(512,512,440,0,7);g.stroke();
    g.fillStyle='#f0d68a';g.textAlign='center';
    g.save();g.translate(512,0);g.scale(.72,1);g.font='bold 34px Georgia';g.fillText('BLACKJACK PAYS 3 : 2',0,522);
    g.font='24px Georgia';g.fillText('Dealer stands on 17  •  Insurance 2 : 1',0,556);g.restore()});
  oval=new THREE.Group();scene.add(oval);
  const table=add(new THREE.Mesh(new THREE.CylinderGeometry(4.3,4.3,.3,64),
    [std({color:0x3a2415}),std({map:felt,roughness:1}),std({color:0x222222})]),false,true,oval);
  table.position.y=-.18;table.rotation.y=Math.PI/2;
  const wood=tex(512,64,g=>{g.fillStyle='#6b3d1f';g.fillRect(0,0,512,64);
    for(let i=0;i<90;i++){g.strokeStyle=`rgba(${Math.random()<.5?'30,12,4':'180,120,70'},.35)`;g.lineWidth=1+Math.random()*2;const y=Math.random()*64;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(170,y+6,340,y-6,512,y);g.stroke()}});
  wood.wrapS=THREE.RepeatWrapping;wood.repeat.x=4;
  const rail=add(new THREE.Mesh(new THREE.TorusGeometry(4.36,.27,16,96),std({color:0x241a17,roughness:.45})),true,true,oval);
  rail.rotation.x=Math.PI/2;
  const trim=add(new THREE.Mesh(new THREE.TorusGeometry(4.7,.13,12,96),std({map:wood,roughness:.35})),false,true,oval);
  trim.rotation.x=Math.PI/2;trim.position.y=-.08;

  const tray=add(new THREE.Mesh(new THREE.BoxGeometry(2.5,.12,.55),std({map:wood,roughness:.4})),true,true);
  tray.position.set(0,.04,-3.22);
  CHIPS.forEach(([v],i)=>{for(let k=0;k<4;k++){const m=chip(v);m.scale.set(.6,.8,.6);m.position.set((i-2.5)*.39,.14+k*.072,-3.22);scene.add(m)}});
  const shoeBox=add(new THREE.Mesh(new THREE.BoxGeometry(.95,.55,1.25),std({color:0x151515,roughness:.3,metalness:.2})),true,true);
  shoeBox.position.set(2.65,.26,-2.55);shoeBox.rotation.y=-.35;
  const top=makeCard({r:'A',s:'♠'},true);top.scale.set(.66,.66,1);top.position.set(2.65,.56,-2.55);top.rotation.z=-.35;scene.add(top);

  rackG=new THREE.Group();rackG.position.z=2.95;scene.add(rackG);
  dealerG=new THREE.Group();playerG=new THREE.Group();chipG=new THREE.Group();
  dealerG.position.z=-1.75;dealerG.scale.setScalar(1.15);playerG.position.z=1.72;chipG.position.z=.48;
  scene.add(dealerG,playerG,chipG);
  new ResizeObserver(resize).observe($('stage'));
  requestAnimationFrame(loop);
  return true;
}
function resize(){
  const w=$('stage').clientWidth,h=$('stage').clientHeight;if(!w||!h)return;
  renderer.setSize(w,h,false);camera.aspect=w/h;
  const was=tall;tall=camera.aspect<1.15;
  if(tall){oval.scale.set(1.12,1,1.14);camera.position.set(0,11.6,5.6);camera.lookAt(0,0,.55);rackG.position.z=4.05}
  else{oval.scale.set(1.22,1,.95);camera.position.set(0,9.6,7.4);camera.lookAt(0,0,.2);rackG.position.z=3.25}
  const hw=tall?.262:.3,hh=tall?.33:.31;
  camera.fov=Math.max(2*Math.atan(hw/camera.aspect),2*Math.atan(hh))*180/Math.PI;
  camera.updateProjectionMatrix();dirty=true;
  if(was!==tall)relayout();
  marks.forEach(m=>pin(m.d,m.x,m.z));
}
function loop(t){
  animateAuras(t);
  anims=anims.filter(a=>{a.t0??=t;const k=Math.min(1,(t-a.t0)/a.ms);a.step(1-Math.pow(1-k,3));dirty=true;if(k<1)return true;a.done();return false});
  if(dirty){renderer.render(scene,camera);dirty=false}
  requestAnimationFrame(loop);
}
const tween=(ms,step)=>new Promise(done=>anims.push({ms,step,done}));

/* kartu */
const faces={};let backMat,cardGeo;
function round(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const cardMat=map=>std({map,alphaTest:.5,roughness:.55,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.16});
function pip(g,s,x,y,size,flipped){g.save();g.translate(x,y);if(flipped)g.rotate(Math.PI);g.font=size+'px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s+'\uFE0E',0,0);g.restore()}
const L=.33,M=.5,R=.67;
const PIPS={2:[[M,0],[M,1]],3:[[M,0],[M,.5],[M,1]],4:[[L,0],[R,0],[L,1],[R,1]],5:[[L,0],[R,0],[M,.5],[L,1],[R,1]],
6:[[L,0],[R,0],[L,.5],[R,.5],[L,1],[R,1]],7:[[L,0],[R,0],[M,.25],[L,.5],[R,.5],[L,1],[R,1]],8:[[L,0],[R,0],[M,.25],[L,.5],[R,.5],[M,.75],[L,1],[R,1]],
9:[[L,0],[R,0],[L,.33],[R,.33],[M,.5],[L,.67],[R,.67],[L,1],[R,1]],10:[[L,0],[R,0],[M,.17],[L,.33],[R,.33],[L,.67],[R,.67],[M,.83],[L,1],[R,1]]};
function faceMat(c){
  return faces[c.r+c.s]??=cardMat(tex(360,508,g=>{
    round(g,2,2,356,504,26);g.fillStyle='#fdfbf4';g.fill();g.strokeStyle='#b9b2a2';g.lineWidth=3;g.stroke();
    const red='♥♦'.includes(c.s);g.fillStyle=red?'#c21f2b':'#15151b';
    for(const f of [0,1]){g.save();if(f){g.translate(360,508);g.rotate(Math.PI)}
      g.textAlign='center';g.textBaseline='alphabetic';g.font='bold '+(c.r==='10'?64:74)+'px Georgia';g.fillText(c.r,48,82);pip(g,c.s,48,124,62);g.restore()}
    if(PIPS[c.r])for(const [x,y] of PIPS[c.r])pip(g,c.s,x*360,100+y*308,c.r>8?68:80,y>.5);
    else if(c.r==='A')pip(g,c.s,180,258,210);
    else{
      g.strokeStyle='#c9a23f';g.lineWidth=7;g.strokeRect(92,70,176,368);
      g.fillStyle=red?'#f6d9d6':'#dde0ee';g.fillRect(96,74,168,360);
      g.fillStyle='#c9a23f';g.beginPath();[[125,190],[120,115],[150,150],[180,100],[210,150],[240,115],[235,190]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill();
      g.fillStyle=red?'#c21f2b':'#15151b';g.textAlign='center';g.textBaseline='alphabetic';g.font='bold 150px Georgia';g.fillText(c.r,180,335);pip(g,c.s,180,390,70)}
  }));
}
function makeCard(c,down){
  cardGeo??=new THREE.PlaneGeometry(1.15,1.62);
  backMat??=cardMat(tex(360,508,g=>{
    round(g,2,2,356,504,26);g.fillStyle='#fdfbf4';g.fill();g.save();round(g,20,20,320,468,16);g.clip();
    g.fillStyle='#8a1c2c';g.fillRect(0,0,360,508);g.strokeStyle='#e8c46899';g.lineWidth=3;
    for(let i=-520;i<520;i+=30){g.beginPath();g.moveTo(0,i);g.lineTo(360,i+360);g.moveTo(360,i);g.lineTo(0,i+360);g.stroke()}
    g.restore();g.beginPath();g.arc(180,254,58,0,7);g.fillStyle='#fdfbf4';g.fill();g.fillStyle='#8a1c2c';pip(g,'♠',180,258,76)}));
  const front=new THREE.Mesh(cardGeo,faceMat(c)),back=new THREE.Mesh(cardGeo,backMat);
  front.position.z=.008;back.position.z=-.008;back.rotation.y=Math.PI;
  const m=new THREE.Group();m.add(front,back);front.castShadow=back.castShadow=true;front.receiveShadow=back.receiveShadow=true;
  m.rotation.y=down?Math.PI:0;
  const g=new THREE.Group();g.rotation.x=-Math.PI/2;g.add(m);g.userData={mesh:m,front};return g;
}
function slots(group){
  const n=group.children.length,dx=Math.min(.82,3.4/Math.max(1,n-1));
  return group.children.map((_,i)=>({x:(i-(n-1)/2)*dx,y:.04+i*.035}));
}
function place(group){slots(group).forEach((p,i)=>group.children[i].position.set(p.x,p.y,0));dirty=true}
async function addCard(group,card,down){
  const g=makeCard(card,down);group.add(g);sfx('card');
  const to=slots(group),from=group.children.map(o=>o.position.clone());
  from[from.length-1].copy(local(group,2.65,.75,-2.55));
  await tween(330,k=>group.children.forEach((o,i)=>{
    o.position.x=from[i].x+(to[i].x-from[i].x)*k;o.position.y=from[i].y+(to[i].y-from[i].y)*k+(i===from.length-1?Math.sin(Math.PI*k)*.5:0);o.position.z=from[i].z*(1-k)}));
}
async function flip(g){
  const m=g.userData.mesh,y=g.position.y;sfx('card');
  await tween(480,k=>{m.rotation.y=Math.PI*(1-k);g.position.y=y+Math.sin(Math.PI*k)*.9});
}
const clear=g=>{while(g.children.length)g.remove(g.children[0]);dirty=true};
function showHand(group,cards){clear(group);cards.forEach(c=>group.add(makeCard(c,false)));place(group)}

/* chip */
const CHIPS=[[500,'#6b2d91'],[100,'#1c1c1e'],[50,'#d9701a'],[25,'#1d7a43'],[10,'#1f5bb5'],[5,'#c22d35']];
const chipMats={};let chipGeo;
function chip(v){
  chipGeo??=new THREE.CylinderGeometry(.34,.34,.085,40);
  if(!chipMats[v]){
    const color=CHIPS.find(c=>c[0]===v)[1];
    const face=tex(256,256,g=>{g.fillStyle=color;g.fillRect(0,0,256,256);g.translate(128,128);
      g.fillStyle='#f6f1e4';for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.fillRect(-18,-128,36,34)}
      g.beginPath();g.arc(0,0,74,0,7);g.fill();g.strokeStyle=color;g.lineWidth=5;g.beginPath();g.arc(0,0,64,0,7);g.stroke();
      g.setTransform(1,0,0,1,0,0);g.fillStyle='#17171b';g.textAlign='center';g.textBaseline='middle';g.font='bold '+(v>99?56:68)+'px Georgia';g.fillText(v,128,132)});
    const side=tex(512,32,g=>{g.fillStyle=color;g.fillRect(0,0,512,32);g.fillStyle='#f6f1e4';for(let i=0;i<8;i++)g.fillRect(i*64,0,26,32)});
    chipMats[v]=[std({map:side,roughness:.4}),std({map:face,roughness:.4}),std({map:face})];
  }
  const m=new THREE.Mesh(chipGeo,chipMats[v]);m.castShadow=m.receiveShadow=true;m.rotation.y=Math.PI/2+(Math.random()-.5)*.5;return m;
}
function stack(amount){
  const g=new THREE.Group();let left=amount,col=0;
  for(const [v] of CHIPS){
    const n=Math.floor(left/v);left-=n*v;if(!n)continue;
    for(let i=0;i<Math.min(n,10);i++){const m=chip(v);m.position.set(col*.74,.05+i*.09,0);g.add(m)}
    col++}
  g.userData.w=Math.max(0,col-1)*.74;return g;
}
let chipShown='';
function showChips(amount){
  const k=String(amount);if(k===chipShown&&chipG.children.length)return;
  chipShown=k;clear(chipG);if(!amount)return;
  const s=stack(amount);s.position.x=-s.userData.w/2;chipG.add(s);dirty=true;
}
async function settle(bet,pay){
  const main=chipG.children[0];if(!main)return;
  if(pay>bet){
    const win=stack(pay-bet);chipG.add(win);sfx('chip');
    const x=1.35;await tween(600,k=>win.position.set((x+.2)*k-.2,Math.sin(Math.PI*k)*.6,-3.6*(1-k)));sfx('win');
  }else if(pay<bet){
    await wait(700);sfx('chip');
    const x=main.position.x;await tween(700,k=>main.position.set(x*(1-k),Math.sin(Math.PI*k)*.6,-3.7*k));
    clear(chipG);chipShown='';
  }
}

/* suara */
let ac,mute=false;
function tone(f,d,type,vol,at){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+(at||0);o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
function sfx(n){
  if(mute||!ac)return;
  if(n==='card'){const b=ac.createBuffer(1,ac.sampleRate*.09,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length);
    const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=2600;g.gain.value=.25;s.connect(f).connect(g).connect(ac.destination);s.start()}
  else if(n==='chip'){tone(2300,.05,'triangle',.12);tone(3100,.05,'triangle',.08,.06)}
  else [523,659,784].forEach((f,i)=>tone(f,.25,'sine',.12,i*.09));
}
addEventListener('pointerdown',()=>{try{ac??=new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}});

/* ---------- Kartu: 6 dek ---------- */
function rnd(n){const a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n;do crypto.getRandomValues(a);while(a[0]>=lim);return a[0]%n}
const DECKS=6,TOTAL=DECKS*52,CUT=52,RANKS=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
let shoe=[];
function newShoe(){
  const out={};
  if(H.phase!=='bet')for(const c of [...H.dealer,...H.players.flatMap(p=>p.hands.flatMap(h=>h.cards))])out[c.r+c.s]=(out[c.r+c.s]||0)+1;
  shoe=[];for(let d=0;d<DECKS;d++)for(const s of '♠♥♦♣')for(const r of RANKS){if(out[r+s]>0)out[r+s]--;else shoe.push({r,s})}
  for(let i=shoe.length-1;i>0;i--){const j=rnd(i+1);[shoe[i],shoe[j]]=[shoe[j],shoe[i]]}
  H.shuffle++;
}
function draw(){if(!shoe.length)newShoe();return shoe.pop()}
const val=c=>c.r==='A'?11:['J','Q','K'].includes(c.r)?10:+c.r;
function score(h){
  let t=0,a=0;for(const c of h){if(!c)continue;t+=val(c);if(c.r==='A')a++}
  while(t>21&&a){t-=10;a--}return t;
}
const natural=h=>!h.split&&h.cards.length===2&&score(h.cards)===21;
const isPair=h=>h.cards.length===2&&val(h.cards[0])===val(h.cards[1]);
const sum=(a,f)=>a.reduce((t,x)=>t+f(x),0);
const BOXES=7;
const order=()=>H.players.flatMap(p=>p.hands.map(h=>({p,h}))).sort((a,b)=>a.h.box-b.h.box);
const backed=p=>sum(Object.values(p.backs||{}),v=>v);
const needsBet=x=>x.on&&!x.bet&&!x.skip&&x.id!==H.banker;
const allBet=()=>H.players.every(x=>!needsBet(x));
const onTable=()=>sum(H.players,p=>(p.bet||0)+sum(Object.values(p.backs||{}),v=>v));
const bankLimit=()=>{const b=H.banker&&H.players.find(p=>p.id===H.banker);return b?Math.max(0,Math.floor(b.chips/1.5)-onTable()):Infinity};
const netOf=p=>(p.bankNet||0)+(p.backPay||0)-backed(p)+sum(p.hands,h=>(h.pay||0)-h.bet)+(p.insPay||0)-(p.ins||0);

/* ---------- Bandar (jalan di HP pembuat meja) ---------- */
const H={solo:false,players:[],dealer:[],phase:'lobby',turn:null,hide:true,conns:{},timer:null,busy:false,deadline:0,shuffle:0,uid:0,streak:{},banker:null,elected:0,note:'',ledger:{},requests:[]};
const find=id=>H.players.find(p=>p.id===id);
function snapshot(){
  return {phase:H.phase,turn:H.turn,shuffle:H.shuffle,left:shoe.length,round:H.round||0,timer:H.deadline?Math.max(0,H.deadline-Date.now()):0,room:H.banker?bankLimit():null,board:Object.values(H.ledger),banker:H.banker,note:H.note,streak:Object.fromEntries(Object.entries(H.streak).map(([b,x])=>[b,x.n])),
    hide:H.hide,dealer:H.dealer.map((c,i)=>i===1&&H.hide?null:c),
    players:H.players.map(p=>({id:p.id,name:p.name,chips:p.chips,bet:p.bet,boxes:p.boxes,hands:p.hands,active:p.active,ins:p.ins,insPay:p.insPay,nom:p.nom,skip:p.skip,next:p.next,vote:p.vote,bankNet:p.bankNet,backs:p.backs,backPay:p.backPay,ready:p.ready,on:p.on,voice:p.voice}))};
}
function record(){
  const open=['bet','invest','deal','insure','play','dealer'].includes(H.phase);
  for(const p of H.players){
    const onTable=open?(p.bet||0)+backed(p)+(p.ins||0):0;
    H.ledger[p.id]={id:p.id,name:p.name,modal:p.modal,topup:p.topup,tops:p.tops,chips:p.chips+onTable};
  }
}
function endGame(){if(!['bet','result','nominate','vote','invest'].includes(H.phase))return;
  clearTimer();if(['bet','invest'].includes(H.phase))H.players.forEach(p=>{p.chips+=p.bet+backed(p);p.bet=0;p.boxes={};p.backs={}});
  H.phase='over';push()}
function newGame(){
  H.ledger={};H.streak={};H.banker=null;H.elected=0;shoe=[];
  H.players.forEach(p=>{p.chips=p.modal;p.topup=0;p.tops=0;p.bet=0;p.backs={};p.ins=0;p.hands=[]});startBet();
}
function push(){record();const st=JSON.parse(JSON.stringify(snapshot()));for(const c of Object.values(H.conns))if(c.open)c.send({st});onState(st,myId)}
function clearTimer(){clearTimeout(H.timer);H.deadline=0}
function setTimer(ms,fn){clearTimer();H.deadline=Date.now()+ms;H.timer=setTimeout(fn,ms)}
const okModal=v=>Number.isInteger(v)&&v>=10&&v<=100000&&v%5===0;
function readModal(){
  const v=Number($('modal').value);
  if(!okModal(v)){$('err').textContent='Starting chips: 10 to 100,000, in steps of 5.';$('modal').focus();return 0}
  try{localStorage.setItem('bj-modal',v)}catch(e){}return v;
}
function join(id,name,modal){
  let p=find(id);
  if(!p){
    if(H.players.length>=7){const i=H.players.findIndex(x=>!x.on&&!x.bet);if(i<0)return false;H.players.splice(i,1)}
    if(!okModal(modal))modal=1000;
    const old=H.ledger[id];
    p={id,modal:old?old.modal:modal,topup:old?old.topup:0,tops:old?old.tops:0,chips:old?old.chips:modal,bet:0,boxes:{},hands:[],active:0};H.players.push(p);
  }
  p.name=String(name||'Friend').slice(0,10);p.on=true;return true;
}
function startBet(){
  clearTimer();H.players=H.players.filter(p=>p.on);
  H.players.forEach(p=>{p.hands=[];p.boxes={};p.bet=0;p.active=0;delete p.ins;p.insPay=0;p.backs={};p.backPay=0;p.ready=false;p.skip=false;p.next=false;p.bankNet=0});
  H.dealer=[];H.hide=true;H.turn=null;H.phase='bet';H.round=(H.round||0)+1;
  if(shoe.length<=CUT)newShoe();
  H.note='';const b=H.banker&&find(H.banker);if(!b)H.banker=null;
  /* sepatu baru di meja bareng teman: pilih bandar lagi */
  if(!H.solo&&H.shuffle!==H.elected&&H.players.length>=2){
    H.elected=H.shuffle;H.banker=null;H.phase='nominate';H.players.forEach(p=>{delete p.nom;delete p.vote});
    setTimer(20000,closeNom);
  }else if(!H.solo)setTimer(30000,betTimeout);
  push();
}
/* setelah semua pasang: waktu untuk invest di box teman */
const pick=a=>a[rnd(a.length)];
function openBet(){clearTimer();H.phase='bet';if(!H.solo)setTimer(30000,betTimeout);push()}
function betTimeout(){
  if(H.phase!=='bet')return;
  const b=H.banker&&find(H.banker);
  if(b&&Math.floor(b.chips/1.5)<10){H.banker=null;H.note=b.name+' did not top up. The house takes over.';return openBet()}
  if(!H.players.some(p=>p.bet&&p.on)){H.players.forEach(p=>p.skip=false);return openBet()}
  startInvest();
}
function closeNom(){
  if(H.phase!=='nominate')return;clearTimer();
  const on=H.players.filter(p=>p.on),cand=on.filter(p=>p.nom),voters=on.filter(p=>!p.nom);
  if(!cand.length){H.note='No volunteers. The house is the banker.';return openBet()}
  if(!voters.length){const w=pick(cand);H.banker=w.id;H.note=w.name+' is the banker (random draw).';return openBet()}
  H.phase='vote';setTimer(20000,closeVote);push();
}
function closeVote(){
  if(H.phase!=='vote')return;clearTimer();
  const count={house:0};H.players.forEach(p=>{if(p.on&&p.nom)count[p.id]=0});
  H.players.forEach(p=>{if(!p.nom&&p.vote in count)count[p.vote]++});
  const max=Math.max(...Object.values(count)),w=max?pick(Object.keys(count).filter(k=>count[k]===max)):'house';
  H.banker=w==='house'?null:w;H.note=H.banker?find(w).name+' is the banker.':'The house is the banker.';openBet();
}
function checkElection(){
  const on=H.players.filter(p=>p.on);
  if(H.phase==='nominate'&&on.every(p=>p.nom!==undefined))closeNom();
  else if(H.phase==='vote'&&on.every(p=>p.nom||p.vote!==undefined))closeVote();
}
function startInvest(){
  if(H.phase!=='bet')return;const inn=H.players.filter(p=>p.bet&&p.on);
  if(!inn.length){H.players.forEach(p=>p.skip=false);return openBet()}
  if(H.solo||inn.length<2)return deal();
  clearTimer();H.phase='invest';H.players.forEach(p=>p.ready=!p.bet);setTimer(15000,deal);push();
}
async function deal(){
  const inn=H.players.filter(p=>p.bet);if((H.phase!=='bet'&&H.phase!=='invest')||!inn.length)return;
  clearTimer();H.phase='deal';inn.forEach(p=>p.hands=Object.keys(p.boxes).map(b=>({id:++H.uid,box:+b,cards:[],bet:p.boxes[b]})));
  for(let n=0;n<2;n++){
    for(const o of order()){o.h.cards.push(draw());H.turn=null;push();await wait(300)}
    H.dealer.push(draw());push();await wait(360);
  }
  if(H.dealer[0].r==='A'){
    for(const p of inn)if(!p.on||p.chips<p.bet/2)p.ins=0;
    H.phase='insure';if(inn.every(p=>p.ins!==undefined))return peek();
    if(!H.solo)setTimer(20000,peek);push();return;
  }
  peek();
}
function peek(){
  if(H.phase!=='deal'&&H.phase!=='insure')return;clearTimer();
  H.players.forEach(p=>{if(p.bet&&p.ins===undefined)p.ins=0});
  H.phase='play';nextTurn();
}
async function nextTurn(){
  clearTimer();H.busy=true;
  for(const {p,h} of order()){
      if(!p.on||h.done)continue;
      H.turn=p.id;p.active=p.hands.indexOf(h);
      if(h.cards.length<2){
        push();await wait(350);h.cards.push(draw());
        if(h.aces&&!isPair(h))h.done=true;
        push();await wait(650);
      }
      if(score(h.cards)>=21)h.done=true;
      if(h.done)continue;
      H.busy=false;
      if(!p.on)return nextTurn();
      if(!H.solo)setTimer(30000,()=>act(p.id,'stand'));
      push();return;
  }
  H.busy=false;finish();
}
async function act(id,a){
  const p=find(id);if(!p||H.phase!=='play'||H.turn!==id||H.busy)return;
  const h=p.hands[p.active];H.busy=true;clearTimer();
  if(a==='split'&&isPair(h)&&p.chips>=h.bet&&bankLimit()>=h.bet){
    p.chips-=h.bet;p.bet+=h.bet;const aces=h.cards[0].r==='A';
    const second={id:++H.uid,from:h.id,box:h.box,cards:[h.cards.pop()],bet:h.bet,split:true,aces};h.split=true;h.aces=aces;
    p.hands.splice(p.active+1,0,second);sfx('chip');push();await wait(700);
  }else if(a==='dbl'&&!h.aces&&h.cards.length===2&&p.chips>=h.bet&&bankLimit()>=h.bet){
    p.chips-=h.bet;p.bet+=h.bet;h.bet*=2;h.dbl=true;h.cards.push(draw());h.done=true;push();await wait(900);
  }else if(a==='hit'&&!h.aces){
    h.cards.push(draw());push();await wait(score(h.cards)>=21?900:350);
  }else if(a==='stand'){h.done=true}
  else if(a==='sur'&&val(H.dealer[0])===10&&p.hands.filter(x=>x.box===h.box).length===1&&h.cards.length===2){h.sur=true;h.done=true;sfx('chip')}
  nextTurn();
}
async function finish(){
  clearTimer();H.phase='dealer';H.turn=null;const bj=H.dealer.length===2&&score(H.dealer)===21;H.hide=false;push();await wait(1000);
  const inn=H.players.filter(p=>p.bet);
  const alive=inn.some(p=>p.hands.some(h=>!h.sur&&score(h.cards)<=21&&!natural(h)));
  while(!bj&&alive&&score(H.dealer)<17){H.dealer.push(draw());push();await wait(850)}
  const ds=score(H.dealer);
  for(const p of inn){
    for(const h of p.hands){
      const s=score(h.cards);let pay=0,t='lose';
      if(bj&&!natural(h)&&!h.sur){pay=0}
      else if(h.sur){t='surrender';pay=h.bet/2}
      else if(s>21)t='bust';
      else if(natural(h)&&!bj){pay=h.bet*2.5;t='blackjack'}
      else if(bj&&!natural(h))t='lose';
      else if(ds>21||s>ds){pay=h.bet*2;t='win'}
      else if(s===ds){pay=h.bet;t='push'}
      h.pay=pay;h.res=t;p.chips+=pay;
    }
  }
  for(const p of H.players)for(const [b,v] of Object.entries(p.backs||{})){
    const h=order().find(o=>o.h.box===+b&&!o.h.from)?.h;if(!h)continue;
    const pay=bj&&!h.sur?(natural(h)?v:0):v*h.pay/h.bet;p.backPay+=pay;p.chips+=pay;
  }
  for(let b=1;b<=BOXES;b++){
    const here=order().filter(o=>o.h.box===b);if(!here.length)continue;
    const who=here[0].p.id,net=sum(here,o=>o.h.pay-o.h.bet),old=H.streak[b]?.who===who?H.streak[b].n:0;
    H.streak[b]={who,n:net>0?old+1:net<0?0:old};
  }
  for(const p of inn){p.insPay=bj?(p.ins||0)*3:0;p.chips+=p.insPay}
  const bk=H.banker&&find(H.banker);
  if(bk){
    bk.bankNet=-sum(H.players.filter(p=>p!==bk),netOf);bk.chips+=bk.bankNet;
    
  }
  H.phase='result';H.players.forEach(p=>p.next=false);if(!H.solo)setTimer(30000,startBet);push();
}
function command(id,m){
  const p=find(id);if(!p)return;
  if(m.a==='chat'){
    const t=String(m.t||'').trim().slice(0,80);if(!t||Date.now()-(p.chatAt||0)<600)return;p.chatAt=Date.now();
    const msg={chat:{from:p.id,name:p.name,t}};for(const c of Object.values(H.conns))if(c.open)c.send(msg);showChat(msg.chat);
  }else if(m.a==='voice'){
    p.voice=!!m.on;push();
  }else if(m.a==='rtc'){
    const msg={rtc:{from:p.id,data:m.data}};if(m.to===myId)voiceSignal(msg.rtc);else if(H.conns[m.to]?.open)H.conns[m.to].send(msg);
  }else if(m.a==='bet'){
    if(H.phase!=='bet'||p.bet||p.id===H.banker||!m.bets||typeof m.bets!=='object')return;
    const list=Object.entries(m.bets),total=sum(list,([,v])=>v);
    const taken=new Set(H.players.flatMap(x=>Object.keys(x.boxes)));
    const waiting=H.players.filter(x=>x!==p&&needsBet(x)).length;
    const ok=list.length&&list.every(([b,v])=>/^[1-7]$/.test(b)&&!taken.has(b)&&Number.isInteger(v)&&v>=10&&v%5===0)
      &&total<=p.chips&&total<=bankLimit()-10*waiting&&list.length<=BOXES-taken.size-waiting;
    if(!ok){push();return}
    p.boxes=Object.fromEntries(list);p.bet=total;p.chips-=total;push();
    if(allBet())startInvest();
  }else if(m.a==='skip'){
    if(H.phase!=='bet'||p.bet||p.id===H.banker)return;p.skip=true;push();if(allBet())startInvest();
  }else if(m.a==='next'){
    if(H.phase!=='result')return;p.next=true;push();if(H.players.every(x=>!x.on||x.next))startBet();
  }else if(m.a==='nom'){
    if(H.phase!=='nominate'||p.nom!==undefined)return;p.nom=!!m.v;push();checkElection();
  }else if(m.a==='vote'){
    const c=find(m.v);if(H.phase!=='vote'||p.nom||p.vote!==undefined||!(m.v==='house'||(c&&c.nom)))return;
    p.vote=m.v;push();checkElection();
  }else if(m.a==='back'){
    const b=String(m.box),owner=H.players.find(x=>x.boxes&&x.boxes[b]);
    if(H.phase!=='invest'||p.ready||!owner||owner===p||![10,25,50,100].includes(m.v)||m.v>p.chips||m.v>bankLimit())return;
    p.backs[b]=(p.backs[b]||0)+m.v;p.chips-=m.v;push();
  }else if(m.a==='ready'){
    if(H.phase!=='invest')return;p.ready=true;push();
    if(H.players.every(x=>!x.on||x.ready))deal();
  }else if(m.a==='top'){
    const bank=p.id===H.banker;if(H.phase!=='bet'||(!bank&&(p.bet||p.chips>=10))||![500,1000,5000,10000].includes(m.v))return;
    p.chips+=m.v;p.topup+=m.v;p.tops++;push();
  }else if(m.a==='ins'){
    if(H.phase!=='insure'||!p.bet||p.ins!==undefined)return;
    p.ins=m.v&&p.chips>=p.bet/2?p.bet/2:0;p.chips-=p.ins;push();
    if(H.players.every(x=>!x.on||!x.bet||x.ins!==undefined))peek();
  }else act(id,m.a);
}
function admit(m,c){
  if(!join(m.id,m.name,m.modal)){c.send({full:true});return}
  const p=find(m.id);Object.assign(p,{backs:{},backPay:0,insPay:0,bankNet:0,skip:false,ready:true,next:true});
  if(H.phase==='vote')p.nom=false;
  H.conns[m.id]=c;push();
}
function showRequests(ring){
  let box=$('reqs');
  if(!box){box=document.createElement('div');box.id='reqs';document.body.append(box)}
  box.replaceChildren(...H.requests.map(r=>{
    const d=document.createElement('div'),t=document.createElement('span');t.textContent=r.name+' wants to join';d.append(t);
    for(const [label,yes] of [['Accept',true],['Decline',false]]){
      const b=document.createElement('button');b.textContent=label;if(!yes)b.className='alt';
      b.onclick=()=>{H.requests=H.requests.filter(x=>x!==r);showRequests();if(yes)r.accept();else r.conn.send({declined:true})};d.append(b)}
    return d}));
  if(ring){sfx('chip');navigator.vibrate?.(150)}
}
function drop(id,conn){
  if(H.conns[id]!==conn)return;delete H.conns[id];
  const p=find(id);if(!p)return;p.on=false;p.voice=false;
  if(H.phase==='lobby')H.players=H.players.filter(x=>x!==p);
  if(H.phase==='play'&&H.turn===id&&!H.busy)nextTurn();
  else{push();if(id===H.banker){H.banker=null;H.note='Banker left. The house takes over.'}
    checkElection();if(H.phase==='bet'&&allBet())startInvest();
    if(H.phase==='result'&&H.players.every(x=>!x.on||x.next))startBet();
    if(H.phase==='invest'&&H.players.every(x=>!x.on||x.ready))deal();
    if(H.phase==='insure'&&H.players.every(x=>!x.on||!x.bet||x.ins!==undefined))peek()}
}

/* ---------- Jaringan ---------- */
let peer,isHost=false,room='',send=()=>{},myId;
try{myId=sessionStorage.getItem('bj-id')}catch(e){}
if(!myId){myId='p'+Date.now().toString(36)+rnd(1e6);try{sessionStorage.setItem('bj-id',myId)}catch(e){}}
const PREFIX='bjnongkrong-';
function fail(t){$('err').textContent=t;$('setup').hidden=false;$('create').disabled=$('enter').disabled=false;if(peer){peer.destroy();peer=null}}
function myName(){
  const n=$('name').value.trim();if(!n){$('err').textContent='Enter your name first.';$('name').focus();return null}
  try{localStorage.setItem('bj-name',n)}catch(e){}return n;
}
function busy(){$('solo').disabled=$('create').disabled=$('enter').disabled=true;$('err').textContent='Connecting...'}
function create(){
  if(!window.Peer){$('err').textContent='Playing with friends needs internet. This version is solo only.';return}
  const modal=readModal();if(!modal)return;const n=myName();if(!n)return;H.solo=false;H.players=[];H.ledger={};busy();isHost=true;
  const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';room=Array.from({length:5},()=>A[rnd(A.length)]).join('');
  peer=new Peer(PREFIX+room);
  peer.on('open',()=>{$('setup').hidden=true;$('err').textContent='';join(myId,n,modal);send=m=>command(myId,m);keepAwake();push()});
  peer.on('connection',c=>{
    let id=null;
    c.on('data',m=>{
      if(!m||typeof m!=='object')return;
      if(m.a==='join'){
        if(typeof m.id!=='string'||m.id===myId)return;
        if(H.phase!=='lobby'&&!find(m.id)&&!H.ledger[m.id]){
          H.requests=H.requests.filter(r=>r.id!==m.id);
          H.requests.push({id:m.id,name:String(m.name||'Friend').slice(0,10),modal:m.modal,conn:c,accept:()=>{id=m.id;admit(m,c)}});
          c.send({wait:true});showRequests(true);return}
        if(!join(m.id,m.name,m.modal)){c.send({full:true});return}
        id=m.id;H.conns[id]=c;push();
      }else if(id&&H.conns[id]===c)command(id,m);
    });
    c.on('close',()=>{H.requests=H.requests.filter(r=>r.conn!==c);showRequests();if(id)drop(id,c)});
  });
  peer.on('disconnected',()=>peer&&!peer.destroyed&&peer.reconnect());
  peer.on('error',e=>{if(!$('setup').hidden)fail('Could not create table ('+e.type+'). Try again.')});
}
function solo(){
  const modal=readModal();if(!modal)return;
  const n=$('name').value.trim()||'You';isHost=true;H.solo=true;H.players=[];H.ledger={};join(myId,n,modal);
  $('err').textContent='';$('setup').hidden=true;send=m=>command(myId,m);startBet();
}
function enter(){
  if(!window.Peer){$('err').textContent='Playing with friends needs internet.';return}
  const modal=readModal();if(!modal)return;
  const n=myName();if(!n)return;
  room=$('join').value.trim().toUpperCase();if(room.length!==5){$('err').textContent='The table code has 5 characters.';return}
  busy();isHost=false;peer=new Peer();
  let got=false;const t=setTimeout(()=>{if(!got)fail('Not connected. Check the table code and your internet.')},35000);
  peer.on('open',()=>{
    const c=peer.connect(PREFIX+room,{reliable:true});
    c.on('open',()=>c.send({a:'join',id:myId,name:n,modal}));
    c.on('data',m=>{
      got=true;clearTimeout(t);
      if(m.full){fail('Table is full (max 7).');return}
      if(m.wait){$('err').textContent='Game in progress. Waiting for the host to let you in...';return}
      if(m.declined){got=false;fail('The host declined your request.');return}
      if(m.chat){showChat(m.chat);return}
      if(m.rtc){voiceSignal(m.rtc);return}
      $('setup').hidden=true;$('err').textContent='';send=x=>c.send(x);keepAwake();onState(m.st,myId);
    });
    c.on('close',()=>{if(got){$('btns').replaceChildren();fail('Table disconnected. Join again with the same code.')}});
  });
  peer.on('error',e=>{clearTimeout(t);fail(e.type==='peer-unavailable'?'Table '+room+' not found.':'Connection failed ('+e.type+').')});
}
/* ---------- Ngobrol: chat teks, emoji, suara ---------- */
const EMOJI=['😂','🔥','👏','😭','🤑','😎','🙏','💀'];
let chatLog=[];
function mkBtn(text,fn,title){const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;if(title)b.setAttribute('aria-label',title);return b}
function talkUI(st){
  if(H.solo&&isHost)return;
  if(!$('talk')){
    const bar=document.createElement('div');bar.id='talk';
    const chat=mkBtn('💬',()=>{$('chatbox').hidden=!$('chatbox').hidden;drawLog()},'Chat');
    const mic=mkBtn('🎙',voiceToggle,'Voice');mic.id='mic';
    const off=mkBtn('✖',voiceStop,'Leave voice');off.id='micoff';off.hidden=true;bar.append(chat,mic,off);
    const box=document.createElement('div');box.id='chatbox';box.hidden=true;
    const log=document.createElement('div');log.id='chatlog';
    const emo=document.createElement('div');emo.className='emo';emo.append(...EMOJI.map(e=>mkBtn(e,()=>{send({a:'chat',t:e});box.hidden=true})));
    const form=document.createElement('form'),input=document.createElement('input');input.maxLength=80;input.placeholder='Type a message';input.id='chatin';
    const ok=mkBtn('Send');ok.type='submit';form.append(input,ok);
    form.onsubmit=e=>{e.preventDefault();if(input.value.trim()){send({a:'chat',t:input.value});input.value='';input.blur();box.hidden=true}};
    box.append(log,emo,form,mkBtn('Close',()=>box.hidden=true));
    document.body.append(bar,box);
  }
  requestAnimationFrame(()=>{const r=$('stage').getBoundingClientRect(),el=$('talk');el.style.top=(r.top+44)+'px';el.style.right=(innerWidth-r.right+8)+'px'});
}
function drawLog(){const l=$('chatlog');if(!l)return;l.replaceChildren(...chatLog.map(m=>{const d=document.createElement('div');d.textContent=m.name+': '+m.t;return d}));l.scrollTop=l.scrollHeight}
function showChat(m){
  chatLog=[...chatLog.slice(-29),m];drawLog();
  document.querySelector('.bubble[data-id="'+CSS.escape(m.from)+'"]')?.remove();
  const pill=document.querySelector('.pl[data-id="'+CSS.escape(m.from)+'"]');
  const d=document.createElement('div');d.className='bubble';d.dataset.id=m.from;d.textContent=m.name+': '+m.t;document.body.append(d);
  const r=(pill||$('stage')).getBoundingClientRect(),half=d.offsetWidth/2+6;
  d.style.left=Math.max(half,Math.min(innerWidth-half,r.left+r.width/2))+'px';
  d.style.top=Math.max(8,r.top-d.offsetHeight-6)+'px';
  setTimeout(()=>d.remove(),4000);
}
/* suara: tiap HP tersambung langsung ke HP lain (WebRTC), sinyalnya lewat host */
const ICE=window.BJ_ICE||[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']}];
const peersV=new Map(),meters=new Map();
let mic=null,muted=false,actx=null,meterTimer=0;
function micLook(){const b=$('mic');if(!b)return;b.className=mic?(muted?'muted':'live'):'';b.textContent=mic&&muted?'🔇':'🎙';$('micoff').hidden=!mic}
async function voiceToggle(){
  if(mic){muted=!muted;mic.getAudioTracks().forEach(t=>t.enabled=!muted);micLook();toast(muted?'Mic muted':'Mic on');return}
  if(!navigator.mediaDevices?.getUserMedia||!window.RTCPeerConnection){toast('Voice needs HTTPS and a newer browser');return}
  try{
    actx??=new (window.AudioContext||window.webkitAudioContext)();actx.resume();
    mic=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
  }catch(e){toast('Mic blocked. Allow it in the browser settings.');return}
  muted=false;meter(myId,mic);meterTimer=setInterval(talking,200);micLook();toast('Voice on. Tap again to mute.');
  send({a:'voice',on:true});
}
function voiceStop(){
  if(!mic)return;mic.getTracks().forEach(t=>t.stop());mic=null;
  [...peersV.keys()].forEach(dropPeer);unmeter(myId);clearInterval(meterTimer);
  document.querySelectorAll('.pl.talk').forEach(e=>e.classList.remove('talk'));micLook();send({a:'voice',on:false});
}
function toast(t){showChat.toast?.remove();const d=document.createElement('div');d.className='bubble';d.textContent=t;d.style.left='50%';d.style.top='45%';document.body.append(d);showChat.toast=d;setTimeout(()=>d.remove(),2200)}
function meter(id,stream){unmeter(id);const src=actx.createMediaStreamSource(stream),an=actx.createAnalyser();an.fftSize=256;src.connect(an);meters.set(id,{src,an,buf:new Uint8Array(an.fftSize)})}
function unmeter(id){meters.get(id)?.src.disconnect();meters.delete(id)}
function talking(){
  for(const [id,m] of meters){
    m.an.getByteTimeDomainData(m.buf);let e=0;for(const v of m.buf)e+=((v-128)/128)**2;
    const on=Math.sqrt(e/m.buf.length)>.035&&!(id===myId&&muted);
    document.querySelector('.pl[data-id="'+CSS.escape(id)+'"]')?.classList.toggle('talk',on);
  }
}
function dropPeer(id){const x=peersV.get(id);if(!x)return;peersV.delete(id);x.pc.close();x.audio.remove();unmeter(id)}
function newPeer(id){
  const pc=new RTCPeerConnection({iceServers:ICE}),audio=document.createElement('audio');
  audio.autoplay=true;audio.playsInline=true;audio.hidden=true;document.body.append(audio);
  const x={pc,audio,queue:Promise.resolve(),early:[]};peersV.set(id,x);
  mic.getTracks().forEach(t=>pc.addTrack(t,mic));
  pc.onicecandidate=e=>e.candidate&&send({a:'rtc',to:id,data:{ice:e.candidate.toJSON()}});
  pc.ontrack=e=>{audio.srcObject=e.streams[0];audio.play().catch(()=>{});meter(id,e.streams[0])};
  pc.onconnectionstatechange=()=>{
    if(pc.connectionState==='failed'&&peersV.get(id)===x){dropPeer(id);toast('Voice could not connect to one player')}
  };
  return x;
}
/* yang id-nya lebih kecil yang menawarkan, supaya tidak tabrakan */
function voiceSync(st){
  if(!mic)return;
  const want=new Set(st.players.filter(p=>p.id!==myId&&p.on&&p.voice).map(p=>p.id));
  [...peersV.keys()].forEach(id=>{if(!want.has(id))dropPeer(id)});
  for(const id of want){
    if(peersV.has(id)||!(myId<id))continue;
    const x=newPeer(id);
    x.queue=x.queue.then(async()=>{await x.pc.setLocalDescription(await x.pc.createOffer());send({a:'rtc',to:id,data:{sdp:x.pc.localDescription.toJSON()}})}).catch(()=>{});
  }
}
function voiceSignal({from,data}){
  if(!mic||!data)return;
  let x=peersV.get(from);
  if(data.sdp?.type==='offer'){if(x)dropPeer(from);x=newPeer(from)}
  if(!x)return;
  x.queue=x.queue.then(async()=>{
    if(data.sdp){
      await x.pc.setRemoteDescription(data.sdp);
      if(data.sdp.type==='offer'){await x.pc.setLocalDescription(await x.pc.createAnswer());send({a:'rtc',to:from,data:{sdp:x.pc.localDescription.toJSON()}})}
      for(const c of x.early.splice(0))await x.pc.addIceCandidate(c);
    }else if(data.ice){
      if(x.pc.remoteDescription)await x.pc.addIceCandidate(data.ice);else x.early.push(data.ice);
    }
  }).catch(()=>{});
}
async function keepAwake(){try{await navigator.wakeLock.request('screen')}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&room)keepAwake()});

/* ---------- Tampilan ---------- */
let queue=Promise.resolve(),latest=null,draft={},lastBet={},settled=0,owner=null,seenShuffle=0,hands=[],dshown=[];
const key=c=>c?c.r+c.s:'?';
const fmt=n=>n.toLocaleString('en-US');
const say=t=>$('msg').textContent=t;
const local=(g,x,y,z)=>{g.updateWorldMatrix(true,false);return g.worldToLocal(new THREE.Vector3(x,y,z))};

/* 7 box: nomor 1 di kanan (kiri bandar), selang-seling dua baris */
const TALL=[[2.2,-.3],[2.2,1.3],[1.45,2.65],[0,3.15],[-1.45,2.65],[-2.2,1.3],[-2.2,-.3]];
const spot=b=>tall?{x:TALL[b-1][0],z:TALL[b-1][1]}:{x:(4-b)*1.17,z:2.05-.12*(b-4)**2};
const center=()=>tall?.95:.85; /* tempat tangan yang sedang main */
function relayout(){
  if(boxG)boxG.children.forEach((m,i)=>{const p=spot(i+1);m.position.set(p.x,.012,p.z-.66)});
  for(const [b,a] of auras){const p=spot(b);a.position.set(p.x,0,p.z-.66)}
  if(!latest)return;
  if(['bet','invest','nominate','vote'].includes(latest.phase)){if(boxG)showDraft(latest,myId)}
  else if(views.size){arrange(allHands(latest).filter(o=>views.has(o.h.id)),activeId(latest));label(latest,myId)}
}
const views=new Map();
let boxG,draftG,selRing;
function buildBoxes(){
  if(boxG)return;boxG=new THREE.Group();draftG=new THREE.Group();scene.add(boxG,draftG);
  const ring=(n,color,w)=>new THREE.Mesh(new THREE.PlaneGeometry(.66,.66),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(128,128,g=>{
    g.strokeStyle=color;g.lineWidth=w;g.beginPath();g.arc(64,64,56,0,7);g.stroke();
    if(n){g.fillStyle=color;g.font='bold 56px Georgia';g.textAlign='center';g.textBaseline='middle';g.fillText(n,64,68)}})}));
  for(let b=1;b<=BOXES;b++){const m=ring(b,'#f0d68acc',6),p=spot(b);m.rotation.x=-Math.PI/2;m.position.set(p.x,.012,p.z-.66);boxG.add(m)}
  selRing=ring(0,'#ffd45a',14);selRing.rotation.x=-Math.PI/2;selRing.scale.setScalar(1.25);selRing.visible=false;scene.add(selRing);
}
function newView(){
  const v={g:new THREE.Group(),c:new THREE.Group(),keys:[],chips:'',fresh:true};
  playerG.add(v.g,v.c);return v;
}
const cardsOf=v=>v.g.children.filter(o=>o.userData.front);
function fan(n){const dx=Math.min(.45,1.5/Math.max(1,n-1));return Array.from({length:n},(_,i)=>({x:(i-(n-1)/2)*dx,y:.04+i*.035}))}
/* posisi kartu dan chip tiap tangan */
function target(o,list,activeId){
  const same=list.filter(x=>x.h.box===o.h.box),m=same.length,j=same.findIndex(x=>x.h.id===o.h.id),p=spot(o.h.box);
  const clamp=(v,l)=>Math.max(-l,Math.min(l,v)),edge=tall?2.55:4;
  const w=Math.min(.42,1.05/m),x=clamp(p.x,edge-(m-1)*w/2)+((m-1)/2-j)*w,on=o.h.id===activeId,s=m===1?.62:Math.min(.45,w);
  return {x:on?0:x,y:on?.4:0,z:(on?center():p.z)-playerG.position.z,s:on?1.2:s,cx:m===1?x:clamp(p.x,edge-.3)+((m-1)/2-j)*w,cz:p.z-.66-playerG.position.z,cs:m===1?.62:Math.max(.3,.62/Math.sqrt(m))};
}
function arrange(list,activeId,ms){
  const moves=list.map(o=>{const v=views.get(o.h.id),t=target(o,list,activeId);
    if(v.fresh){v.fresh=false;v.g.position.set(t.x,t.y,t.z);v.g.scale.setScalar(t.s);v.c.position.set(t.cx,0,t.cz);v.c.scale.setScalar(t.cs)}
    return {v,t,p:v.g.position.clone(),s:v.g.scale.x,c:v.c.position.clone(),cs:v.c.scale.x}});
  const set=k=>moves.forEach(({v,t,p,s,c,cs})=>{v.g.position.set(p.x+(t.x-p.x)*k,p.y+(t.y-p.y)*k,p.z+(t.z-p.z)*k);v.g.scale.setScalar(s+(t.s-s)*k);
    v.c.position.set(c.x+(t.cx-c.x)*k,0,c.z+(t.cz-c.z)*k);v.c.scale.setScalar(cs+(t.cs-cs)*k)});
  dirty=true;
  if(ms&&moves.some(m=>Math.abs(m.p.x-m.t.x)+Math.abs(m.s-m.t.s)+Math.abs(m.p.y-m.t.y)>.01))return tween(ms,set);
  set(1);
}
async function giveCard(v,card){
  const g=makeCard(card,false);v.g.add(g);sfx('card');
  const list=cardsOf(v),to=fan(list.length),from=list.map(o=>o.position.clone());
  from[from.length-1].copy(local(v.g,2.65,.75,-2.55));
  await tween(260,k=>list.forEach((o,i)=>{o.position.set(from[i].x+(to[i].x-from[i].x)*k,from[i].y+(to[i].y-from[i].y)*k+(i===list.length-1?Math.sin(Math.PI*k)*.5:0),from[i].z*(1-k))}));
  v.keys.push(key(card));
}
const BANK=[0,.1,-3.4];
const mySide=()=>[0,.3,rackG.position.z];
/* geser satu tumpukan dari titik dunia ke tempatnya (atau sebaliknya) */
function fly(o,parent,world,ms,out){
  parent.updateWorldMatrix(true,false);
  const far=local(parent,...world),here=o.position.clone(),a=out?here:far,b=out?far:here;
  o.position.copy(a);dirty=true;
  return tween(ms,k=>{o.position.lerpVectors(a,b,k);o.position.y+=Math.sin(Math.PI*k)*1.1;dirty=true});
}
function nameTag(text){
  const map=tex(256,64,g=>{g.font='bold 34px sans-serif';const w=Math.min(250,g.measureText(text).width+24);
    g.fillStyle='#0b3b8cee';g.fillRect((256-w)/2,8,w,48);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(text,128,34,236)});
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map,depthTest:false,transparent:true}));sp.scale.set(2.4,.6,1);sp.renderOrder=9;return sp;
}
function investStack(name,amount){const g=stack(amount);g.userData.back=amount;const t=nameTag(name+' '+fmt(amount));t.position.set(g.userData.w/2,.5,-.1);g.add(t);return g}
const backsOn=(st,o)=>o.h.from?[]:st.players.filter(p=>p.backs&&p.backs[o.h.box]).map(p=>[p.name,p.backs[o.h.box]]);
function setChips(v,h,ins,backs=[]){
  const k=h.bet+'|'+!!h.dbl+'|'+ins+'|'+backs.join();if(v.chips===k)return;
  const had=v.c.children.find(o=>o.userData.ins),first_=!v.chips,wasDbl=(v.chips||'').split('|')[1]==='true';v.chips=k;clear(v.c);
  const g=new THREE.Group(),base=h.dbl?h.bet/2:h.bet,first=stack(base);g.add(first);
  let extra;if(h.dbl){extra=stack(base);extra.position.z=.78;g.position.z=-.72;g.add(extra)}
  g.userData.w=first.userData.w;g.position.x=-g.userData.w/2;v.c.add(g);
  if(extra&&!wasDbl){sfx('chip');fly(extra,g,sideOf(ownerOf(h)),650)}
  if(first_&&h.split){sfx('chip');fly(g,v.c,sideOf(ownerOf(h)),650)}
  const x=-g.userData.w/2-.85;
  if(ins){const i=stack(ins);i.userData.ins=true;i.position.set(x-i.userData.w,0,g.position.z);v.c.add(i);if(!had){sfx('chip');fly(i,v.c,sideOf(ownerOf(h)),650)}}
  else if(had){ /* insurance kalah: chip diambil bandar */
    v.c.add(had);sfx('chip');fly(had,v.c,BANK,900,true).then(()=>{v.c.remove(had);dirty=true});
  }
  backs.forEach(([name,amount],i)=>{const c=investStack(name,amount);c.userData.seat=latest?.players.find(p=>p.name===name)?.id;const side=spot(h.box).x>.1?-1:1;c.position.set(side*(1.35+g.userData.w/2)-c.userData.w/2,0,g.position.z-(ins&&side<0?.8:0)-i*.8);v.c.add(c)});
  dirty=true;
}
function resetHands(){clear(playerG);views.clear();if(frame)frame.parent?.remove(frame)}
const allHands=st=>st.players.flatMap(p=>p.hands.map(h=>({p,h}))).sort((a,b)=>a.h.box-b.h.box);
const activeId=st=>{const p=st.players.find(p=>p.id===st.turn);return p?.hands[p.active]?.id};
function insOn(st,o){
  const bj=st.dealer.length===2&&st.dealer.every(Boolean)&&score(st.dealer)===21;
  return o.p.ins>0&&(bj||dshown.length<2||dshown[1]==='?')?o.h.bet/(o.h.dbl?4:2):0;
}
async function syncHands(st){
  const list=allHands(st),ids=new Set(list.map(o=>o.h.id));
  for(const [id,v] of views)if(!ids.has(id)){playerG.remove(v.g,v.c);views.delete(id)}
  for(const o of list){
    if(views.has(o.h.id))continue;
    const v=newView();views.set(o.h.id,v);
    const a=views.get(o.h.from);
    if(a&&a.keys.length===2&&o.h.cards.length<2){ /* split: kartu kedua pindah */
      unmark();const card=cardsOf(a)[1];v.fresh=false;
      v.g.position.copy(a.g.position);v.g.scale.copy(a.g.scale);v.c.position.copy(a.c.position);v.c.scale.copy(a.c.scale);
      a.g.remove(card);v.g.add(card);card.position.set(0,.04,0);v.keys=[a.keys.pop()];cardsOf(a)[0].position.set(0,.04,0);
    }
  }
  const act=activeId(st);
  if(frame)frame.parent?.remove(frame);
  await arrange(list,act,320);
  for(const o of list){
    const v=views.get(o.h.id),want=o.h.cards.map(key);
    setChips(v,o.h,insOn(st,o),backsOn(st,o));
    for(let j=v.keys.length;j<want.length;j++)await giveCard(v,o.h.cards[j]);
  }
  if(act&&views.has(act))activeFrame(views.get(act));
}
async function syncDealer(list){
  if(!dshown.every((k,i)=>k==='?'||k===key(list[i]))||dshown.length>list.length){clear(dealerG);dshown=[]}
  for(let i=0;i<dshown.length;i++)if(dshown[i]==='?'&&list[i]){
    dealerG.children[i].userData.front.material=faceMat(list[i]);await flip(dealerG.children[i]);dshown[i]=key(list[i])}
  for(let i=dshown.length;i<list.length;i++){await addCard(dealerG,list[i]||{r:'A',s:'♠'},!list[i]);dshown.push(key(list[i]))}
}
async function settle(v,h){
  const main=v.c.children[0];if(!main)return;
  const ins=v.c.children.find(o=>o.userData.ins),mine=ins?[ins]:[];
  const gone=o=>{v.c.remove(o);dirty=true};
  if(ins){const paid=stack(h.bet);paid.position.set(ins.position.x,0,ins.position.z+.78);v.c.add(paid);mine.push(paid);sfx('chip');await fly(paid,v.c,BANK,700)}
  if(h.pay>=h.bet){
    mine.push(main);
    if(h.pay>h.bet){const win=stack(h.pay-h.bet);win.position.set(main.position.x+main.userData.w+.75,0,0);v.c.add(win);mine.push(win);sfx('chip');await fly(win,v.c,BANK,700);sfx('win')}
  }else{
    let take=main;
    if(h.pay>0){const back=stack(h.pay);back.position.x=-back.userData.w/2;v.c.add(back);mine.push(back);
      gone(main);take=stack(h.bet-h.pay);take.position.set(-take.userData.w/2,0,-.7);v.c.add(take)}
    sfx('chip');await fly(take,v.c,BANK,900,true);gone(take);
  }
  const inv=v.c.children.filter(o=>o.userData.back);
  if(inv.length){
    if(h.pay===0){await Promise.all(inv.map(o=>fly(o,v.c,BANK,900,true)));inv.forEach(gone)}
    else{if(h.pay>h.bet)await Promise.all(inv.map(o=>{const w=stack(o.userData.back*(h.pay-h.bet)/h.bet);w.position.set(o.position.x,0,o.position.z-.75);v.c.add(w);mine.push(w);return fly(w,v.c,BANK,700)}));mine.push(...inv)}
  }
  if(!mine.length)return;
  await wait(600);sfx('chip');
  await Promise.all(mine.map(o=>fly(o,v.c,sideOf(o.userData.seat??ownerOf(h)),800,true)));mine.forEach(gone);
}
/* animasi kocok 6 dek */
async function shuffleAnim(){
  say('Shuffling 6 decks (312 cards)...');btns([]);unmark();
  clear(dealerG);dshown=[];resetHands();clear(draftG);selRing.visible=false;
  const g=new THREE.Group();scene.add(g);
  const cards=Array.from({length:36},()=>{const c=makeCard({r:'A',s:'♠'},true);g.add(c);return c});
  const move=(ms,to,arc)=>{const from=cards.map(c=>({p:c.position.clone(),r:c.rotation.z}));
    return tween(ms,k=>cards.forEach((c,i)=>{const t=to(i);c.position.set(from[i].p.x+(t.x-from[i].p.x)*k,from[i].p.y+(t.y-from[i].p.y)*k+Math.sin(Math.PI*k)*(arc||0),from[i].p.z+(t.z-from[i].p.z)*k);c.rotation.z=from[i].r+((t.r||0)-from[i].r)*k}))};
  cards.forEach((c,i)=>c.position.set(2.65,.6+i*.008,-2.55));
  await move(350,i=>({x:0,y:.05+i*.018,z:.4}));
  for(let n=0;n<3;n++){
    sfx('card');await move(280,i=>({x:i<18?-1.15:1.15,y:.05+(i%18)*.03,z:.4,r:i<18?.25:-.25}),.3);
    for(let j=0;j<5;j++)setTimeout(()=>sfx('card'),j*80);
    await move(520,i=>{const half=i<18?0:1,pos=(i%18)*2+half;return {x:(half?.12:-.12),y:.05+pos*.018,z:.4}},.25);
    await move(160,i=>({x:0,y:.05+((i%18)*2+(i<18?0:1))*.018,z:.4}));
  }
  await move(450,i=>({x:2.65,y:.6+i*.008,z:-2.55,r:-.35}),.6);
  scene.remove(g);dirty=true;
}
function wallet(st,me){
  const m=st.players.find(p=>p.id===me);if(!m)return;
  const pending=st.phase==='bet'&&!m.bet?total(draft):0;
  $('saldo').textContent=fmt(m.chips-pending);
  $('taruhan').textContent=fmt((m.bet||pending)+(m.ins||0)+backed(m));
  drawRacks(st,pending);
  const net=netOf(m);
  $('hasil').textContent=st.phase==='result'&&(m.bet||backed(m)||m.bankNet)?(net>0?'+':'')+fmt(net):'-';
  $('sisa').textContent='Shoe '+st.left+' / 312';
}
let draftPrev={};
function showDraft(st,me){
  clear(draftG);unmark();
  const put=(b,amount,who)=>{const p=spot(+b),g=stack(amount);g.scale.setScalar(.62);g.position.set(p.x-g.userData.w*.31,0,p.z-.66);draftG.add(g);
    mark('small',p.x,p.z-.2,fmt(amount),who);
    if(amount>(draftPrev[b]||0)){draftPrev[b]=amount;fly(g,draftG,sideOf(st.players.find(x=>x.boxes&&x.boxes[b])?.id??me),450)}else draftPrev[b]=amount};
  for(const p of st.players)for(const [b,v] of Object.entries(p.boxes||{}))put(b,v,p.name+(p.id===me?' (you)':''));
  if(st.phase==='invest')for(let b=1;b<=BOXES;b++){
    const list=st.players.filter(p=>p.backs&&p.backs[b]),at=spot(b);
    list.forEach((p,i)=>{const c=investStack(p.name,p.backs[b]);c.scale.setScalar(.62);c.position.set(at.x+(at.x>.1?-.75:.75)-c.userData.w*.31,0,at.z-.66-i*.45);draftG.add(c);
      const k='i'+p.id+b;if(p.backs[b]>(draftPrev[k]||0))fly(c,draftG,sideOf(p.id),450);draftPrev[k]=p.backs[b]});
  }
  const mine=st.players.find(p=>p.id===me);
  if(mine&&!mine.bet)for(const [b,v] of Object.entries(draft))put(b,v,'BOX '+b);
  const s=spot(sel);selRing.position.set(s.x,.02,s.z-.66);setAuras(st);selRing.visible=st.phase==='bet'&&!!mine&&!mine.bet&&st.banker!==me;dirty=true;
}
let wasOver=false;
let tick;
function countdown(ms){
  clearInterval(tick);const end=Date.now()+ms,el=$('timer');
  const show=()=>{const n=Math.ceil((end-Date.now())/1000);el.textContent=ms&&n>0?n+'s':'';el.className=n<=5?'low':''};
  show();if(ms)tick=setInterval(show,250);
}
function onState(st,me){
  talkUI(st);voiceSync(st);
  if(rackG&&!['bet','invest','nominate','vote'].includes(st.phase))drawRacks(st,0);
  countdown(st.timer||0);
  if(st.phase==='over'){latest=st;btns([]);say('Game over.');showBoard();wasOver=true;return}
  if(wasOver){wasOver=false;$('board').hidden=true}
  latest=st;if(st.phase!=='bet')draft={};hud(st);wallet(st,me);
  if(st.phase!=='play')btns([]);
  queue=queue.then(async()=>{
    buildBoxes();
    if(st.shuffle>seenShuffle){seenShuffle=st.shuffle;await shuffleAnim()}
    if(!st.dealer.length){clear(dealerG);dshown=[];settled=0}
    if(['bet','invest','nominate','vote'].includes(st.phase)){
      if(views.size){resetHands();draftPrev={}}
      showDraft(latest===st?st:latest,me);
    }else{
      clear(draftG);selRing.visible=false;
      if(!settled)await syncHands(st);
    }
    await syncDealer(st.dealer);
    if(!settled&&!['bet','invest','nominate','vote'].includes(st.phase))for(const o of allHands(st)){const v=views.get(o.h.id);if(v)setChips(v,o.h,insOn(st,o),backsOn(st,o))}
    { const p=st.players.find(p=>p.id===me),key=st.round+'';
      if(p&&p.ins>0&&!insShown.has(key)&&['dealer','result'].includes(st.phase)){
        const bj=st.dealer.length===2&&st.dealer.every(Boolean)&&score(st.dealer)===21;
        insShown.add(key);await insFx(bj,bj?p.ins*2:p.ins);
      } }
    if(!['bet','invest','nominate','vote'].includes(st.phase))label(st,me);
    for(const {p,h} of allHands(st)){
      const id=st.round+'-'+h.id;
      if(h.cards.length===2&&natural(h)&&!partied.has(id)){partied.add(id);await party((p.id===me?'':p.name+' · ')+'Box '+h.box)}
    }
    if(st.phase==='result'&&!settled){
      settled=1;await wait(500);await Promise.all(allHands(st).map(({h},i)=>wait(i*260).then(()=>settle(views.get(h.id),h))));
    }
    setAuras(st);
    if(latest===st)controls(st,me);
  }).catch(e=>console.error(e));
}
const partied=new Set();
async function insFx(won,amount){
  const d=document.createElement('div');d.className='party ins '+(won?'won':'lost');
  const b=document.createElement('strong');b.textContent=won?'INSURANCE WINS!':'INSURANCE LOST';
  const n=document.createElement('em');n.textContent=won?'+'+fmt(amount)+' · dealer has Blackjack':'-'+fmt(amount)+' · no Blackjack';d.append(b,n);
  if(won)for(let i=0;i<36;i++){const c=document.createElement('i'),a=Math.random()*6.28,r=50+Math.random()*160;
    c.style.cssText=`--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r+60}px;--r:${Math.random()*900-450}deg;background:${['#5fd0ff','#fff','#ffd45a'][i%3]}`;d.append(c)}
  $('stage').append(d);sfx(won?'win':'chip');navigator.vibrate?.(won?[60,50,120]:200);
  await wait(1700);d.remove();
}
const insShown=new Set();
async function party(name){
  const d=document.createElement('div');d.className='party';
  const b=document.createElement('strong');b.textContent='BLACKJACK!';
  const n=document.createElement('em');n.textContent=name+' · pays 3 : 2';d.append(b,n);
  for(let i=0;i<60;i++){const c=document.createElement('i'),a=Math.random()*6.28,r=60+Math.random()*190;
    c.style.cssText=`--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r+60}px;--r:${Math.random()*900-450}deg;background:${['#ffd45a','#fff','#e5484d','#3ddc97'][i%4]}`;d.append(c)}
  $('stage').append(d);sfx('win');setTimeout(()=>sfx('win'),350);navigator.vibrate?.([80,60,160]);
  await wait(1900);d.remove();
}
/* tumpukan chip milik kita */
let rackG,rackShown=-1;
/* satu tumpukan chip untuk setiap pemain yang ikut: punyamu di tengah, teman di kiri kanan */
let seatX={};
const sideOf=id=>[seatX[id]||0,.3,rackG.position.z];
const ownerOf=h=>latest?.players.find(p=>p.boxes&&p.boxes[h.box])?.id??myId;
function chipCols(bal){
  let rem=Math.max(0,Math.floor(bal/5)*5);const count={};
  for(const [v,q] of [[5,10],[10,10],[25,8],[50,8],[100,10]]){const n=Math.min(q,Math.floor(rem/v));count[v]=n;rem-=n*v}
  for(const [v] of CHIPS){const n=Math.floor(rem/v);count[v]=(count[v]||0)+n;rem-=n*v}
  const cols=[];
  for(const [v] of CHIPS.slice().reverse())for(let n=count[v];n>0;n-=20)cols.push({v,n:Math.min(20,n)});
  return cols;
}
function drawRacks(st,pending){
  const solo=isHost&&H.solo;
  const list=st.players.filter(p=>p.id===myId||(!solo&&p.on)).sort((a,b)=>(b.id===myId)-(a.id===myId));
  const data=list.map(p=>({id:p.id,name:p.name,bal:p.chips-(p.id===myId?pending:0)}));
  const key=JSON.stringify(data)+rackG.position.z;if(key===rackShown)return;rackShown=key;clear(rackG);seatX={};
  const n=data.length,gap=n>1?Math.min(1.7,4.6/n):0,max=n===1?8:n===2?4:n===3?3:n===4?2:1;
  const size=n<=3?1:n<=5?.85:.72,dx=.56*size;
  /* urutan tempat dari kiri ke kanan, kamu di tengah */
  const order=[];data.forEach((d,i)=>i%2?order.push(d):order.unshift(d));
  const mid=order.findIndex(d=>d.id===myId),left=-(order.length-1)/2;
  order.forEach((d,i)=>{
    const x=(left+i)*gap;seatX[d.id]=x;
    const cols=chipCols(d.bal),show=max===1?[...cols].sort((a,b)=>b.n-a.n).slice(0,1):cols.slice(-max);
    show.forEach((c,k)=>{for(let j=0;j<c.n;j++){const m=chip(c.v);m.scale.set(.72*size,.65*size,.72*size);m.position.set(x+(k-(show.length-1)/2)*dx,.03+j*.056*size,0);rackG.add(m)}});
    if(n>1){const t=nameTag(d.id===myId?'You':d.name),w=Math.min(2,gap*(n>4?2.1:1.35));t.scale.set(w,w/4,1);t.position.set(x,.12,i%2&&n>4?-.46:.4);rackG.add(t)}
    if(d.id===myId){const total=sum(cols,c=>c.n);
      $('rackinfo').textContent=total?'Your chips: '+total+' in '+cols.length+' stack'+(cols.length===1?'':'s')+(cols.length>show.length?' (top '+show.length+' shown)':''):''}
  });
  dirty=true;
}
const backersOf=(st,b,me)=>st.players.filter(p=>p.backs&&p.backs[b]).map(p=>(p.id===me?'You':p.name)+' '+p.backs[b]).join(', ');
/* aura untuk box yang menang 3x beruntun atau lebih */
const auras=new Map();let auraTex;
function makeAura(b){
  auraTex??=tex(128,128,g=>{const r=g.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,'#fff6c0');r.addColorStop(.35,'#ffb300cc');r.addColorStop(.7,'#ff4d0066');r.addColorStop(1,'#ff000000');g.fillStyle=r;g.fillRect(0,0,128,128)});
  const g=new THREE.Group(),p=spot(b),mat=()=>({map:auraTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.15),new THREE.MeshBasicMaterial(mat()));floor.rotation.x=-Math.PI/2;floor.position.y=.02;g.add(floor);
  const flames=Array.from({length:14},(_,i)=>{const f=new THREE.Sprite(new THREE.SpriteMaterial(mat()));g.add(f);return f});
  g.position.set(p.x,0,p.z-.66);g.userData={floor,flames};scene.add(g);return g;
}
function setAuras(st){
  const hot=new Set(Object.entries(st.streak||{}).filter(([,n])=>n>=3).map(([b])=>+b));
  for(const [b,a] of auras)if(!hot.has(b)){scene.remove(a);auras.delete(b)}
  for(const b of hot)if(!auras.has(b)){auras.set(b,makeAura(b));sfx('win')}
  dirty=true;
}
function animateAuras(t){
  for(const a of auras.values()){
    const {floor,flames}=a.userData;floor.scale.setScalar(1+Math.sin(t/180)*.1);
    flames.forEach((f,i)=>{const k=(t/900+i/flames.length)%1,ang=i*2.4;
      f.position.set(Math.cos(ang)*(.4-.15*k),.05+k*.95,Math.sin(ang)*(.4-.15*k));f.scale.setScalar(.42*(1-k)+.05);f.material.opacity=1-k});
    dirty=true;
  }
}
/* angka total ditempel di atas meja */
let marks=[],frame;
function pin(el,x,z){
  const v=new THREE.Vector3(x,.1,z).project(camera),st=$('stage');
  el.style.left=(v.x+1)/2*st.clientWidth+'px';el.style.top=(1-v.y)/2*st.clientHeight+'px';
}
function mark(cls,x,z,num,note){
  const d=document.createElement('div');d.className='mark '+cls;
  const b=document.createElement('b');b.textContent=num;d.append(b);
  if(note){const n=document.createElement('small');n.textContent=note;d.append(n)}
  $('stage').append(d);pin(d,x,z);marks.push({d,x,z});
}
function unmark(){marks.forEach(m=>m.d.remove());marks=[];if(frame){frame.parent?.remove(frame);dirty=true}}
addEventListener('resize',()=>setTimeout(()=>marks.forEach(m=>pin(m.d,m.x,m.z)),100));
function activeFrame(v){
  /* bingkai emas mengikuti tangan yang diperbesar */
  frame??=(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2.15,2.55),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(256,304,g=>{
    round(g,14,14,228,276,26);g.fillStyle='#ffd45a38';g.fill();g.shadowColor='#ffd45a';g.shadowBlur=16;g.strokeStyle='#ffd45a';g.lineWidth=10;g.stroke()})}));
    m.rotation.x=-Math.PI/2;m.position.set(0,.015,-.27);return m})();
  v.g.add(frame);dirty=true;
}
function label(st,me){
  unmark();
  if(st.dealer.length)mark('dealer',0,-.62,score(st.dealer),(st.players.find(p=>p.id===st.banker)?'👑 '+st.players.find(p=>p.id===st.banker).name+' · ':'')+(!st.hide&&score(st.dealer)>21?'DEALER BUST':'DEALER'));
  const list=allHands(st),act=activeId(st);
  for(let b=1;b<=BOXES;b++){
    const here=list.filter(o=>o.h.box===b&&o.h.cards.length);if(!here.length)continue;
    const p=here[0].p,at=spot(b),a=here.find(o=>o.h.id===act);
    const who=p.name+(p.id===me?' (you)':'')+' · '+b;
    const hot=st.streak[b]>=3?'🔥x'+st.streak[b]+' ':'',inv=backersOf(st,b,me),x=Math.max(tall?-2.3:-3.8,Math.min(tall?2.3:3.8,at.x));
    if(a){
      const i=here.indexOf(a)+1;
      mark('on',0,center()+1.12,score(a.h.cards),hot+'▶ '+who+(here.length>1?' · HAND '+i+'/'+here.length:''));
    }
    const rest=here.filter(o=>o!==a);if(!rest.length)continue;
    const note=hot+(st.phase==='result'?rest.map(o=>o.h.res.toUpperCase()).join(' · '):who)+(inv?' +'+inv:'');
    mark('small',x,at.z+.5,rest.map(o=>score(o.h.cards)).join(' · '),note);
  }
}
function showBoard(){
  const st=latest;if(!st)return;const over=st.phase==='over';
  $('btitle').textContent=over?'🏆 Final standings':'Standings';
  const rows=st.board.map(r=>({...r,net:r.chips-r.modal-r.topup})).sort((a,b)=>b.net-a.net);
  const cell=(tag,text,cls,sub)=>{const c=document.createElement(tag);c.textContent=text;if(cls)c.className=cls;
    if(sub){const x=document.createElement('small');x.textContent=sub;c.append(x)}return c};
  const tr=list=>{const r=document.createElement('tr');r.append(...list);return r};
  $('btable').replaceChildren(tr(['#','Player','Start','Top up','Chips','Win/Loss'].map(t=>cell('th',t))),
    ...rows.map((r,i)=>tr([cell('td',['🥇','🥈','🥉'][i]||i+1),cell('td',r.name),cell('td',fmt(r.modal)),cell('td',fmt(r.topup),'',r.tops?r.tops+'x':''),
      cell('td',fmt(r.chips)),cell('td',(r.net>0?'+':'')+fmt(r.net),r.net>0?'up':r.net<0?'down':'')])));
  const mk=(t,cls,fn)=>{const b=document.createElement('button');b.textContent=t;b.className=cls;b.onclick=fn;return b};
  const list=[];
  if(!over)list.push(mk('Close','alt',()=>$('board').hidden=true));
  if(isHost&&['bet','result','nominate','vote','invest'].includes(st.phase))list.push(mk('End game','',endGame));
  if(isHost&&over)list.push(mk('New game','',()=>{$('board').hidden=true;newGame()}));
  $('bbtns').replaceChildren(...list);$('board').hidden=false;
}
/* menang/kalah = chip (termasuk yang di meja) - modal - top up */
const totalNet=(st,id)=>{const r=st.board.find(x=>x.id===id);return r?r.chips-r.modal-r.topup:0};
const netText=n=>(n>0?'+':'')+fmt(n);
function netTag(el,n,label){el.textContent=label+netText(n);el.className='net'+(n>0?' up':n<0?' down':'')}
function hud(st){
  { const el=$('totalnet');if(st.board.some(r=>r.id===myId))netTag(el,totalNet(st,myId),'W/L ');else el.textContent='' }
  $('top').hidden=isHost&&H.solo;$('top').classList.toggle('many',st.players.length>4);
  $('top').replaceChildren(...st.players.map(p=>{
    const d=document.createElement('div');d.className='pl'+(p.id===st.turn?' on':'');
    const b=document.createElement('b');b.textContent=(p.id===st.banker?'👑 ':'')+p.name;
    const a=document.createElement('span');a.textContent=fmt(p.chips)+' chips';
    const c=document.createElement('span');const net=netOf(p);
    c.textContent=!p.on?'offline':st.phase==='result'&&(p.bet||p.bankNet)?'round '+netText(net):p.hands.length?p.hands.map(h=>score(h.cards)).join(' · '):p.bet?'bet '+fmt(p.bet):'';
    const w=document.createElement('span');netTag(w,totalNet(st,p.id),'');d.dataset.id=p.id;if(p.voice&&p.on)b.textContent='🎙 '+b.textContent;d.append(b,w,a,c);return d}));
}
function btns(list){
  $('btns').style.flexDirection='row';
  $('btns').style.flexWrap=list.length>3?'wrap':'nowrap';
  $('btns').replaceChildren(...list.map(([label,fn,cls,off])=>{
    const b=document.createElement('button');b.textContent=label;b.className=cls||'';if(list.length>3){b.style.flex='1 0 30%';b.style.padding='12px 2px'}b.disabled=!!off;
    b.onclick=()=>fn(b);return b}));
}
async function share(b){
  const url=location.origin+location.pathname+'?meja='+room;
  try{if(navigator.share)await navigator.share({title:'Blackjack Nongkrong',text:'Join table '+room,url});
      else{await navigator.clipboard.writeText(url);b.textContent='Link copied'}}catch(e){}
}
const total=o=>sum(Object.values(o),v=>v);
let sel=4;
const takenBy=b=>latest.players.find(p=>p.boxes&&p.boxes[b]);
let invSel=0;
function investUI(st,mine){
  const open=[];for(let b=BOXES;b>=1;b--){const o=st.players.find(p=>p.boxes&&p.boxes[b]);if(o&&o.id!==mine.id)open.push([b,o])}
  if(mine.ready||!open.length){say('Waiting for others...');btns([]);return}
  if(!open.some(([b])=>b===invSel))invSel=open[0][0];
  say("Invest in a friend's box (15s). Follows their hand.");
  const boxes=document.createElement('div');boxes.className='boxes';
  for(const [b,o] of open){
    const el=document.createElement('button');el.className=(b===invSel?'sel ':'')+(mine.backs[b]?'has':'');
    const n=document.createElement('b');n.textContent=b+(st.streak[b]>=3?'🔥':'');
    const sub=document.createElement('small');sub.textContent=o.name.slice(0,6)+(mine.backs[b]?' '+mine.backs[b]:'');
    el.append(n,sub);el.onclick=()=>{invSel=b;investUI(st,mine)};boxes.append(el)}
  const row=document.createElement('div');row.className='chips';
  for(const [v,color] of CHIPS.slice().reverse().slice(1,5)){
    const b=document.createElement('button');b.textContent=v;b.style.setProperty('--c',color);b.disabled=v>mine.chips;
    b.onclick=()=>{sfx('chip');send({a:'back',box:invSel,v})};row.append(b)}
  const act=document.createElement('div');act.className='row';
  const ok=document.createElement('button');ok.textContent=backed(mine)?'Ready':'Skip';ok.onclick=()=>{btns([]);send({a:'ready'})};act.append(ok);
  $('btns').style.flexDirection='column';$('btns').style.flexWrap='nowrap';$('btns').replaceChildren(boxes,row,act);
}
function betUI(mine){
  const bank=latest.players.find(p=>p.id===latest.banker);
  const limit=bank?Math.max(0,Math.floor(bank.chips/1.5)-latest.players.reduce((n,p)=>n+(p.bet||0),0)):Infinity;
  const free=BOXES-latest.players.reduce((n,p)=>n+Object.keys(p.boxes||{}).length,0);
  const waiting=latest.players.filter(p=>p.id!==mine.id&&p.on&&!p.bet&&!p.skip&&p.id!==latest.banker).length,max=free-waiting;
  for(const b of Object.keys(draft))if(takenBy(b))delete draft[b];
  if(takenBy(sel))sel=[4,3,5,2,6,1,7].find(b=>!takenBy(b))||4;
  const usable=o=>Object.fromEntries(Object.entries(o).filter(([b])=>!takenBy(b)).slice(0,max));
  const show=()=>{
    wallet(latest,myId);showDraft(latest,myId);
    const t=total(draft),n=Object.keys(draft).length,kept=waiting&&n>=max?' · other boxes are kept for friends':'',bad=Object.values(draft).some(v=>v<10);
    say(n?n+' box'+(n>1?'es':'')+' · bet '+fmt(t)+(bad?' · min 10 per box':'')+kept:'Pick a box, then tap chips. Min 10 per box.');
    const boxes=document.createElement('div');boxes.className='boxes';
    for(let b=BOXES;b>=1;b--){
      const el=document.createElement('button'),owner=takenBy(b);
      el.className=(b===sel?'sel ':'')+(draft[b]?'has':'');el.disabled=!!owner;
      const num=document.createElement('b');num.textContent=b;
      const sub=document.createElement('small');sub.textContent=owner?owner.name.slice(0,5):draft[b]?fmt(draft[b]):'·';
      el.append(num,sub);el.onclick=()=>{sel=b;show()};boxes.append(el)}
    const row=document.createElement('div');row.className='chips';
    for(const [v,color] of CHIPS.slice().reverse().slice(0,mine.chips>=500?6:5)){
      const b=document.createElement('button');b.textContent=v;b.style.setProperty('--c',color);
      b.disabled=t+v>Math.min(mine.chips,limit-10*waiting)||(!draft[sel]&&n>=max);
      b.onclick=()=>{draft[sel]=(draft[sel]||0)+v;sfx('chip');show()};row.append(b)}
    const act=document.createElement('div');act.className='row';
    const mk=(label,cls,off,fn)=>{const b=document.createElement('button');b.textContent=label;b.className=cls;b.disabled=off;b.onclick=fn;act.append(b)};
    if(!(H.solo&&isHost))mk('Sit out','alt',false,()=>{draft={};btns([]);selRing.visible=false;send({a:'skip'})});
    mk('Clear box','alt',!draft[sel],()=>{delete draft[sel];show()});
    mk('Rebet','alt',!Object.keys(usable(lastBet)).length||total(usable(lastBet))>Math.min(mine.chips,limit),()=>{draft=usable(lastBet);sfx('chip');show()});
    mk('Deal','',!n||bad,()=>{lastBet={...draft};btns([]);selRing.visible=false;send({a:'bet',bets:draft})});
    $('btns').style.flexDirection='column';$('btns').style.flexWrap='nowrap';$('btns').replaceChildren(boxes,row,act);
  };
  show();
}
/* bisa juga tap lingkaran box di meja */
function tapTable(e){
  const mine=latest?.phase==='bet'&&latest.players.find(p=>p.id===myId);if(!mine||mine.bet||latest.banker===myId)return;
  const r=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();
  ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},camera);
  const hit=ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),new THREE.Vector3());if(!hit)return;
  for(let b=1;b<=BOXES;b++){const p=spot(b);if(Math.hypot(hit.x-p.x,hit.z-(p.z-.66))<.45&&!takenBy(b)){sel=b;betUI(mine)}}
}
function controls(st,me){
  const mine=st.players.find(p=>p.id===me);if(!mine)return;
  const act=a=>()=>{btns([]);send({a})};
  if(st.phase==='lobby'){
    $('msg').replaceChildren();
    const c=document.createElement('div');c.id='code';c.textContent=room;
    const t=document.createElement('div');t.textContent=st.players.length+' at the table'+(isHost?'. Keep this screen on.':'. Waiting for the host.');
    $('msg').append(c,t);
    btns(isHost?[['Invite',share,'alt'],['Start',startBet]]:[['Invite',share,'alt']]);
  }else if(st.phase==='nominate'){
    if(mine.nom===undefined){
      say('New shoe! Who wants to be the banker? (20s)'+' The banker must keep enough chips to pay.');
      btns([["I'll be banker",()=>{btns([]);send({a:'nom',v:true})},],['Pass',()=>{btns([]);send({a:'nom',v:false})},'alt']]);
    }else{say('Waiting for volunteers...');btns([])}
  }else if(st.phase==='vote'){
    const cand=st.players.filter(p=>p.nom&&p.on);
    if(mine.nom){say('You volunteered. The others are voting...');btns([])}
    else if(mine.vote===undefined){
      say('Vote for the banker (20s)');
      btns([...cand.map(c=>[c.name+' ('+fmt(c.chips)+')',()=>{btns([]);send({a:'vote',v:c.id})}]),['The house',()=>{btns([]);send({a:'vote',v:'house'})},'alt']]);
    }else{say('Waiting for other votes...');btns([])}
  }else if(st.phase==='bet'&&st.banker===me){
    const max=Math.floor(mine.chips/1.5),low=max<10;
    say(low?'Banker is out of chips. Top up before the round can start.':'You are the banker. Table limit '+fmt(max)+'. Top up to raise it.');
    const list=[500,1000,5000].map(v=>['+'+fmt(v),()=>{sfx('chip');send({a:'top',v})},low?'':'alt']);
    if(isHost)list.push(['Deal now',startInvest,'alt']);btns(list);
  }else if(st.phase==='bet'){
    if(mine.bet){say('Waiting for other bets...');btns(isHost?[['Deal now',startInvest,'alt']]:[])}
    else if(mine.skip){say('You sit this round out.');btns(isHost?[['Deal now',startInvest,'alt']]:[])}
    else if(st.room!==null&&st.room<10){say('Waiting for the banker to top up...');btns([])}
    else if(mine.chips<10){
      selRing.visible=false;say('Out of chips! Top up to keep playing (free play chips).');
      btns([...[500,1000,5000,10000].map(v=>['Top up '+fmt(v),()=>{btns([]);sfx('chip');send({a:'top',v})}]),...(H.solo&&isHost?[]:[['Sit out',()=>{btns([]);send({a:'skip'})},'alt']])]);
    }else{betUI(mine);if(st.note&&!Object.keys(draft).length)say(st.note+' Pick a box, then tap chips.')}
  }else if(st.phase==='invest'){investUI(st,mine)
  }else if(st.phase==='insure'){
    if(mine.bet&&mine.ins===undefined){
      say('Dealer shows an Ace. Insurance costs '+fmt(mine.bet/2)+', pays 2 : 1.');
      btns([['Insurance',()=>{btns([]);send({a:'ins',v:true})}],['No thanks',()=>{btns([]);send({a:'ins',v:false})},'alt']]);
    }else{say(st.players.every(p=>!p.bet||p.ins!==undefined||!p.on)?'Dealer card stays closed until everyone is done.':mine.bet&&mine.ins===0&&mine.chips<mine.bet/2?'Not enough chips for insurance.':'Waiting for insurance decisions...');btns([])}
  }else if(st.phase==='play'){
    const cur=st.players.find(p=>p.id===st.turn),h=mine.hands[mine.active];
    if(st.turn===me&&h&&!h.done&&h.cards.length>1&&score(h.cards)<21){
      const same=mine.hands.filter(x=>x.box===h.box);
      say('Box '+h.box+(same.length>1?', hand '+(same.indexOf(h)+1)+' of '+same.length:'')+'. '+(H.solo&&isHost?'Your move.':'Your turn (30s).'));
      const list=[];
      if(!h.aces)list.push(['Hit',act('hit')]);
      list.push(['Stand',act('stand'),'alt']);
      if(!h.aces)list.push(['Double',act('dbl'),'alt',mine.chips<h.bet||(st.room!==null&&st.room<h.bet)]);
      if(isPair(h))list.push(['Split',act('split'),'alt',mine.chips<h.bet||(st.room!==null&&st.room<h.bet)]);
      if(st.dealer[0]&&val(st.dealer[0])===10&&same.length===1&&!h.split&&h.cards.length===2)list.push(['Surrender',act('sur'),'alt']);
      btns(list);
    }else{say(cur?(cur.id===me?'Wait for your card...':cur.name+"'s turn"):'');btns([])}
  }else if(st.phase==='result'){
    const net=netOf(mine);
    if(st.banker!==me&&!mine.bankNet&&mine.insPay>0&&!backed(mine))say('Dealer Blackjack. Insurance won +'+fmt(mine.insPay-mine.ins)+(net===0?' · you break even':' · total '+(net>0?'+':'')+fmt(net)));
    else say(st.banker===me||mine.bankNet?'Banker result: '+(mine.bankNet>0?'+':'')+fmt(mine.bankNet)+(st.note?'. '+st.note:''):!mine.bet&&!backed(mine)?'Round over':Object.entries(mine.hands.reduce((n,h)=>(n[h.res]=(n[h.res]||0)+1,n),{})).map(([r,n])=>mine.hands.length>1?n+' '+r:'You '+r).join(' · ')+(backed(mine)?' · invest '+((mine.backPay-backed(mine))>0?'+':'')+fmt(mine.backPay-backed(mine)):'')+(mine.ins?(mine.insPay?', insurance won +'+fmt(mine.insPay-mine.ins):', insurance lost'):'')+' ('+(net>0?'+':'')+fmt(net)+')');
    if(H.solo&&isHost)btns([['Next round',startBet]]);
    else btns([[mine.next?'Waiting for others...':'Ready',()=>{btns([]);send({a:'next'})},'',!!mine.next]]);
  }else{say(st.phase==='deal'?'Dealing...':'Dealer plays...');btns([])}
}

/* ---------- Mulai ---------- */
try{$('name').value=localStorage.getItem('bj-name')||''}catch(e){}
$('join').value=(new URLSearchParams(location.search).get('meja')||'').slice(0,5);
if(!(window.THREE&&init3D())){$('create').disabled=$('enter').disabled=true;$('err').textContent='Failed to load. Check your internet and reload.'}
$('solo').onclick=solo;$('rank').onclick=showBoard;if(renderer)renderer.domElement.onclick=tapTable;
try{const v=+localStorage.getItem('bj-modal');if(okModal(v))$('modal').value=v}catch(e){}
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>$('modal').value=b.dataset.m);$('create').onclick=create;$('snd').onclick=()=>{mute=!mute;$('snd').textContent=mute?'🔇':'🔊'};$('enter').onclick=enter;
addEventListener('beforeunload',e=>{if(isHost&&Object.keys(H.conns).length){e.preventDefault();e.returnValue=''}});
/* opened from a room link: ask for a name and go straight in */
if(!$('enter').disabled)Invite.open({title:'Blackjack Nongkrong',param:'meja',len:5,max:10,lang:'en',name:$('name').value,join:(n,c)=>{$('name').value=n;$('join').value=c;enter()}});
