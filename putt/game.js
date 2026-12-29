
const AV=[{skin:"#d99a6c",hair:"#1c1512",hat:"cap"},{skin:"#f0bd93",hair:"#4a2416",hat:"visor",tail:1},{skin:"#b97a4e",hair:"#141010",hat:"bucket",beard:1},{skin:"#e6ac7e",hair:"#2a1a3a",hat:"band",bob:1}];
const COLORS=["#e23b3b","#ff8a1f","#f2c230","#2fa85a","#1fb7c9","#2468c8","#8a4bd0","#ff5aa5"];
function face(i,col,sz){const a=AV[i],hat={cap:`<path d="M17 25q15-19 30 0z" fill="${col}"/><rect x="34" y="22" width="22" height="5" rx="2.5" fill="${col}"/>`,visor:`<rect x="17" y="20" width="30" height="6" rx="3" fill="#fff"/><rect x="34" y="23" width="19" height="4" rx="2" fill="${col}"/>`,bucket:`<path d="M20 24q0-16 12-16t12 16z" fill="${col}"/><rect x="13" y="22" width="38" height="5" rx="2.5" fill="${col}"/>`,band:`<rect x="17" y="20" width="30" height="5" rx="2.5" fill="${col}"/>`}[a.hat];
 return`<svg viewBox="0 0 64 64" width="${sz}" height="${sz}"><circle cx="32" cy="32" r="31" fill="#bfe6ff"/>${a.tail?`<ellipse cx="13" cy="36" rx="7" ry="13" fill="${a.hair}"/>`:""}${a.bob?`<rect x="14" y="18" width="36" height="30" rx="16" fill="${a.hair}"/>`:""}<path d="M10 62q4-18 22-18t22 18q-22 6-44 0z" fill="${col}"/><circle cx="32" cy="30" r="15" fill="${a.skin}"/><path d="M17 28q0-17 15-17t15 17q-8-10-15-8t-15 8z" fill="${a.hair}"/>${a.beard?`<path d="M19 33q2 16 13 16t13-16q-13 9-26 0z" fill="${a.hair}"/>`:""}<circle cx="26" cy="31" r="2.3" fill="#111"/><circle cx="38" cy="31" r="2.3" fill="#111"/><circle cx="23" cy="36" r="2.6" fill="#ff7a7a" opacity=".45"/><circle cx="41" cy="36" r="2.6" fill="#ff7a7a" opacity=".45"/><path d="M27 38q5 4 10 0" stroke="${a.beard?"#fff":"#7a2e1c"}" stroke-width="2" fill="none" stroke-linecap="round"/>${hat}</svg>`}

const PUTTERS={blade:{n:"Blade",d:"Pure feel. Face errors and off-centre strikes cost more",k:.17,loss:.1,twist:.05},
 mallet:{n:"Mallet",d:"Forgiving: straighter face, less speed lost off-centre",k:.11,loss:.045,twist:.022}};
let me={name:"Player",av:0,color:"#2468c8",putter:"mallet"};try{Object.assign(me,JSON.parse(localStorage.getItem("longputtme")||"{}"))}catch(e){}
const $=id=>document.getElementById(id),esc=t=>String(t).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
// units are metres. Cup 108 mm, ball 42.7 mm, gimme circle 0.5 m
const CUP=.054,GIMME=.5,GR=15,VE=4,G=9.81*5/7;
const DIST=[7,9,12,6,14,8,11,5,16,10,13,6,15,9,12,8,11,18];
const NM=["Opening Read","Two Tier","The Ridge","Quiet Slider","Grain Runner","Saddle","False Front","Short Fuse","The Long Haul","Turtle Back","Double Break","Amen Line","Bowl Feeder","Shelf Life","Downhill Dare","Crosswise","The Decider","The Salad Bowl"];
const BOWL={c:.1,e:.03,R:9.2,start:6};
let h=0,putts=0,scores=[],hole,ball=[0,0],vel=null,aim=0,drag=null,busy=true,lipped=false,used=0,t0=0,running=false,trail=[];
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const elapsed=()=>used+(running?Date.now()-t0:0),clock=ms=>{const t=Math.floor(ms/1000);return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")};
const startClock=()=>{if(!running){t0=Date.now();running=true}},stopClock=()=>{used=elapsed();running=false};
function bowlHole(){const{c,e,R:rim,start}=BOWL,out=.03,
 z=(x,y)=>{const d=Math.hypot(x,y);return c*(Math.sqrt(Math.min(d,rim)**2+e*e))-out*Math.max(0,d-rim)},
 gr=(x,y)=>{const d=Math.hypot(x,y),k=d<rim?c/Math.sqrt(d*d+e*e):-out/d;return[x*k,y*k]};
 return{z,gr,cup:[0,0],start:[0,-start],stimp:12,grain:null,shape:[0,0],bowl:true}}
function makeHole(n){if(n==17)return bowlHole();let s=n*7919+101;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<5;i++)r();
 const ta=r()*6.28,tm=.006+r()*.012,bumps=Array.from({length:3},()=>({x:(r()-.5)*20,y:(r()-.5)*20,s:3+r()*3.5,a:(r()<.5?-1:1)*(.06+r()*.14)})),
  tier=n%3==1?{a:r()*6.28,h:.1+r()*.08,o:(r()-.5)*5}:null,stimp=+(11+r()*2).toFixed(1),grain=n%4==0||n%5==2?r()*6.28:null,shape=[r()*6.28,r()*6.28];
 let k=1;const raw=(x,y)=>{let z=tm*(Math.cos(ta)*x+Math.sin(ta)*y);for(const b of bumps)z+=b.a*Math.exp(-((x-b.x)**2+(y-b.y)**2)/(2*b.s*b.s));if(tier)z+=tier.h*Math.tanh((x*Math.cos(tier.a)+y*Math.sin(tier.a)-tier.o)/2.2);return z};
 const z=(x,y)=>k*raw(x,y),gr=(x,y)=>[(z(x+.05,y)-z(x-.05,y))/.1,(z(x,y+.05)-z(x,y-.05))/.1];
 let mx=0;for(let x=-GR;x<=GR;x+=.7)for(let y=-GR;y<=GR;y+=.7)mx=Math.max(mx,Math.hypot(...gr(x,y)));k=Math.min(1.4,.043/mx);
 const L=DIST[n];let cup,start;for(let i=0;i<4000;i++){const a=r()*6.28,c=[Math.cos(a)*L/2+(r()-.5)*4,Math.sin(a)*L/2+(r()-.5)*4],d=a+3.14+(r()-.5)*.5,b=[c[0]+Math.cos(d)*L,c[1]+Math.sin(d)*L];
  if(Math.hypot(...c)<GR-3&&Math.hypot(...b)<GR-1.5&&Math.hypot(...gr(...c))<=(i<3000?.026:.034)){cup=c;start=b;break}}
 if(!cup){cup=[0,L/2];start=[0,-L/2]}
 return{z,gr,cup,start,stimp,grain,shape}}
const edge=a=>GR*(1+.09*Math.sin(3*a+hole.shape[0])+.06*Math.sin(5*a+hole.shape[1]));
const surface=p=>{const d=Math.hypot(...p),e=edge(Math.atan2(p[1],p[0]));return d<e?0:d<e+1.2?1:2};
// stimpmeter release speed is 1.83 m/s; deceleration follows from the roll distance
const decel=()=>1.83*1.83/(2*hole.stimp*.3048);
function roll(b,v,dt,st){const s=Math.hypot(...v),sf=surface(b);let A=decel()*[1,2.6,7][sf];const g=hole.gr(...b);
 if(hole.grain!=null&&s>0)A*=1-.07*(v[0]*Math.cos(hole.grain)+v[1]*Math.sin(hole.grain))/s;
 if(s<=A*dt&&G*Math.hypot(...g)<A)return 1;
 const f=s>A*dt?(s-A*dt)/s:0;v[0]=v[0]*f-G*g[0]*dt;v[1]=v[1]*f-G*g[1]*dt;
 const p=[b[0],b[1]];b[0]+=v[0]*dt;b[1]+=v[1]*dt;
 const c=hole.cup,dx=b[0]-p[0],dy=b[1]-p[1],t=Math.max(0,Math.min(1,((c[0]-p[0])*dx+(c[1]-p[1])*dy)/(dx*dx+dy*dy||1))),q=[p[0]+t*dx,p[1]+t*dy],off=dist(q,c);
 if(off<CUP){const sp=Math.hypot(...v);
  // the faster the ball, the closer to the centre it has to arrive
  if(sp<Math.max(.8,1.63*(1-(off/CUP)**2))){st.in=[b[0],b[1]];b[0]=c[0];b[1]=c[1];return 2}
  if(!st.lip){st.lip=true;const side=Math.sign(v[0]*(c[1]-q[1])-v[1]*(c[0]-q[0]))||1,an=-side*(.6*off/CUP),co=Math.cos(an),sn=Math.sin(an),m=.6+.25*off/CUP;const x=v[0],y=v[1];v[0]=(x*co-y*sn)*m;v[1]=(x*sn+y*co)*m}}
 return 0}
// ---------- stroke ----------
let stroke=null;
function hit(flat,swipeDeg,mm){const P=PUTTERS[me.putter],face=Math.max(-7,Math.min(7,swipeDeg*P.k+mm*P.twist)),path=Math.max(-10,Math.min(10,swipeDeg*.35));
 const start=aim-(face*.85+path*.15)*Math.PI/180,sp=Math.sqrt(2*decel()*flat)*(1-P.loss*(mm/20)**2);
 vel=[-Math.sin(start)*sp,Math.cos(start)*sp];putts++;busy=true;lipped={lip:false};trail=[[...ball]];stroke={face,path,mm,sp};const c=hole.cup,n=dist(c,ball)||1;shot={from:[...ball],u:[-Math.sin(start),Math.cos(start)]};$("rep").style.display="none";$("msg").style.display="none";$("coach").style.display="none";hud()}
const fmt=(v,a,b)=>Math.abs(v)<.15?"Square":Math.abs(v).toFixed(1)+"° "+(v>0?a:b);
function report(){const s=stroke;if(!s)return;$("rep").style.display="block";$("rep").innerHTML="Face <b>"+fmt(s.face,"open","closed")+"</b><br>Path <b>"+fmt(s.path,"in-to-out","out-to-in")+"</b><br>Strike <b>"+(Math.abs(s.mm)<2?"Centre":Math.round(Math.abs(s.mm))+" mm "+(s.mm>0?"toe":"heel"))+"</b><br>Ball speed <b>"+s.sp.toFixed(2)+" m/s</b>"}
function say(t){$("msg").style.display=t?"block":"none";$("msg").innerHTML=t}
function stopped(sunk){const lip=lipped.lip;vel=null;if(tut)return tutStopped(sunk);report();
 if(sunk){ball=[...hole.cup];return finishHole(putts,false)}
 const d=dist(ball,hole.cup);
 if(d<=GIMME)return finishHole(putts+1,true);
 if(putts>=4){return finishHole(6,false,true)}
 busy=false;faceHole();say((lip?"Lip out! ":"")+d.toFixed(1)+" m left · putt again");hud()}
const rel=n=>n>0?"+"+n:n<0?""+n:"E",total=()=>scores.reduce((t,s)=>t+s-2,0);
const label=n=>({1:"BIRDIE!",2:"PAR",3:"BOGEY",4:"DOUBLE BOGEY"})[n]||"+"+(n-2);
function table(){let out="";for(const o of[0,9]){let a="<tr><th>Green</th>",c="<tr><th>"+esc(me.name.slice(0,6))+"</th>",T=0;
 for(let i=o;i<o+9;i++){const n=scores[i];a+="<th>"+(i+1)+"</th>";c+="<td><span class='m "+(!n?"":n==1?"bd":n==2?"":n==3?"bg":"db")+"'>"+(n||"-")+"</span></td>";T+=n||0}
 out+="<table>"+a+"<th>"+(o?"In":"Out")+"</th></tr>"+c+"<td><b>"+(T||"-")+"</b></td></tr></table>"}return out+"<p><small>Par is 2 on every green. <span class='m bd'>1</span> Birdie <span class='m bg'>3</span> Bogey <span class='m db'>4</span> Double+</small></p>"}
let onOk;
function modal(html,btn,fn){busy=true;onOk=fn;$("card").innerHTML=html+"<button id='ok'>"+btn+"</button>";$("modal").style.display="flex";$("ok").onclick=()=>{$("modal").style.display="none";busy=false;onOk()}}
function finishHole(n,gimme,picked){busy=true;stopClock();scores[h]=n;startParty(picked?4:n);say(picked?"Picked up":gimme?"Gimme! Inside 0.5 m":"In the hole!");hud();
 const icons=n==1?["🐦","🎉","🎊"]:n==2?["👏","⛳"]:["🌧","💧"],cnt=n==1?36:10;let fx="";for(let i=0;i<cnt;i++)fx+="<i style='left:"+(i*137%100)+"%;animation-delay:"+(i%12)*.13+"s'>"+icons[i%icons.length]+"</i>";
 setTimeout(()=>modal("<div class='fx'>"+fx+"</div>"+face(me.av,me.color,72)+"<div class='sc' style='color:"+(n==1?"#c62828":n==2?"#1d6b3a":"#1b4f9c")+"'>"+label(n)+"</div><p><b>"+esc(me.name)+"</b> · "+NM[h]+"<br>"+(picked?"Picked up after 4 putts":gimme?"Gimme: tap-in counted":"Holed in "+n+(n==1?" putt":" putts"))+" · ⏸ "+clock(elapsed())+"</p>"+table(),h<17?"Continue ▶":"See results ▶",()=>{if(h<17){h++;load();startClock()}else results()}),n==1?3600:2800)}
function results(){const sum=scores.reduce((a,b)=>a+b,0),birdies=scores.filter(x=>x==1).length,tm=elapsed();let best=null;try{best=+localStorage.getItem("longputtbest")||null;if(!best||sum<best)localStorage.setItem("longputtbest",sum)}catch(e){}
 modal(face(me.av,me.color,72)+"<h2>"+rel(total())+" · "+birdies+" birdie"+(birdies==1?"":"s")+"</h2><p>"+esc(me.name)+": "+sum+" strokes in "+clock(tm)+"<br>"+(!best||sum<best?"New best round!":"Best round: "+best)+"</p>"+table(),"Play again",()=>{scores=[];used=0;h=0;startScreen()})}
// ---------- tutorial: one practice green, unlimited tries ----------
let tut=null,shot=null;
function tutHole(){const z=(x,y)=>.018*x+.008*y;return{z,gr:()=>[.018,.008],cup:[0,2.5],start:[0,-2.5],stimp:12,grain:null,shape:[0,0]}}
const TUT=[
 ["1 · Read the green","This putt is <b>5 m</b>, slightly <b>uphill</b>, and the ground tilts so the ball <b>breaks left</b>. Check the box at top left and the arrows on the small map: they point downhill. Grid colour: red is high, blue is low."],
 ["2 · Aim","Because it breaks left, aim <b>right</b> of the cup. Swipe sideways on the green, or tap ◀ ▶. Aim about <b>50 to 60 cm right</b>."],
 ["3 · Stroke","Put your finger on the green, <b>pull down</b> to set the power, then <b>swipe straight up</b> past where you started. Pull to about the white <b>cup</b> line, a little further for uphill."],
 ["4 · Your stroke",""],
 ["5 · Speed","Friction slows the ball all the way. <b>Stimp</b> is green speed: higher means faster. Uphill needs more power, downhill less. <b>Grain</b> (on some greens) speeds or slows the roll. A slow ball has more break and drops more easily; a fast one can lip out."],
 ["6 · Scoring","Holed = <b>birdie</b>. Stops inside the yellow 0.5 m circle = <b>par</b> (gimme). Further away: putt again. After 4 putts you pick up.<br>Practise as often as you like, then start the round."]];
function coach(){if(!tut){$("coach").style.display="none";return}
 const i=tut.step,c=$("coach");let body=TUT[i][1];
 if(i==3){const k=stroke;body=(tut.result?"<b>"+tut.result+"</b><br>":"")+(k?"Face <b>"+fmt(k.face,"open","closed")+"</b> · Path <b>"+fmt(k.path,"in-to-out","out-to-in")+"</b> · Strike <b>"+(Math.abs(k.mm)<2?"Centre":Math.round(Math.abs(k.mm))+" mm "+(k.mm>0?"toe":"heel"))+"</b><br>":"")+"<b>Face</b> mostly sets the start line: open goes right, closed goes left. A crooked upswing changes face and path. Finishing left or right of your start point moves the strike off centre and loses speed."}
 const last=i==TUT.length-1,b=[["skip",tut.back?"Exit":"Skip","alt"]];
 if(i>=3)b.push(["again","Putt again","alt"]);
 if(i!=2)b.push(["next",last?(tut.back?"Back to round":"Start round ▶"):"Next ▶",""]);
 c.style.display=vel?"none":"block";c.innerHTML="<h3>🎓 "+TUT[i][0]+"</h3>"+body+"<div class='b'>"+b.map(x=>"<button id='t_"+x[0]+"' class='"+x[2]+"'>"+x[1]+"</button>").join("")+"</div>";
 $("t_skip").onclick=endTutorial;
 if($("t_next"))$("t_next").onclick=()=>{if(last)return endTutorial();tut.step++;if(tut.step==2||tut.step==4&&ball[1]!=hole.start[1])tutReset();else coach()};
 if($("t_again"))$("t_again").onclick=()=>{tut.step=2;tutReset()}}
function tutReset(){endParty();const a=aim,keep=tut.step<=2;ball=[...hole.start];vel=null;putts=0;busy=false;shot=null;faceHole();if(keep&&tut.tries==0)aim=a;cam=null;$("rep").style.display="none";$("msg").style.display="none";hud();coach()}
function tutStopped(sunk){tut.tries++;const d=dist(ball,hole.cup);if(sunk)ball=[...hole.cup];
 tut.result=sunk?"In the hole! That's a birdie.":d<=GIMME?"Inside the circle: gimme par.":d.toFixed(1)+" m from the cup.";
 busy=true;putts=1;if(sunk||d<=GIMME)startParty(sunk?1:2);if(!sunk)faceHole();if(tut.step<4)tut.step=3;say(tut.result);hud();coach()}
function startTutorial(back){endParty();tut={step:0,back:back||null,tries:0,result:""};stopClock();try{localStorage.setItem("longputttut","1")}catch(e){}
 h=back?back.h:0;hole=tutHole();ball=[...hole.start];vel=null;putts=0;busy=false;stroke=null;drag=null;shot=null;faceHole();build();$("rep").style.display="none";say("");$("card_b").style.visibility="hidden";hud();coach()}
function endTutorial(){const back=tut.back;tut=null;shot=null;coach();$("card_b").style.visibility="";
 if(back){h=back.h;load();putts=back.putts;ball=[...back.ball];aim=back.aim;hud()}else{h=0;load()}startClock()}
// ---------- celebrations that come out of the hole ----------
let party=null;
function endParty(){if(party){world&&world.remove(party.g);party=null}}
function startParty(n){endParty();const g=new THREE.Group();world.add(g);g.position.copy(V(hole.cup));
 const u=shot?[...shot.u]:fwd(),items=[],M=(geo,col,par,x,y,z,sx,sy,sz)=>{const m=add(geo,B(col),par);m.position.set(x||0,y||0,z||0);if(sx)m.scale.set(sx,sy,sz);return m},
 S=new THREE.SphereGeometry(1,12,9),K=new THREE.ConeGeometry(1,1,8),Q=new THREE.PlaneGeometry(1,1),G_=()=>{const o=new THREE.Group();g.add(o);return o};
 const eyes=(o,y,z,dx,r)=>[-dx,dx].forEach(x=>{M(S,"#ffffff",o,x,y,z,r,r,r);M(S,"#111111",o,x,y,z+r*.75,r*.5,r*.5,r*.5)});
 const face_=new THREE.Group();g.add(face_);face_.rotation.y=Math.atan2(-u[0],u[1]);
 if(n==1){for(let i=0;i<9;i++){const o=G_(),col=COLORS[i%8];M(S,col,o,0,0,0,.08,.075,.12);eyes(o,.04,.09,.035,.026);M(K,"#ff9f1c",o,0,0,.15,.025,.07,.025).rotation.x=Math.PI/2;
    const w=[-1,1].map(sd=>{const p=new THREE.Group();o.add(p);M(S,col,p,sd*.11,0,0,.12,.012,.065);return p});items.push({o,w,i,bird:true})}
   for(let i=0;i<90;i++){const o=M(Q,COLORS[i%8],g,0,0,0,.045,.03,1);items.push({o,i,conf:true,v:[Math.cos(i*2.4)*(.3+(i%7)*.11),2+(i%5)*.45,Math.sin(i*2.4)*(.3+(i%7)*.11)]})}}
 else if(n==2){const o=new THREE.Group();face_.add(o);M(S,"#8a5a3b",o,0,0,0,.17,.24,.15);M(S,"#e8b48a",o,0,.02,.13,.09,.07,.05);M(S,"#ff6f91",o,0,.06,.19,.035,.03,.03);eyes(o,.13,.11,.06,.035);M(S,"#2468c8",o,0,.21,0,.14,.07,.14);
   const paw=M(S,"#e8b48a",o,.21,.08,.05,.055,.055,.055);M(Q,"#ffffff",o,0,-.07,.16,.04,.06,1);items.push({o,paw,mole:true})}
 else if(n==3){const o=G_();M(S,"#4cb944",o,0,0,0,.17,.12,.17);eyes(o,.13,.09,.08,.05);M(S,"#2f7d32",o,-.16,-.06,0,.07,.04,.12);M(S,"#2f7d32",o,.16,-.06,0,.07,.04,.12);const tongue=M(S,"#ff5a7a",o,0,-.02,.2,.035,.015,.1);o.rotation.y=face_.rotation.y;items.push({o,tongue,frog:true})}
 else{const o=G_();for(const[x,y,r]of[[0,0,.26],[.24,-.04,.19],[-.24,-.04,.2],[.08,.13,.18]])M(S,"#7b8494",o,x,y,0,r,r*.75,r*.8);eyes(o,0,.21,.08,.04);items.push({o,cloud:true});
   for(let i=0;i<40;i++){const d=M(S,"#3aa0ff",g,0,0,0,.012,.05,.012);items.push({o:d,i,drop:true})}}
 party={g,u,items,t:0}}
function celebrate(dt){if(!party)return;const t=party.t+=dt;
 for(const p of party.items){const o=p.o;
  if(p.bird){const q=Math.max(0,t-p.i*.13),a=p.i*.7+q*2.6,r=Math.min(.5,q*.4);o.visible=q>0;o.position.set(Math.cos(a)*r,q<1.6?q*.75:1.2+Math.sin(q*3+p.i)*.12,Math.sin(a)*r);o.rotation.y=-a;p.w[0].rotation.z=Math.sin(t*22+p.i)*.8;p.w[1].rotation.z=-p.w[0].rotation.z}
  else if(p.conf){o.position.set(p.v[0]*t*.7,Math.max(.01,p.v[1]*t-1.9*t*t),p.v[2]*t*.7);o.rotation.set(t*7+p.i,t*5,p.i)}
  else if(p.mole){o.position.y=-.3+.5*Math.min(1,t*1.8)+(t>.6?Math.sin(t*7)*.025:0);o.rotation.z=Math.sin(t*5)*.1;p.paw.position.y=.1+Math.abs(Math.sin(t*8))*.14}
  else if(p.frog){const q=t*1.5,n=Math.floor(q),f=q-n,x=n=>n==0?0:(n%2?.45:-.45);o.position.set(x(n)+(x(n+1)-x(n))*f,.08+Math.sin(f*Math.PI)*.45,0);p.tongue.scale.z=.02+Math.max(0,Math.sin(t*6))*.16}
  else if(p.cloud){o.position.set(Math.sin(t*2)*.08,1.1,0);o.rotation.y=Math.atan2(-party.u[0],party.u[1])}
  else{const f=(t*1.6+p.i*.137)%1;o.position.set(Math.cos(p.i*2.4)*(.05+p.i%6*.065),1-f,Math.sin(p.i*2.4)*(.05+p.i%6*.065))}}}
// ---------- 3D ----------
const R=new THREE.WebGLRenderer({canvas:$("c"),antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));
const scene=new THREE.Scene();scene.background=new THREE.Color("#a9d5f2");scene.fog=new THREE.Fog("#a9d5f2",45,140);
const camera=new THREE.PerspectiveCamera(55,1,.05,500);scene.add(new THREE.HemisphereLight(0xffffff,0x35602f,.72));const sun=new THREE.DirectionalLight(0xfff0cc,.4);sun.position.set(30,25,10);scene.add(sun);
const L=c=>new THREE.MeshLambertMaterial({color:c}),B=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c,side:THREE.DoubleSide},o));
const Y=(p,o=0)=>hole.z(p[0],p[1])*VE+o,V=(p,o=0)=>new THREE.Vector3(p[0],Y(p,o),-p[1]);
let world,ballM,golfer,beads=[],aimLine,cam=null,flag;
function add(geo,mat,parent){const m=new THREE.Mesh(geo,mat);(parent||world).add(m);return m}
function build(){if(world){scene.remove(world);world.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&o.material.dispose()})}world=new THREE.Group();scene.add(world);
 const geo=new THREE.PlaneGeometry(70,70,280,280),pos=geo.attributes.position,col=[],c=new THREE.Color();
 for(let i=0;i<pos.count;i++){const p=[pos.getX(i),pos.getY(i)],sf=surface(p),z=Y(p);pos.setZ(i,z);const g=hole.gr(...p),stripe=Math.floor((p[0]+p[1])/1.6)&1;
  c.set(sf==0?(stripe?"#7cc95a":"#73c052"):sf==1?"#569a3e":"#3c7632").offsetHSL(0,0,Math.max(-.09,Math.min(.09,(g[0]-g[1])*1.6)));col.push(c.r,c.g,c.b)}
 geo.setAttribute("color",new THREE.Float32BufferAttribute(col,3));geo.computeVertexNormals();
 add(geo,new THREE.MeshLambertMaterial({vertexColors:true})).rotation.x=-Math.PI/2;
 const lp=[],lc=[],mid=hole.z(...hole.cup);const put=(x,y)=>{lp.push(x,Y([x,y],.012),-y);c.setHSL(.58-Math.max(0,Math.min(1,(hole.z(x,y)-mid+.2)/.4))*.56,.95,.5);lc.push(c.r,c.g,c.b)};
 for(let a=-18;a<=18;a++)for(let b=-18;b<18;b+=.25){if(!surface([a,b])&&!surface([a,b+.25])){put(a,b);put(a,b+.25)}if(!surface([b,a])&&!surface([b+.25,a])){put(b,a);put(b+.25,a)}}
 const lg=new THREE.BufferGeometry();lg.setAttribute("position",new THREE.Float32BufferAttribute(lp,3));lg.setAttribute("color",new THREE.Float32BufferAttribute(lc,3));world.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.55})));
 const bg=new THREE.SphereGeometry(.018,6,4);beads=[];for(let i=0;i<220;i++){const m=add(bg,B("#ffffff"));beads.push({m,p:null,age:0})}
 const hole_=add(new THREE.CircleGeometry(CUP,32),B("#0a0a0a"));hole_.position.copy(V(hole.cup,.016));hole_.rotation.x=-Math.PI/2;
 const ring=(r,w,color,op,seg)=>{for(let i=0;i<seg;i+=2){const a=i/seg*6.283,b=(i+1.2)/seg*6.283,pts=[];for(let k=0;k<=4;k++){const an=a+(b-a)*k/4;pts.push(V([hole.cup[0]+Math.cos(an)*r,hole.cup[1]+Math.sin(an)*r],.02))}
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),6,w,4),B(color,{transparent:true,opacity:op}))}};
 ring(GIMME,.004,"#ffe04a",.6,36);
 flag=new THREE.Group();world.add(flag);flag.position.copy(V(hole.cup));add(new THREE.CylinderGeometry(.008,.008,2.1,8),L("#f4f4f4"),flag).position.y=1.05;const f=add(new THREE.PlaneGeometry(.5,.3),B("#e8312f"),flag);f.position.set(.26,1.95,0);
 ballM=add(new THREE.SphereGeometry(1,20,14),L("#ffffff"));
 aimLine=add(new THREE.BufferGeometry(),B("#ffffff",{transparent:true,opacity:.8}));
 golfer=makeGolfer();world.add(golfer);
 let s=h*31+7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=0;i<120;i++){const a=rnd()*6.283,d=24+rnd()*22,p=[Math.cos(a)*d,Math.sin(a)*d],ht=3+rnd()*5,t=add(new THREE.ConeGeometry(ht*.3,ht,7),L(rnd()<.5?"#1f5b31":"#2b7038"));t.position.copy(V(p,ht/2))}
 // gallery behind the ropes
 const person=new THREE.CylinderGeometry(.22,.3,1.2,8),headG=new THREE.SphereGeometry(.2,8,6);for(let i=0;i<70;i++){const a=i*.0898*(i>35?1:1)+(h*1.3),p=[Math.cos(a)*20.5,Math.sin(a)*20.5];add(person,L(COLORS[i%8])).position.copy(V(p,.6));add(headG,L(["#f0bd93","#b97a4e","#d99a6c"][i%3])).position.copy(V(p,1.4))}
 cam=null}
function makeGolfer(){const g=new THREE.Group(),a=AV[me.av],c=me.color,part=(geo,col,x,y,z,sx,sy,sz,par)=>{const m=add(geo,new THREE.MeshLambertMaterial({color:col,transparent:true,opacity:.5}),par||g);m.position.set(x,y,z);m.scale.set(sx,sy,sz);return m};
 const tube=new THREE.CylinderGeometry(1,1,1,12),ball1=new THREE.SphereGeometry(1,14,10),box=new THREE.BoxGeometry(1,1,1);
 [-.13,.13].forEach(x=>{part(tube,"#2e3440",x,.42,0,.09,.84,.09);part(ball1,"#fff",x,.04,.05,.11,.07,.17)});
 part(tube,c,0,1.15,0,.24,.62,.18);part(ball1,a.skin,0,1.7,0,.21,.22,.21);part(ball1,a.hair,0,1.82,-.03,.22,.15,.22);part(tube,c,0,1.9,0,.23,.05,.23);if(a.tail)part(ball1,a.hair,0,1.6,-.23,.09,.22,.09);if(a.beard)part(ball1,a.hair,0,1.6,.11,.14,.11,.11);
 const arm=new THREE.Group();arm.position.set(0,1.35,0);g.add(arm);part(tube,a.skin,.2,-.22,0,.05,.55,.05,arm).rotation.z=.7;part(tube,"#cfd5dd",.55,-.82,0,.015,1.05,.015,arm).rotation.z=.35;part(box,"#333",.76,-1.32,0,.16,.07,.12,arm);
 g.userData.arm=arm;g.scale.setScalar(.8);return g}
const faceHole=()=>{aim=Math.atan2(-(hole.cup[0]-ball[0]),hole.cup[1]-ball[1])};
const fwd=()=>[-Math.sin(aim),Math.cos(aim)];
function readUI(){const d=dist(ball,hole.cup),dz=(hole.z(...hole.cup)-hole.z(...ball))*100,g=hole.gr(...ball),u=[(hole.cup[0]-ball[0])/d,(hole.cup[1]-ball[1])/d];
 let side=0;for(let i=0;i<20;i++){const q=hole.gr(ball[0]+u[0]*d*(i+.5)/20,ball[1]+u[1]*d*(i+.5)/20);side+=(q[0]*u[1]-q[1]*u[0])/20}
 let grain="";if(hole.grain!=null){const down=u[0]*Math.cos(hole.grain)+u[1]*Math.sin(hole.grain);grain="<br>Grain: "+(down>.5?"with you (faster)":down<-.5?"into you (slower)":"across")}
 $("read").innerHTML="<b>"+d.toFixed(1)+" m</b>"+(Math.abs(dz)<2?"Level":dz>0?"▲ "+Math.round(dz)+" cm uphill":"▼ "+Math.round(-dz)+" cm downhill")+"<br>Slope at ball "+(Math.hypot(...g)*100).toFixed(1)+"%<br>Side slope "+Math.abs(side*100||0).toFixed(1)+"% "+(!(Math.abs(side)>=.001)?"":side>0?"(breaks left)":"(breaks right)")+grain}
function hud(){$("hH").textContent=tut?"TUT":h+1+"/18";$("hP").textContent=vel?putts:putts+1;$("hS").textContent=hole.stimp.toFixed(1);$("hC").textContent=rel(total());readUI();
 const d=dist(ball,hole.cup),to=Math.atan2(-(hole.cup[0]-ball[0]),hole.cup[1]-ball[1]),off=Math.tan(Math.max(-1.2,Math.min(1.2,aim-to)))*d;
 $("info").innerHTML="<b>"+(Math.abs(off)<.03?"Aim: at the cup":"Aim: "+(Math.abs(off)<1?Math.round(Math.abs(off)*100)+" cm ":Math.abs(off).toFixed(1)+" m ")+(off>0?"left":"right"))+"</b><br>"+(tut?"Tutorial":NM[h])}
function load(){endParty();hole=makeHole(h);ball=[...hole.start];vel=null;putts=0;busy=false;stroke=null;drag=null;faceHole();build();$("rep").style.display="none";say(hole.bowl?NM[h]+" · hit it anywhere!":NM[h]+" · for birdie");hud()}
function step(dt){if(!vel)return;const n=Math.ceil(dt*240);for(let i=0;i<n;i++){const r=roll(ball,vel,dt/n,lipped);trail.push([...ball]);if(r){stopped(r==2);return}}}
let last=performance.now(),drop=0;
function frame(now){const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;step(dt);
 beads.forEach(b=>{b.age-=dt;if(!b.p||b.age<0||surface(b.p)){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*GR;b.p=[Math.cos(a)*r,Math.sin(a)*r];b.age=1.5+Math.random()*2}const g=hole.gr(...b.p);b.p=[b.p[0]-g[0]*22*dt,b.p[1]-g[1]*22*dt];b.m.position.copy(V(b.p,.03))});
 const d=dist(ball,hole.cup),f=fwd();let want,look;
 const sunk=busy&&!vel&&d<CUP;
 if(party){const c=hole.cup,u=party.u;want=V([c[0]-u[0]*2.6,c[1]-u[1]*2.6],1.5);look=V(c,.55)}
 else if((vel||sunk)&&shot){const u=shot.u;
  if(vel){const sp=Math.hypot(...vel);if(sp>.25){const k=Math.min(1,dt*2.5);u[0]+=(vel[0]/sp-u[0])*k;u[1]+=(vel[1]/sp-u[1])*k;const n=Math.hypot(...u)||1;u[0]/=n;u[1]/=n}
   say(sp.toFixed(2)+" m/s · "+d.toFixed(1)+" m to cup")}
  want=V([ball[0]-u[0]*2.1,ball[1]-u[1]*2.1],1.25);look=V([ball[0]+u[0]*.7,ball[1]+u[1]*.7])}
 else{want=V([ball[0]-f[0]*3,ball[1]-f[1]*3],1.7+d*.1);look=V([ball[0]+f[0]*d*.55,ball[1]+f[1]*d*.55])}
 if(!cam)cam={p:want.clone(),l:look.clone()};else{const k=drag&&drag.mode=="aim"?1:vel&&!party?1-Math.exp(-dt*9):.08;cam.p.lerp(want,k);cam.l.lerp(look,k)}
 cam.p.y=Math.max(cam.p.y,Y([cam.p.x,-cam.p.z],.7));camera.position.copy(cam.p);camera.lookAt(cam.l);
 const br=Math.max(.022,Math.min(.03,camera.position.distanceTo(V(ball))*.0065)),at=sunk&&lipped.in?[0,1].map(i=>lipped.in[i]+(ball[i]-lipped.in[i])*Math.min(1,drop*2)):ball;drop=sunk?Math.min(1,drop+dt*3):0;ballM.position.copy(V(at,br-drop*br*2.2));ballM.scale.setScalar(br);
 golfer.visible=!party&&!((vel||sunk)&&shot&&dist(ball,shot.from)>.8);if(!vel&&!sunk){golfer.position.copy(V([ball[0]-Math.cos(aim)*.85,ball[1]-Math.sin(aim)*.85]));golfer.rotation.y=aim+Math.PI;golfer.userData.arm.rotation.z=drag&&drag.mode=="stroke"?-drag.now*.5:0}
 flag.visible=!party&&!(vel&&d<1.5);celebrate(dt);
 aimLine.visible=!vel&&!busy;if(aimLine.visible){const pts=[];for(let i=1;i<=8;i++)pts.push(V([ball[0]+f[0]*i*.22,ball[1]+f[1]*i*.22],.03));aimLine.geometry.dispose();aimLine.geometry=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),16,.008,4)}
 const ch=$("coach").style.display=="block"?$("coach").offsetHeight:0,cw=$("wrap").clientWidth,wh=$("wrap").clientHeight;if(ch)camera.setViewOffset(cw,wh,0,ch*.65,cw,wh);else if(camera.view)camera.clearViewOffset();
 $("hT").textContent=clock(elapsed());R.render(scene,camera);miniMap();padDraw();requestAnimationFrame(frame)}
function miniMap(){const g=$("mm").getContext("2d"),k=6.3,S=p=>[120+p[0]*k,120-p[1]*k];g.clearRect(0,0,240,240);g.beginPath();for(let a=0;a<6.3;a+=.1){const e=edge(a);g.lineTo(...S([Math.cos(a)*e,Math.sin(a)*e]))}g.fillStyle="#6cbc50";g.fill();
 g.strokeStyle="#0d3a1a";g.lineWidth=1.5;for(let x=-12;x<=12;x+=4)for(let y=-12;y<=12;y+=4){const gr=hole.gr(x,y),m=Math.hypot(...gr)||1,l=Math.min(14,m*420),p=S([x,y]),u=[-gr[0]/m,gr[1]/m],q=[p[0]+u[0]*l,p[1]+u[1]*l];g.beginPath();g.moveTo(...p);g.lineTo(...q);g.moveTo(q[0]-u[0]*4-u[1]*3,q[1]-u[1]*4+u[0]*3);g.lineTo(...q);g.lineTo(q[0]-u[0]*4+u[1]*3,q[1]-u[1]*4-u[0]*3);g.stroke()}
 if(trail.length>1){g.strokeStyle="#fff";g.beginPath();trail.forEach((p,i)=>i?g.lineTo(...S(p)):g.moveTo(...S(p)));g.stroke()}
 const dot=(p,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(...S(p),r,0,7);g.fill()};dot(hole.cup,6,"#e8312f");dot(ball,5,"#fff")}
function padDraw(){const c=$("pad"),g=c.getContext("2d");g.clearRect(0,0,c.width,c.height);if(!drag||drag.mode!="stroke")return;const x=drag.x,y=drag.y,d=dist(ball,hole.cup),max=maxFlat();
 g.strokeStyle="#fff8";g.lineWidth=2;g.setLineDash([6,6]);g.beginPath();g.moveTo(x,y-90);g.lineTo(x,y+PULL);g.stroke();g.setLineDash([]);
 g.beginPath();g.arc(x,y,11,0,7);g.stroke();g.fillStyle="#ffe04a";g.fillRect(x-22,y+drag.pull-3,44,6);
 const mark=d/max*PULL;g.fillStyle="#fff";g.fillRect(x-14,y+mark-1,28,2);g.font="bold 13px system-ui";g.fillText("cup "+d.toFixed(1)+" m",x+28,y+mark+4);g.fillStyle="#ffe04a";g.fillText((drag.pull/PULL*max).toFixed(1)+" m flat",x-100,y+drag.pull+4)}
// ---------- input ----------
const PULL=220,cv=$("c");
// full pull = enough for the longest uphill read
const maxFlat=()=>{const d=dist(ball,hole.cup);return d*1.8+1+Math.max(0,hole.z(...hole.cup)-hole.z(...ball))*16};
cv.onpointerdown=e=>{if(busy||vel)return;const r=cv.getBoundingClientRect();drag={x:e.clientX-r.left,y:e.clientY-r.top,r,aim,mode:null,pull:0,bx:0,now:0};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!drag)return;const x=e.clientX-drag.r.left,y=e.clientY-drag.r.top,dx=x-drag.x,dy=y-drag.y;
 if(!drag.mode){if(Math.hypot(dx,dy)<14)return;drag.mode=dy>Math.abs(dx)?"stroke":"aim"}
 if(drag.mode=="aim"){aim=drag.aim-dx*.0011;hud();return}
 drag.now=Math.max(-1,Math.min(1,dy/PULL));$("coach").classList.add("dim");
 if(dy>=drag.pull){drag.pull=Math.min(PULL,dy);drag.bx=x;drag.by=y}
 else if(dy<=0&&drag.pull>6){const deg=Math.atan2(x-drag.bx,drag.by-y)*180/Math.PI,mm=Math.max(-20,Math.min(20,dx*.3)),flat=drag.pull/PULL*maxFlat();drag=null;$("coach").classList.remove("dim");hit(flat,deg,mm)}};
cv.onpointerup=cv.onpointercancel=()=>{$("coach").classList.remove("dim");if(drag&&drag.mode=="stroke")say("Swipe back up through the ball to strike");drag=null};
const nudge=s=>{if(busy||vel)return;aim+=s*Math.atan(.03/dist(ball,hole.cup));hud()};$("l").onclick=()=>nudge(1);$("r").onclick=()=>nudge(-1);
$("card_b").onclick=()=>{if(!busy&&!vel){stopClock();modal("<h2>Scorecard</h2>"+table()+"<button class='pt' id='replay'><b>🎓 Replay tutorial</b><small>Your round is kept</small></button>","Resume",startClock);
 $("replay").onclick=()=>{$("modal").style.display="none";startTutorial({h,putts,ball:[...ball],aim})}}};
function resize(){const r=$("wrap").getBoundingClientRect();R.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();$("pad").width=r.width;$("pad").height=r.height}
addEventListener("resize",resize);
function startScreen(){let nm=me.name=="Player"?"":me.name,seen=false;try{seen=!!localStorage.getItem("longputttut")}catch(e){}const save=()=>{me.name=nm.trim()||"Player";try{localStorage.setItem("longputtme",JSON.stringify(me))}catch(e){}};
 modal("<h2>The Long Putt</h2><p>18 greens. One long birdie chance on each.</p><input id='name' maxlength='14' placeholder='Your name'><div class='row'>"+AV.map((a,i)=>"<button class='av' aria-label='Avatar "+(i+1)+"' data-a='"+i+"'></button>").join("")+"</div><div class='row'>"+COLORS.map(c=>"<button class='sw' aria-label='Shirt colour' data-c='"+c+"' style='background:"+c+"'></button>").join("")+"</div>"+Object.entries(PUTTERS).map(([k,v])=>"<button class='pt' data-p='"+k+"'><b>"+v.n+"</b><small>"+v.d+"</small></button>").join("")+
 "<p><small><b>Aim:</b> swipe sideways or ◀ ▶.<br><b>Stroke:</b> pull down, then swipe straight up through the ball.<br>Holed = birdie. Inside the yellow 0.5 m circle = gimme par.<br>Slope is drawn 4× taller so you can see it.</small></p>",seen?"▶ Start round":"🎓 Start tutorial",()=>{save();if(seen){h=0;load();startClock()}else startTutorial()});
 const other=document.createElement("button");other.className="pt";other.innerHTML=seen?"<b>🎓 Tutorial</b><small>One practice green</small>":"<b>Skip tutorial ▶</b><small>Go straight to the round</small>";$("card").appendChild(other);
 other.onclick=()=>{save();$("modal").style.display="none";busy=false;if(seen)startTutorial();else{h=0;load();startClock()}};
 const inp=$("name");inp.value=nm;inp.oninput=()=>nm=inp.value;
 const mark=()=>$("card").querySelectorAll("[data-a],[data-c],[data-p]").forEach(b=>{const d=b.dataset;if(d.a!=null)b.innerHTML=face(+d.a,me.color,52);b.classList.toggle("on",d.a!=null?+d.a==me.av:d.c!=null?d.c==me.color:d.p==me.putter)});
 $("card").querySelectorAll("[data-a],[data-c],[data-p]").forEach(b=>b.onclick=()=>{const d=b.dataset;if(d.a!=null)me.av=+d.a;else if(d.c!=null)me.color=d.c;else me.putter=d.p;mark()});mark()}
resize();hole=makeHole(0);ball=[...hole.start];faceHole();build();hud();say("");startScreen();
window.claude?.hot?.snapshot(()=>tut?(tut.back?{...tut.back,scores,used:elapsed(),me}:null):{h,putts,scores,ball,aim,used:elapsed(),me});
const resume=d=>{if(!d||!d.ball)return;Object.assign(me,d.me);scores=d.scores;used=d.used||0;h=d.h;$("modal").style.display="none";if(scores[h]){if(h<17)h++;else{results();return}load()}else{load();putts=d.putts;ball=d.ball;aim=d.aim;hud()}startClock()};
window.claude?.hot?.ready?window.claude.hot.ready(resume):resume(window.claude?.hot?.data);
requestAnimationFrame(frame);
/* ---------- sound (synthesised, no files) ---------- */
(()=>{let ac,muted=false,beat=0,beatAt=0;try{muted=localStorage.getItem("golfmute")=="1"}catch(e){}
const audio=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!="running")ac.resume();return ac};
/* iPhone silences web audio in silent mode unless the page says it is playing media */
try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(e){}
for(const ev of["pointerdown","touchend","click","keydown"])document.addEventListener(ev,()=>{try{audio()}catch(e){}},true);
function blip(f0,f1,dur,vol,type,delay,at){if(muted||!ac)return;const t=at||ac.currentTime+(delay||0),o=ac.createOscillator(),g=ac.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+dur+.02)}
function noise(dur,f0,f1,vol,q,delay,swell){if(muted||!ac)return;const t=ac.currentTime+(delay||0),n=Math.ceil(ac.sampleRate*dur),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type="bandpass";f.Q.value=q||1;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+dur*(swell||.1));g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f).connect(g).connect(ac.destination);s.start(t)}
window.SFX={drive(){noise(.35,300,3200,.5,1.2,0,.7);blip(1700,900,.05,.35,"square",.24);blip(240,80,.12,.5,"sine",.24)},
 putt(){blip(1500,900,.05,.3,"square");blip(260,90,.1,.45)},
 cup(){[0,.07,.13].forEach((t,i)=>blip(520-i*90,260-i*40,.07,.35,"sine",t))},
 cheer(){noise(1.9,700,1500,.32,.7,0,.3);noise(1.6,1900,2600,.14,1.5,.1,.35);[523,659,784,1047].forEach((f,i)=>blip(f,f,.25,.18,"triangle",i*.11))},
 clap(){for(let i=0;i<14;i++)noise(.06,1500,1200,.25+Math.random()*.15,1,i*.07+Math.random()*.03)},
 ooh(){noise(1,620,330,.3,3,0,.35);blip(420,250,.8,.1,"sawtooth")},
 aww(){[392,370,330].forEach((f,i)=>blip(f,i==2?f*.8:f,i==2?.55:.2,.14,"sawtooth",i*.22))},
 splash(){noise(.7,1800,250,.45,.8);blip(300,90,.25,.25,"sine",.05)},
 sand(){noise(.3,2600,900,.4,.6)},grass(){noise(.18,900,400,.3,.8)},thud(){blip(140,60,.2,.5)},
 warp(){blip(200,1600,.6,.2,"sawtooth");blip(400,2400,.6,.12,"sine",.08)}};
/* light background tune */
const TUNE=[67,0,71,74,0,71,76,74, 72,0,69,72,0,74,71,0, 67,0,71,74,0,79,78,74, 76,72,69,66,67,0,0,62],BASS=[43,48,43,50],midi=m=>440*Math.pow(2,(m-69)/12);
setInterval(()=>{if(!ac||muted||document.hidden||ac.state!="running"){beatAt=0;return}const E=.22;if(beatAt<ac.currentTime)beatAt=ac.currentTime+.05;
 while(beatAt<ac.currentTime+.35){const i=beat%32,n=TUNE[i],b=BASS[i>>3];if(n)blip(midi(n),midi(n),.18,.04,"triangle",0,beatAt);if(i%2==0)blip(midi(b+(i%4?7:0))*1.1,midi(b+(i%4?7:0)),.15,.07,"sine",0,beatAt);beat++;beatAt+=E}},90);
const btn=document.createElement("button");btn.id="snd";btn.setAttribute("aria-label","Sound");btn.textContent=muted?"🔇":"🔊";btn.style.cssText="position:fixed;right:max(8px,calc(50% - 272px));top:44%;z-index:1;width:40px;height:40px;border-radius:50%;border:0;background:#0009;font-size:19px;padding:0";
btn.onclick=()=>{muted=!muted;btn.textContent=muted?"🔇":"🔊";try{localStorage.setItem("golfmute",muted?"1":"0")}catch(e){}if(!muted){audio();SFX.putt()}};document.body.appendChild(btn)})();

/* hook the sounds onto the game's own events */
const hook=(name,f)=>{const o=window[name];window[name]=function(...a){return f(o,a)}};
hook("hit",(o,a)=>{SFX.putt();return o(...a)});
hook("stopped",(o,a)=>{if(a[0])SFX.cup();else if(lipped.lip)SFX.ooh();return o(...a)});
hook("finishHole",(o,a)=>{const n=a[2]?4:a[0];setTimeout(()=>n==1?SFX.cheer():n==2?SFX.clap():SFX.aww(),a[2]||a[1]?0:280);return o(...a)});
hook("results",(o,a)=>{SFX.cheer();return o(...a)});
