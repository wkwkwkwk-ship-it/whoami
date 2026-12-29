
const DEF=[
[4,[[0,225],[50,165]],46,[[215,-30,13],[250,26,11],[372,-20,9],[390,21,10]],[[215,45,30],[320,-42,28]]],
[5,[[0,210],[-55,190],[15,150]],44,[[205,30,13],[260,-24,11],[395,26,13],[540,20,10],[548,-21,10],[520,0,7]],[[150,-48,30],[330,0,30],[470,45,28]]],
[3,[[0,170]],34,[[168,-22,11],[180,20,10],[194,0,8]],[[95,0,38],[120,-30,28],[125,34,26]]],
[4,[[-10,230],[-85,170]],44,[[225,30,15],[245,8,9],[385,-20,10],[402,18,9]],[[150,-52,32],[265,-38,30],[318,42,22]]],
[4,[[20,200],[-45,210]],40,[[195,22,12],[230,-20,11],[300,18,10],[392,-20,10],[414,20,10]],[[120,-42,28],[300,-30,24],[352,0,20]]],
[3,[[0,195]],32,[[190,-22,11],[196,21,11],[214,-4,9],[150,14,10]],[[100,-24,34],[110,30,30]]],
[5,[[25,230],[-50,180],[40,160]],44,[[220,-28,14],[255,22,11],[400,-26,13],[560,21,10],[574,-20,10]],[[130,46,32],[320,-6,30],[430,40,30],[505,-30,28]]],
[4,[[0,215],[90,160]],42,[[215,-26,14],[190,22,10],[365,20,10],[385,-18,9]],[[235,-46,22],[160,48,30],[288,0,30]]],
[4,[[-15,150],[20,130],[-20,160]],40,[[245,-18,12],[280,18,12],[425,-22,10],[452,14,9]],[[100,40,30],[190,-44,30],[365,8,30]]],
[4,[[35,235],[-30,160]],44,[[225,-24,12],[248,26,12],[383,22,10],[400,-20,10]],[[190,46,28],[300,-40,30],[340,34,24]]],
[3,[[0,155]],30,[[150,-21,10],[157,21,10],[173,0,9]],[[85,0,44],[150,-52,24],[155,52,24]]],
[5,[[0,240],[75,150],[0,160]],44,[[230,-26,14],[262,18,10],[385,22,12],[535,-20,10],[555,20,10]],[[245,48,20],[320,-40,30],[460,6,32]]],
[4,[[-30,220],[55,180]],40,[[215,-25,14],[235,18,9],[330,-20,10],[405,18,10]],[[150,44,30],[285,30,30],[365,-26,20]]],
[4,[[0,205],[-90,155]],40,[[205,28,15],[182,-24,9],[345,18,9],[364,-18,9]],[[222,-42,20],[282,6,26],[130,38,26]]],
[4,[[10,180],[-25,130],[30,140]],42,[[200,-24,12],[265,22,12],[436,-21,10],[460,12,9]],[[110,-40,30],[230,46,30],[375,-6,30]]],
[3,[[0,150]],36,[],[[70,0,30]]],
[5,[[-35,220],[45,200],[-30,160]],40,[[215,26,13],[240,-22,10],[405,-24,13],[566,-21,10],[576,20,10]],[[140,-46,32],[290,8,30],[380,42,28],[500,-4,34]]],
[4,[[20,185],[-35,180]],40,[],[]]];
function at(P,s){let i=1,L;for(;;i++){L=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(s<=L||i==P.length-1)break;s-=L}
 const u=[(P[i][0]-P[i-1][0])/L,(P[i][1]-P[i-1][1])/L];return[P[i-1][0]+u[0]*s,P[i-1][1]+u[1]*s,u]}
const H=DEF.map(([par,seg,w,b,a])=>{const P=[[0,0]];for(const[d,l]of seg){const q=P.at(-1),r=d*Math.PI/180;P.push([q[0]+Math.sin(r)*l,q[1]+Math.cos(r)*l])}
 const put=([s,o,r])=>{const[x,y,u]=at(P,s);return[x+u[1]*o,y-u[0]*o,r]};return[par,P,w,b.map(put),a.map(put)]});
const CLUBS=[["Driver",250],["Wood 3",220],["Hybrid",195],["Iron 5",175],["Iron 7",150],["Iron 9",125],["PW",105],["SW",75],["Lob",40],["Putter",35]];
const PUT=9,CUP=.55,GREEN=18,PULL=160;
const $=id=>document.getElementById(id),cv=$("c"),mm=$("mm"),g=mm.getContext("2d");
let head=0,cam=null,course=null;
let h=0,strokes=0,scores=[],ball,club,wind,anim=null,drag=null,W,Hh,trees,busy=false;
const hole=()=>H[h],pin=()=>hole()[1].at(-1),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function segD(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1];const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
const lineD=p=>{const P=hole()[1];let m=1e9;for(let i=1;i<P.length;i++)m=Math.min(m,segD(p,P[i-1],P[i]));return m};
const inC=(p,L)=>L.some(c=>Math.hypot(p[0]-c[0],p[1]-c[1])<c[2]);
const world=()=>h<6?0:h<12?1:2;
const WN=["Mountains","Lava Canyon","Sky Islands","The Heavens"];
const GAPS={3:[[135,30]],6:[[130,40],[455,34]],7:[[125,45]],8:[[92,40]],9:[[300,36]],10:[[75,40]],11:[[130,40],[455,36]],12:[[120,45]],13:[[135,50]],14:[[130,40],[350,30]],16:[[120,45],[460,40]]};
function along(p){const P=hole()[1];let best=1e9,sb=0,acc=0;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(L*L))),d=Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy);if(d<best){best=d;sb=acc+t*L}acc+=L}return[sb,best]}
const BOWL=15,FUN=22,isle=()=>{const P=hole()[1];return[{c:P[0],r:22,z:0},{c:P[1],r:34,z:7},{c:P[2],r:GREEN+9,z:-6}]};
function solid(p){if(h==17)return isle().some(i=>dist(p,i.c)<i.r);
 if(dist(p,pin())<GREEN+5||dist(p,[0,0])<14)return true;const[q,d]=along(p);
 if((GAPS[h]||[]).some(([c,w])=>Math.abs(q-c)<w/2+4*Math.sin(d*.11)))return false;
 return world()!=2||d<hole()[2]/2+16}
function lie(p){const[,,w,b,a]=hole();
 if(!solid(p))return"jurang";
 if(dist(p,[0,0])<8)return"tee";
 if(h==17)return dist(p,pin())<GREEN?"green":dist(p,w&&hole()[1][1])<26?"fairway":"rough";
 if(inC(p,b))return"bunker";
 if(inC(p,a))return"air";
 if(dist(p,pin())<GREEN)return"green";
 const d=lineD(p);return d<w/2?"fairway":d>w/2+45?"ob":"rough"}
const VE=1.5;
const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
const hill=p=>{const A=[6,7,5][world()];return A*(Math.sin(p[0]*.035+h)*Math.cos(p[1]*.027+h*2)+.45*Math.sin((p[0]+p[1])*.055+h*3))};
function green(p){const q=pin(),x=p[0]-q[0],y=p[1]-q[1],r=Math.hypot(x,y)/GREEN;if(r>=1.25)return 0;const u=x*Math.cos(gs.a)+y*Math.sin(gs.a);
 return(1-sm((r-.85)/.4))*(.065*u+.3*Math.sin(x*.3+gs.p)*Math.cos(y*.28+gs.q))}
function hz(p){if(h==17){let best=1e9,z=0;for(const i of isle()){const d=dist(p,i.c)-i.r;if(d<best){best=d;z=i.z}}return z+(dist(p,pin())<GREEN*1.25?green(p)*.7:0)}
 if(h==BOWL){const r=Math.min(1,dist(p,pin())/FUN);return 3.5*(r*r-1)}
 let z=hill(p);
 for(const c of hole()[4]){const d=dist(p,c);if(d<c[2]+14)z+=(hill(c)-z)*(1-sm((d-c[2])/14))}
 const d=dist(p,pin());if(d<GREEN+30)z+=(hill(pin())-z)*(1-sm((d-GREEN)/30));
 return z+green(p)}
const grad=p=>[(hz([p[0]+.3,p[1]])-hz([p[0]-.3,p[1]]))/.6,(hz([p[0],p[1]+.3])-hz([p[0],p[1]-.3]))/.6];
let pads=[];
function setPads(){const P=hole()[1],len=P.slice(1).reduce((t,p,i)=>t+dist(P[i],p),0),par=hole()[0];pads=[];
 if(par==3||h==17)return;
 const bad=[...hole()[3],...hole()[4]];let from=null;
 for(const s0 of[par==5?215:160,185,110,240])for(const off of[.3,-.3,.15,-.15,0]){if(from)break;const[x,y,u]=at(P,s0),q=[x+u[1]*off*hole()[2],y-u[0]*off*hole()[2]];
  if(off&&solid(q)&&!inC(q,bad))from={q,s0}}
 if(!from)return;let e=Math.min(len-45,from.s0+200),to=at(P,e);while(e>from.s0&&!["fairway","rough"].includes(lie(to)))to=at(P,e-=10);
 if(e>from.s0+60)pads=[{p:from.q,to:[to[0],to[1]],r:6,warp:h%2==0}]}
function launch(){const c=pads.find(c=>dist(ball,c.p)<c.r);if(!c)return false;const from=[...ball],d=dist(from,c.to);
 if(c.warp){anim={type:"warp",from,to:c.to,t:0};busy=true;flash("🌀 Warp hole!");return true}
 anim={type:"fly",from,land:c.to,u:[(c.to[0]-from[0])/d,(c.to[1]-from[1])/d],roll:0,t:0,T:2.4,d,arc:.4,safe:true};busy=true;say("🌈 Sky trampoline!");return true}
const arcY=(A,k)=>Math.sin(Math.PI*k)*A.d*(A.arc||.16);
const baseY=(A,k)=>hz(A.from)+(hz(A.land)-hz(A.from))*k;
const SETS={power:{n:"⚡ Thunder",d:"+8% distance, wilder accuracy",dist:1.08,acc:1.35,lie:1,read:.3,cup:1},
 precise:{n:"🎯 Laser",d:"Very accurate, −4% distance",dist:.96,acc:.55,lie:1,read:.3,cup:1},
 touch:{n:"🪄 Wizard",d:"Better from rough and sand, longer putt read",dist:1,acc:1,lie:.5,read:.55,cup:1.15}};
const AV=[{n:"Raka",skin:"#d99a6c",hair:"#1c1512",hat:"cap"},{n:"Sari",skin:"#f0bd93",hair:"#4a2416",hat:"visor",tail:1},{n:"Bimo",skin:"#b97a4e",hair:"#141010",hat:"bucket",beard:1},{n:"Nia",skin:"#e6ac7e",hair:"#2a1a3a",hat:"band",bob:1}];
const COLORS=["#e23b3b","#ff8a1f","#f2c230","#2fa85a","#1fb7c9","#2468c8","#8a4bd0","#ff5aa5"];
function face(i,col,sz){const a=AV[i],hat={cap:`<path d="M17 25q15-19 30 0z" fill="${col}"/><rect x="34" y="22" width="22" height="5" rx="2.5" fill="${col}"/>`,visor:`<rect x="17" y="20" width="30" height="6" rx="3" fill="#fff"/><rect x="34" y="23" width="19" height="4" rx="2" fill="${col}"/>`,bucket:`<path d="M20 24q0-16 12-16t12 16z" fill="${col}"/><rect x="13" y="22" width="38" height="5" rx="2.5" fill="${col}"/>`,band:`<rect x="17" y="20" width="30" height="5" rx="2.5" fill="${col}"/>`}[a.hat];
 return`<svg viewBox="0 0 64 64" width="${sz}" height="${sz}"><circle cx="32" cy="32" r="31" fill="#bfe6ff"/>${a.tail?`<ellipse cx="13" cy="36" rx="7" ry="13" fill="${a.hair}"/>`:""}${a.bob?`<rect x="14" y="18" width="36" height="30" rx="16" fill="${a.hair}"/>`:""}<path d="M10 62q4-18 22-18t22 18q-22 6-44 0z" fill="${col}"/><circle cx="32" cy="30" r="15" fill="${a.skin}"/><path d="M17 28q0-17 15-17t15 17q-8-10-15-8t-15 8z" fill="${a.hair}"/>${a.beard?`<path d="M19 33q2 16 13 16t13-16q-13 9-26 0z" fill="${a.hair}"/>`:""}<circle cx="26" cy="31" r="2.3" fill="#111"/><circle cx="38" cy="31" r="2.3" fill="#111"/><circle cx="23" cy="36" r="2.6" fill="#ff7a7a" opacity=".45"/><circle cx="41" cy="36" r="2.6" fill="#ff7a7a" opacity=".45"/><path d="M27 38q5 4 10 0" stroke="${a.beard?"#fff":"#7a2e1c"}" stroke-width="2" fill="none" stroke-linecap="round"/>${hat}</svg>`}
let me={name:"Player",av:0,set:"precise",color:"#e23b3b"};
try{Object.assign(me,JSON.parse(localStorage.getItem("golfme")||"{}"))}catch(e){}
const esc=t=>String(t).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";"),set=()=>SETS[me.set]||SETS.precise;
function lieInfo(c){const l=lie(ball),w=set().lie,wedge=c>=7;
 if(l=="rough")return{lo:1-.28*w,hi:1-.08*w,acc:1+1.1*w,roll:.3,txt:"🌿 ROUGH: thick grass grabs the club"};
 if(l=="bunker"){const b=wedge?.9:c<=1?.42:.62;return{lo:1-(1-b+.07)*(wedge?w:1),hi:1-(1-b-.05)*(wedge?w:1),acc:1+.9*w,roll:0,txt:wedge?"⛱ SAND: wedge is the right club":"⛱ SAND: use SW or Lob to escape"}}
 return{lo:1,hi:1,acc:1,roll:1,txt:""}}
const NAMA={tee:"Tee",bunker:"Bunker",green:"Green",fairway:"Fairway",rough:"Rough"};
const factor=()=>{const l=lie(ball);if(club==PUT)return l=="green"?1:l=="bunker"?.2:.6;const i=lieInfo(club);return(i.lo+i.hi)/2*set().dist};
function aimPoint(){const P=hole()[1];if(dist(ball,pin())<=235)return pin();
 let k=1,m=1e9;for(let i=1;i<P.length;i++){const d=segD(ball,P[i-1],P[i]);if(d<m){m=d;k=i}}
 while(k<P.length-1&&dist(ball,P[k])<80)k++;return P[k]}
const aimNow=()=>{const t=aimPoint();head=Math.atan2(t[0]-ball[0],t[1]-ball[1])};
function autoClub(){const t=aimPoint(),d=dist(ball,t),l=lie(ball);
 if(l=="green")return PUT;
 if(l=="bunker")return d<90?7:4;
 for(let i=PUT-1;i>=0;i--){const f=(lieInfo(i).lo+lieInfo(i).hi)/2*set().dist;if(CLUBS[i][1]*f>=d)return i}
 return 0}
let gs,clock=0,obs=[];
const KIND={robot:{r:6,y:8,hr:9,say:"Swatted by the giant robot!"},ufo:{r:9,y:28,hr:8,say:"Zapped by the UFO!"},meteor:{r:5,y:4,hr:5,say:"Hit by a meteor!"}};
function setObs(){const P=hole()[1],len=P.slice(1).reduce((t,p,i)=>t+dist(P[i],p),0),par=hole()[0];
 const L=h==17||h==BOWL?[]:par==3?[[["ufo",70]],[["robot",len-55]],[["meteor",len-45]]][h%3]:[[h%2?"ufo":"robot",h%2?75:len-70],["meteor",par==5?410:215]];
 obs=L.map(([k,d],i)=>{const[x,y,u]=at(P,d);return{k,...KIND[k],c:[x,y],n:[u[1],-u[0]],amp:hole()[2]*.6,w:.7+((h*7+i*3)%5)*.12,ph:h+i*2,p:[x,y]}});moveObs(0)}
function moveObs(dt){clock+=dt;obs.forEach(o=>{const o2=Math.sin(clock*o.w+o.ph)*o.amp;o.p=[o.c[0]+o.n[0]*o2,o.c[1]+o.n[1]*o2]})}
const hitObs=(y,from)=>obs.find(o=>dist(ball,o.p)<o.r&&Math.abs(y-o.y)<o.hr&&dist(from,o.p)>o.r+2);
const NM=[["The Hero's Morning","Action"],["Last Cowboy Trail","Western"],["Monster Lake","Horror"],["The Detective's Bend","Mystery"],["Treasure Expedition","Adventure"],["Hungry Shark Bay","Thriller"],["Dragon Fire Valley","Fantasy"],["No Brakes","Racing"],["Midnight Operation","Spy"],["Samurai Ravine","Samurai epic"],["The Stuntman's Leap","Stunt action"],["The Last Fortress","Medieval war"],["Across the Galaxy","Space"],["Saucer Invasion","Sci-fi"],["City Above the Clouds","Animation"],["The Time Machine","Time travel"],["Dimension Gate","Fantasy"],["The Heavens","Myth"]];
let t0=0,used=0,running=false,windBase=[0,0],bannerT;
const elapsed=()=>used+(running?Date.now()-t0:0),clockText=ms=>{const t=Math.floor(ms/1000);return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")};
const startClock=()=>{if(!running){t0=Date.now();running=true}},stopClock=()=>{used=elapsed();running=false};
function banner(){const b=$("banner");b.innerHTML="<small>HOLE "+(h+1)+" · "+NM[h][1]+"</small><b>"+NM[h][0]+"</b>";b.style.opacity=1;clearTimeout(bannerT);bannerT=setTimeout(()=>b.style.opacity=0,2600)}
function gust(){const g=1+.22*Math.sin(clock*.9+h)+.1*Math.sin(clock*2.3),a=.14*Math.sin(clock*.55+h*2),c=Math.cos(a),n=Math.sin(a);wind=[(windBase[0]*c-windBase[1]*n)*g,(windBase[0]*n+windBase[1]*c)*g]}
function load(){const g0=h*2.4+1;gs={a:g0,p:g0*1.7,q:g0*.6};strokes=0;ball=[0,0];anim=null;cam=null;
 let s=h*97+13;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 const a=rnd()*6.28,v=7+Math.round(rnd()*(9+h*.5));windBase=h==BOWL?[0,0]:[Math.cos(a)*v*(h==17?.6:1),Math.sin(a)*v*(h==17?.6:1)];wind=[...windBase];
 trees=[];const P=hole()[1],ys=P.map(p=>p[1]),xs=P.map(p=>p[0]);
 for(let i=0;i<2500&&trees.length<260;i++){const p=[Math.min(...xs)-170+rnd()*(Math.max(...xs)-Math.min(...xs)+340),-90+rnd()*(Math.max(...ys)+180)];
  if(world()!=2&&lineD(p)>hole()[2]/2+32&&solid(p)&&!inC(p,hole()[4].map(c=>[c[0],c[1],c[2]+8])))trees.push([p[0],p[1],5+rnd()*5])}
 setObs();setPads();build3D();aimNow();club=autoClub();say("Swipe ↔ aim · pull ↓ hit");hud();banner()}
const rel=n=>n>0?"+"+n:n<0?""+n:"E";
const total=()=>scores.reduce((t,s,i)=>t+s-H[i][0],0);
function hud(){$("hH").textContent=h+1+"/18";$("hP").textContent=hole()[0];
 const d=dist(ball,pin());$("hD").textContent=Math.round(d)+" yd";
 const v=Math.round(Math.hypot(...wind));$("hW").textContent=v?["→","↗","↑","↖","←","↙","↓","↘"][(Math.round((Math.atan2(wind[1],wind[0])+head)/(Math.PI/4))+8)%8]+" "+v:"0";
 $("hS").textContent=strokes;lieUI();$("hT").textContent=rel(total());
 $("club").innerHTML="<b>"+CLUBS[club][0]+"</b>"+(putting()?"":" · "+Math.round(CLUBS[club][1]*factor())+" yd")+"<br><small>"+(NAMA[lie(ball)]||"")+" · "+WN[h==17?3:world()]+(Math.round(hz(pin())-hz(ball))?" · pin "+(hz(pin())>hz(ball)?"▲":"▼")+Math.abs(Math.round(hz(pin())-hz(ball))):"")+"</small>"}
function lieUI(){const l=lie(ball),show=!anim&&!busy&&(l=="rough"||l=="bunker"),e=$("lie");e.style.display=show?"block":"none";
 if(show&&club!=PUT){const i=lieInfo(club);e.innerHTML="<b>"+i.txt+"</b><br>Distance "+Math.round(i.lo*100)+"–"+Math.round(i.hi*100)+"% · shot spread ×"+i.acc.toFixed(1)+" · "+(i.roll?"little roll":"no roll")}else if(show)e.innerHTML="<b>Putter from here barely moves. Switch clubs.</b>"}
function say(t){$("msg").textContent=t}
function shoot(dx,dy,pow){const L=Math.hypot(dx,dy),u=[dx/L,dy/L],from=[...ball],li=lieInfo(club),max=club==PUT?reach():CLUBS[club][1]*set().dist*(li.lo+Math.random()*(li.hi-li.lo));strokes++;busy=true;lastDry=[...ball];swing=1;splash(lie(ball));
 if(club==PUT){const a=13,v=Math.sqrt(2*a*max*pow);anim={type:"putt",v:[u[0]*v,u[1]*v],a,from}}
 else{const off=(Math.random()+Math.random()-1)*.045*li.acc*set().acc,co=Math.cos(off),si=Math.sin(off);u.splice(0,2,u[0]*co-u[1]*si,u[0]*si+u[1]*co);
  const d=max*pow*(1+(Math.random()-.5)*.07),frac=(d<60?.3:club<3?.09:club<6?.08:club==6?.11:club==7?.09:.06)*li.roll,carry=d*(1-frac),drift=d/250*.95,land=[from[0]+u[0]*carry+wind[0]*drift,from[1]+u[1]*carry+wind[1]*drift];
  const up=hz(land)-hz(from),k=Math.max(.6,1-up*1.3/Math.max(d,40));land[0]=from[0]+(land[0]-from[0])*k;land[1]=from[1]+(land[1]-from[1])*k;
  anim={type:"fly",from,land,u,roll:d*frac,t:0,T:.6+d/250,d:carry,arc:d<60?.09:.16}}
 say("");hud()}
function scoreName(n,p){return n==1?"HOLE IN ONE!":({"-3":"ALBATROSS!","-2":"EAGLE!","-1":"BIRDIE!",0:"PAR",1:"BOGEY",2:"DOUBLE BOGEY"})[n-p]||"+"+(n-p)}
function celebrate(n,p){const d=n==1?-4:n-p;const[icons,cls,count]=d<=-4?[["⭐","🎆","🏆","🎉"],"ace",60]:d==-3?[["🕊","✨","💎"],"eagle",45]:d==-2?[["🦅","✨","🎉"],"eagle",36]:d==-1?[["🐦","🎊","🎈"],"birdie",26]:d==0?[["👏","⛳"],"par",12]:d==1?[["😅","💨"],"bogey",9]:[["🌧","💧","😵"],"worse",22];
 let h2="";for(let i=0;i<count;i++)h2+="<i style='left:"+(i*137%100)+"%;animation-delay:"+(i%12)*.13+"s;animation-duration:"+(1.6+(i%5)*.35)+"s'>"+icons[i%icons.length]+"</i>";
 return"<div class='fx "+(d>0?"down":"")+"'>"+h2+"</div><div class='hero'>"+face(me.av,me.color,72)+"</div><div class='sc "+cls+"'>"+scoreName(n,p)+"</div>"}
function holed(){ball=[...pin()];anim=null;busy=true;stopClock();const n=strokes,p=hole()[0];scores[h]=n;hud();say("");
 setTimeout(()=>{modal(celebrate(n,p)+"<p><b>"+esc(me.name)+"</b> · Hole "+(h+1)+": "+n+(n==1?" stroke":" strokes")+" (par "+p+")<br><i>"+NM[h][0]+"</i> · ⏸ "+clockText(elapsed())+"</p>"+table(),h<17?"Continue ▶":"See results ▶",()=>{if(h<17){h++;load();startClock()}else finish()})},450)}
function finish(){stopClock();let bt=null;const tm=elapsed();try{bt=+localStorage.getItem("golf18time")||null;if(!bt||tm<bt)localStorage.setItem("golf18time",tm)}catch(e){}
 const sum=scores.reduce((a,b)=>a+b,0);let best=null;try{best=+localStorage.getItem("golf18best")||null;if(!best||sum<best)localStorage.setItem("golf18best",sum)}catch(e){}
 modal("<div class='hero'>"+face(me.av,me.color,72)+"</div><h2>Round complete, "+esc(me.name)+"!</h2><p><b>"+sum+" strokes ("+rel(total())+")</b></p><p>Time: <b>"+clockText(tm)+"</b>"+(!bt||tm<bt?" (fastest!)":" · fastest "+clockText(bt))+"</p><p>"+(!best||sum<best?"New best score!":"Best score: "+best)+"</p>"+table(),"Play again",()=>{h=0;scores=[];used=0;startScreen()})}
function rest(from){const lip=anim&&anim.lip;anim=null;busy=false;const l=lie(ball);
 if(l=="air"||l=="ob"||l=="jurang"){strokes++;if(strokes>=10){ball=from;return limit()}busy=true;hud();return penalty(l,from,[...lastDry])}
 say(lip&&l=="green"?"Ooh, lipped out!":NAMA[l]);
 if(strokes>=10)return limit();
 aimNow();club=autoClub();hud();if(l=="rough"||l=="bunker")flash(lieInfo(club).txt)}
function limit(){strokes=10;busy=true;say("10-stroke limit");holed()}
let lastDry=[0,0];
const wet=p=>["air","jurang","ob"].includes(lie(p)),track=()=>{if(!wet(ball))lastDry=[...ball]};
function step(dt){moveObs(dt);gust();if(!anim)return;const A=anim;
 if(A.type=="warp"){A.t+=dt;if(A.t>.5&&!A.done){A.done=1;ball=[...A.to];lastDry=[...ball];cam=null}if(A.t>1.1)rest(A.from);return}
 if(A.type=="funnel"){A.t+=dt;const k=Math.min(1,A.t/2),r=A.r*(1-k*k),an=A.a+k*7;ball=[pin()[0]+Math.cos(an)*r,pin()[1]+Math.sin(an)*r];if(k==1){busy=true;holed()}return}
 if(A.type=="fly"){A.t+=dt;const k=Math.min(1,A.t/A.T);ball=[A.from[0]+(A.land[0]-A.from[0])*k,A.from[1]+(A.land[1]-A.from[1])*k];track();
  const o=A.safe?null:hitObs(baseY(A,k)+arcY(A,k)-hz(ball),A.from);if(o){rest(A.from);say(o.say+($("msg").textContent.includes("Penalty")?" Penalty +1":""));return}
  if(k==1){if(!A.safe&&launch())return;const l=lie(ball);
   if(h==BOWL&&!A.safe&&dist(ball,pin())<FUN){const q=pin();anim={type:"funnel",t:0,r:dist(ball,q),a:Math.atan2(ball[1]-q[1],ball[0]-q[0])};return}
   if(!A.safe&&dist(ball,pin())<CUP){busy=true;return holed()}
   if(["air","ob","bunker","jurang"].includes(l)||A.safe)return rest(A.from);
   const r=A.roll*(l=="rough"?.3:1);anim={type:"putt",v:[A.u[0]*Math.sqrt(40*r),A.u[1]*Math.sqrt(40*r)],a:20,from:A.from}}}
 else for(let i=0;i<8;i++){const s=Math.hypot(...A.v),t=dt/8,l=lie(ball),a=A.a*(l=="rough"?2.5:l=="bunker"?6:1);
  A.time=(A.time||0)+t;if(s<=a*t||l=="air"||l=="jurang"||A.time>12)return rest(A.from);
  const n=(s-a*t)/s,q=grad(ball);A.v=[A.v[0]*n-q[0]*25*t,A.v[1]*n-q[1]*25*t];
  const p=ball;ball=[p[0]+A.v[0]*t,p[1]+A.v[1]*t];track();const o=hitObs(.3,A.from);if(o){rest(A.from);say(o.say);return}
  if(launch())return;
  if(segD(pin(),p,ball)<CUP*set().cup){if(s<13){busy=true;return holed()}A.lip=1}else if(A.type=="putt"&&segD(pin(),p,ball)<CUP*2)A.lip=1;}}
function flash(t){const b=$("banner");b.innerHTML="<b style='font-size:17px'>"+t+"</b>";b.style.opacity=1;clearTimeout(bannerT);bannerT=setTimeout(()=>b.style.opacity=0,1800)}
let drop=null;
function place(p,msg){drop=null;$("drop").style.display="none";ball=[...p];busy=false;cam=null;aimNow();club=autoClub();say(msg);hud()}
function penalty(l,from,X){const title={air:"💦 In the water",jurang:"🕳 Into the ravine",ob:"🚫 Out of bounds"}[l];
 let html="<h2>"+title+"</h2><p>One penalty stroke. "+(l=="ob"?"Out of bounds: you must replay from your last spot (Rule 18.2).":"Choose your relief (red penalty area, Rule 17).")+"</p>";
 if(l!="ob")html+="<button data-m='line'>Back-on-the-line</button><button data-m='lat'>Lateral (2 club lengths)</button>";
 modal(html,"Replay from last spot",()=>place(from,"Stroke and distance"));
 $("card").querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{$("modal").style.display="none";openDrop(b.dataset.m,X,from)})}
const CL=1.25;
function openDrop(mode,X,from){const P=pin(),d=dist(X,P)||1,u=[(X[0]-P[0])/d,(X[1]-P[1])/d];
 drop={mode,X,from,u,d,pick:null,c:mode=="lat"?X:[X[0]+u[0]*25,X[1]+u[1]*25],span:mode=="lat"?14:80};
 $("drop").style.display="flex";$("dt").innerHTML=mode=="lat"?"Tap inside the <b>yellow area</b> (2 club lengths, not nearer the hole)":"Tap on the <b>yellow line</b>, behind where the ball crossed";
 $("dok").disabled=true;$("dz").style.display=mode=="lat"?"none":"";drawDrop()}
const legal=p=>{const D=drop;if(wet(p))return false;if(D.mode=="lat")return dist(p,D.X)<=2*CL+.05&&dist(p,pin())>=D.d-.05;return dist(p,pin())>=D.d};
function drawDrop(){const D=drop,c=$("dc"),x=c.getContext("2d"),N=c.width,k=N/D.span,S=p=>[N/2+(p[0]-D.c[0])*k,N/2-(p[1]-D.c[1])*k];
 const col={tee:"#97e071",fairway:"#6cbc50",rough:"#3f8a3c",green:"#97e071",bunker:"#f1dd9f",air:"#2f8fd8",jurang:"#1a1420",ob:"#444"},n=80,q=N/n;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const p=[D.c[0]+((i+.5)*q-N/2)/k,D.c[1]-((j+.5)*q-N/2)/k];x.fillStyle=col[lie(p)];x.fillRect(i*q,j*q,q+1,q+1);
  if(D.mode=="lat"&&legal(p)){x.fillStyle="#ffe04a99";x.fillRect(i*q,j*q,q+1,q+1)}}
 if(D.mode=="line"){x.strokeStyle="#ffe04a";x.lineWidth=5;x.beginPath();x.moveTo(...S(D.X));x.lineTo(...S([D.X[0]+D.u[0]*200,D.X[1]+D.u[1]*200]));x.stroke();x.setLineDash([8,8]);x.lineWidth=2;x.strokeStyle="#fff";x.beginPath();x.moveTo(...S(D.X));x.lineTo(...S(pin()));x.stroke();x.setLineDash([])}
 const dot=(p,r,f)=>{x.fillStyle=f;x.strokeStyle="#000";x.lineWidth=2;x.beginPath();x.arc(...S(p),r,0,7);x.fill();x.stroke()};
 dot(D.X,8,"#ff3b3b");dot(pin(),7,"#fff");if(D.pick)dot(D.pick,10,"#fff")}
function tapDrop(e){if(!drop)return;const D=drop,c=$("dc"),r=c.getBoundingClientRect(),k=c.width/D.span;
 let p=[D.c[0]+((e.clientX-r.left)/r.width*c.width-c.width/2)/k,D.c[1]-((e.clientY-r.top)/r.height*c.height-c.height/2)/k];
 if(D.mode=="line"){const t=Math.max(0,(p[0]-D.X[0])*D.u[0]+(p[1]-D.X[1])*D.u[1]);p=[D.X[0]+D.u[0]*t,D.X[1]+D.u[1]*t]}
 D.pick=legal(p)?p:null;$("dok").disabled=!D.pick;$("dm").textContent=D.pick?Math.round(dist(p,pin()))+" yd to pin · lie: "+NAMA[lie(p)]:"Not a legal drop spot";drawDrop()}
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));
const scene=new THREE.Scene();scene.background=new THREE.Color("#8fc9ee");scene.fog=new THREE.Fog("#8fc9ee",250,900);
const camera=new THREE.PerspectiveCamera(58,1,.5,2000);
scene.add(new THREE.HemisphereLight(0xffffff,0x35602f,.62));const sun=new THREE.DirectionalLight(0xfff2cc,.48);sun.position.set(130,90,40);scene.add(sun);
const flat={},lamb={};
const F=(c,o)=>flat[c+o]||(flat[c+o]=new THREE.MeshBasicMaterial({color:c,depthWrite:false,depthTest:o<4,side:THREE.DoubleSide}));
const L=c=>lamb[c]||(lamb[c]=new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}));
const disc=new THREE.CircleGeometry(1,40),plane=new THREE.PlaneGeometry(1,1),cone=new THREE.ConeGeometry(1,1,8),trunk=new THREE.CylinderGeometry(.18,.25,1,6);
const V=(p,y=0)=>new THREE.Vector3(p[0],y,-p[1]);
function mesh(geo,mat,p,y,sx,sy,sz,order){const m=new THREE.Mesh(geo,mat);m.position.copy(V(p,y));m.scale.set(sx,sy,sz);if(order!=null)m.renderOrder=order;course.add(m);return m}
function circ(p,r,c,o){mesh(disc,F(c,o),p,0,r,r,1,o).rotation.x=-Math.PI/2}
function strip(w,c,o){const P=hole()[1];P.forEach((p,i)=>{circ(p,w/2,c,o);if(!i)return;const a=P[i-1],m=mesh(plane,F(c,o),[(a[0]+p[0])/2,(a[1]+p[1])/2],0,w,dist(a,p),1,o);
 m.rotation.set(-Math.PI/2,0,Math.atan2(-(p[0]-a[0]),p[1]-a[1]))})}
let ballM,shadow,flag;
let beads=[];
const box=new THREE.BoxGeometry(1,1,1),ball1=new THREE.SphereGeometry(1,14,10),rock=new THREE.IcosahedronGeometry(1,0);
function model(o){const G=new THREE.Group(),add=(geo,c,x,y,z,a,b,d)=>{const m=new THREE.Mesh(geo,L(c));m.position.set(x,y,z);m.scale.set(a,b,d);G.add(m)};
 if(o.k=="robot"){[-2,2].forEach(x=>add(box,"#565d6b",x,2.5,0,2,5,2));add(box,"#e8772e",0,8.5,0,7,7,4);add(box,"#8c94a3",0,14,0,4,3.4,3.4);[-1,1].forEach(x=>add(ball1,"#ffe04a",x,14.3,1.8,.5,.5,.5));[-4.8,4.8].forEach(x=>add(box,"#565d6b",x,8,0,1.8,8,1.8))}
 else if(o.k=="ufo"){add(ball1,"#9aa3b5",0,0,0,9,2,9);add(ball1,"#7af0d0",0,1.6,0,4,3,4);for(let i=0;i<8;i++)add(ball1,"#ff5ad1",Math.cos(i*.785)*8,-.3,Math.sin(i*.785)*8,.9,.9,.9)}
 else{add(rock,"#5a3b30",0,0,0,4.5,4.5,4.5);add(rock,"#ff7a1a",0,3,0,2.2,3.5,2.2);add(rock,"#ffd23a",0,5.5,0,1.2,2.5,1.2)}
 course.add(G);o.m=G;const sh=mesh(disc,F("#24451d",2),o.p,0,o.r,o.r,1,2);sh.rotation.x=-Math.PI/2;o.sh=sh}
const Y=(p,o=0)=>hz(p)*VE+o;
const ground=new THREE.Group();
function texture(x0,y0,W0,H0){const c=document.createElement("canvas"),k=Math.min(3,2048/Math.max(W0,H0));c.width=W0*k;c.height=H0*k;const t=c.getContext("2d"),[,P,w,b,a]=hole();
 const S=p=>[(p[0]-x0)*k,(y0+H0-p[1])*k],dot=(p,r,col)=>{t.fillStyle=col;t.beginPath();t.arc(...S(p),r*k,0,7);t.fill()};
 const line=(wd,col,dash)=>{t.strokeStyle=col;t.lineWidth=wd*k;t.lineJoin="round";t.lineCap=dash?"butt":"round";t.setLineDash(dash?[18*k,18*k]:[]);t.beginPath();P.forEach((p,i)=>i?t.lineTo(...S(p)):t.moveTo(...S(p)));t.stroke()};
 const C=[["#2c6330","#3f8a3c","#6cbc50","#7ac95c"],["#4a3428","#7a5a34","#8fae45","#9dbc50"],["#3f9a76","#54b887","#7ddc8c","#8ce89a"]][world()];
 t.fillStyle=C[0];t.fillRect(0,0,c.width,c.height);if(h!=17){line(w+60,C[1]);line(w,C[2]);line(w*.85,C[3],1)}
 for(let i=0;i<9000;i++){t.fillStyle=i%2?"#ffffff14":"#00000018";t.fillRect((i*7919)%c.width,(i*104729)%c.height,3,3)}
 dot(pin(),GREEN+3,"#5aa846");dot(pin(),GREEN,"#97e071");
 a.forEach(q=>dot(q,q[2]+2,"#c9dca8"));a.forEach(q=>dot(q,q[2],"#2f8fd8"));a.forEach(q=>dot([q[0]-q[2]*.2,q[1]+q[2]*.2],q[2]*.45,"#4aa6e6"));
 b.forEach(q=>{dot(q,q[2]+1,"#b8a066");dot(q,q[2],"#f1dd9f")});dot([0,0],7,"#97e071");
 if(h==17){isle().forEach((i,n)=>{dot(i.c,i.r+2,"#f6d36b");dot(i.c,i.r-1,"#74cf8a")});dot(P[1],26,"#98e58c");dot(pin(),GREEN,"#a6ee84");dot([0,0],9,"#b6f296")}
 const tx=new THREE.CanvasTexture(c);tx.anisotropy=8;return tx}
let terrain=[];
function buildGround(){terrain.forEach(m=>{m.geometry.dispose();m.material.map&&m.material.map.dispose()});terrain=[];
 const P=hole()[1],xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs)-190,y0=Math.min(...ys)-100,W0=Math.max(...xs)+190-x0,H0=Math.max(...ys)+190-y0,c=3.5,nx=Math.ceil(W0/c),ny=Math.ceil(H0/c);
 const pos=[],uv=[],nor=[],idx=[],wall=[],wcol=[],ok=[];
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const p=[x0+i*W0/nx,y0+j*H0/ny],d=grad(p),n=new THREE.Vector3(-d[0]*VE,1,d[1]*VE).normalize();pos.push(p[0],Y(p),-p[1]);nor.push(n.x,n.y,n.z);uv.push(i/nx,j/ny)}
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)ok.push(solid([x0+(i+.5)*W0/nx,y0+(j+.5)*H0/ny]));
 const is=(i,j)=>i>=0&&j>=0&&i<nx&&j<ny&&ok[j*nx+i],v=(i,j)=>j*(nx+1)+i;
 const cliff=(a,b)=>{const A=pos.slice(a*3,a*3+3),B=pos.slice(b*3,b*3+3),lo=world()==2?14:36,A2=[A[0],A[1]-lo,A[2]],B2=[B[0],B[1]-lo,B[2]];
  [A,B,A2,B,B2,A2].forEach((q,k)=>{wall.push(...q);const top=k==0||k==1||k==3;wcol.push(...(top?[.52,.34,.2]:[.2,.11,.09]))})};
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if(!is(i,j))continue;idx.push(v(i,j),v(i+1,j),v(i,j+1),v(i+1,j),v(i+1,j+1),v(i,j+1));
  if(!is(i-1,j)&&i)cliff(v(i,j),v(i,j+1));if(!is(i+1,j)&&i<nx-1)cliff(v(i+1,j),v(i+1,j+1));if(!is(i,j-1)&&j)cliff(v(i,j),v(i+1,j));if(!is(i,j+1)&&j<ny-1)cliff(v(i,j+1),v(i+1,j+1))}
 const G=new THREE.BufferGeometry();G.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));G.setAttribute("normal",new THREE.Float32BufferAttribute(nor,3));G.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));G.setIndex(idx);
 const land=new THREE.Mesh(G,new THREE.MeshLambertMaterial({map:texture(x0,y0,W0,H0)}));course.add(land);terrain.push(land);
 if(wall.length){const g2=new THREE.BufferGeometry();g2.setAttribute("position",new THREE.Float32BufferAttribute(wall,3));g2.setAttribute("color",new THREE.Float32BufferAttribute(wcol,3));
  const m=new THREE.Mesh(g2,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}));course.add(m);terrain.push(m)}
 const col=["#2c6330","#ff5a14","#bfe0ff"][world()];mesh(plane,new THREE.MeshBasicMaterial({color:col}),[0,200],world()==2?-90:-42,4000,4000,1).rotation.x=-Math.PI/2;
 for(let i=0;i<90;i++){const q=[x0+(i*89%97)/97*W0,y0+(i*57%101)/101*H0];if(world()==1){const m=mesh(disc,new THREE.MeshBasicMaterial({color:i%2?"#ffd21f":"#c4260c"}),q,-41,5+i%9,5+i%9,1);m.rotation.x=-Math.PI/2}
  if(world()==2&&h!=17)mesh(ball1,L("#ffffff"),q,-55-i%20,16+i%11,6,12+i%7)}}
function greenGrid(){const q=pin(),pos=[],col=[],c=new THREE.Color(),mid=hz(q);
 const put=p=>{pos.push(p[0],Y(p,.18),-p[1]);c.setHSL(.62-Math.max(0,Math.min(1,(hz(p)-mid+.7)/1.4))*.62,1,.34);col.push(c.r,c.g,c.b)};
 for(let a=-GREEN;a<=GREEN;a+=2){const m=Math.sqrt(GREEN*GREEN-a*a);for(let b=-m;b<m-.01;b+=1){const e=Math.min(m,b+1);put([q[0]+a,q[1]+b]);put([q[0]+a,q[1]+e]);put([q[0]+b,q[1]+a]);put([q[0]+e,q[1]+a])}}
 const g2=new THREE.BufferGeometry();g2.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));g2.setAttribute("color",new THREE.Float32BufferAttribute(col,3));
 course.add(new THREE.LineSegments(g2,new THREE.LineBasicMaterial({vertexColors:true})));
 beads=[];for(let i=0;i<60;i++){const b=mesh(disc,F("#ffffff",4),q,0,.14,.14,1,4);b.rotation.x=-Math.PI/2;beads.push({m:b,age:Math.random()*2,p:null})}}
function skyRoad(c){const N=40,d=dist(c.p,c.to),cols=["#ff3b3b","#ffb21f","#fff23a","#3fe06a","#35b8ff","#b45cff"];
 cols.forEach((col,j)=>{const pts=[];for(let i=0;i<=N;i++){const k=i/N,p=[c.p[0]+(c.to[0]-c.p[0])*k+(j-2.5)*1.1,c.p[1]+(c.to[1]-c.p[1])*k];pts.push(new THREE.Vector3(p[0],Y(c.p)+(Y(c.to)-Y(c.p))*k+Math.sin(Math.PI*k)*d*.4-1.5,-p[1]))}
  course.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),N,.45,5),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.6})))});
 [[6,"#ff3fd0",.4],[4,"#ffffff",.6],[2,"#ff3fd0",.8]].forEach(([r,col,o])=>mesh(disc,F(col,3),c.p,Y(c.p,o),r,r,1,3).rotation.x=-Math.PI/2)}
let rings=[];
function warpGate(c){[c.p,c.to].forEach((p,n)=>{[[7,"#8a2be2"],[5,"#35e0ff"],[3,"#ffffff"]].forEach(([r,col],i)=>{const m=mesh(new THREE.TorusGeometry(1,.09,8,30,5.2),new THREE.MeshBasicMaterial({color:n?"#35e0ff":col}),p,Y(p,.6+i*.35),r,r,r);m.rotation.x=-Math.PI/2;rings.push({m,v:(i%2?-1:1)*(2+i)})})})}
let golfer,swing=0,parts=[],tufts;
function makeGolfer(){const G=new THREE.Group(),a=AV[me.av],c=me.color,add=(geo,col,x,y,z,sx,sy,sz,par)=>{const m=new THREE.Mesh(geo,L(col));m.position.set(x,y,z);m.scale.set(sx,sy,sz);(par||G).add(m);return m};
 const tube=new THREE.CylinderGeometry(1,1,1,12),torso=new THREE.CylinderGeometry(.85,.62,1,14),half=new THREE.SphereGeometry(1,18,10,0,6.3,0,1.6);
 [-.4,.4].forEach(x=>{add(tube,a.skin,x,.8,0,.23,1.2,.23);add(tube,"#2e3440",x,1.6,0,.33,.8,.33);add(ball1,"#fff",x,.22,.12,.34,.24,.55)});
 add(torso,c,0,2.75,0,1,1.7,.72);add(ball1,c,0,3.55,0,.86,.38,.62);add(tube,"#222",0,1.95,0,.66,.16,.48);
 add(ball1,a.skin,0,4.55,0,.8,.82,.78);add(half,a.hair,0,4.66,-.05,.86,.84,.86);[-.28,.28].forEach(x=>add(ball1,"#111",x,4.58,.73,.09,.11,.06));
 if(a.tail)add(ball1,a.hair,0,4.1,-.85,.34,.85,.34);if(a.bob)add(ball1,a.hair,0,4.35,-.2,.95,.8,.8);if(a.beard)add(ball1,a.hair,0,4.15,.38,.55,.42,.42);
 if(a.hat=="cap"){add(half,c,0,4.92,0,.9,.66,.9);add(box,c,0,4.98,.95,.8,.1,.8)}else if(a.hat=="visor"){add(tube,"#fff",0,5,0,.86,.22,.86);add(box,c,0,4.95,.95,.9,.1,.7)}else if(a.hat=="bucket"){add(tube,c,0,5.3,0,.72,.6,.72);add(tube,c,0,5,0,1.15,.12,1.15)}else add(tube,c,0,4.98,0,.87,.2,.87);
 const arm=new THREE.Group();arm.position.set(0,3.4,0);G.add(arm);add(box,a.skin,.85,-.7,.1,1.9,.28,.28,arm).rotation.z=-.7;add(ball1,"#fff",1.55,-1.3,.1,.22,.22,.22,arm);add(box,"#cfd5dd",2,-2.3,.1,.11,2.5,.11,arm).rotation.z=.35;add(box,"#444",2.55,-3.45,.1,.62,.25,.38,arm);
 G.userData.arm=arm;G.scale.setScalar(.68);return G}
function splash(l){const col=l=="bunker"?"#f1dd9f":l=="rough"?"#2f7a2a":null;if(!col||!course)return;const n=l=="bunker"?70:40;
 for(let i=0;i<n;i++){const m=mesh(l=="bunker"?ball1:box,L(col),ball,Y(ball,.3),.22,l=="bunker"?.22:.9,.22);parts.push({m,v:[(Math.random()-.5)*12,6+Math.random()*12,(Math.random()-.5)*12],life:1.1})}}
function fx(dt){parts=parts.filter(p=>{p.life-=dt;p.v[1]-=28*dt;p.m.position.x+=p.v[0]*dt;p.m.position.y+=p.v[1]*dt;p.m.position.z+=p.v[2]*dt;p.m.rotation.x+=dt*8;if(p.life<=0)course.remove(p.m);return p.life>0});
 const l=lie(ball),still=!anim;tufts.visible=still&&l=="rough";tufts.position.copy(V(ball,Y(ball)));
 if(swing>0)swing=Math.max(0,swing-dt*1.4);
 if(golfer){if(still){const a=head,gk=putting()?2.4:1.7;golfer.position.copy(V([ball[0]-Math.cos(a)*gk,ball[1]+Math.sin(a)*gk],0));golfer.position.y=Y([ball[0]-Math.cos(a)*gk,ball[1]+Math.sin(a)*gk]);golfer.rotation.y=-a}
  golfer.userData.arm.rotation.z=swing>0?Math.sin((1-swing)*Math.PI)*2.4:drag&&drag.mode=="pow"?-drag.pow*2.2:0;golfer.visible=(still||swing>0)&&solid(ball)}}
function heaven(){const gold="#ffcb3d",white="#fff6e8",tor=new THREE.TorusGeometry(1,.1,8,32),at3=(geo,col,q,y,a,b,c,glow)=>mesh(geo,glow||col==white||col=="#ffe9c2"?new THREE.MeshBasicMaterial({color:col==white&&!glow?"#ffffff":col,transparent:col==white&&!glow,opacity:col==white&&!glow?.88:1}):L(col),q,y,a,b,c);
 isle().forEach((it,n)=>{const z=it.z*VE;for(let k=0;k<6;k++){const an=k*1.047+.5,q=[it.c[0]+Math.cos(an)*(it.r-2.5),it.c[1]+Math.sin(an)*(it.r-2.5)];if(n==2&&Math.sin(an)<-.3)continue;if(n<2&&Math.abs(Math.cos(an))<.6)continue;
   at3(trunk,white,q,z+5,4,10,4);at3(ball1,gold,q,z+10.8,1.5,1.5,1.5,1)}
  for(let k=0;k<9;k++){const an=k*.7;at3(ball1,white,[it.c[0]+Math.cos(an)*it.r*.8,it.c[1]+Math.sin(an)*it.r*.8],z-19-k%3*3,11,6,11,1)}});
 const g=pin(),z=-6*VE;at3(tor,gold,[g[0],g[1]+GREEN+6],z+9,15,15,15,1);
 for(let k=0;k<50;k++)at3(ball1,k%4?white:"#ffe9c2",[-260+(k*97)%520,-80+(k*61)%560],-75-k%5*6,24+k%14,5,18+k%9,1)}
function decor(){if(h==17)return heaven();if(h==BOWL){const q=pin();[FUN,FUN*.66,FUN*.33].forEach((r,i)=>mesh(new THREE.TorusGeometry(1,.012,6,60),new THREE.MeshBasicMaterial({color:i%2?"#ffffff":"#ffd23a"}),q,Y(q)+3.5*VE*((r/FUN)**2)+.2,r,r,r).rotation.x=Math.PI/2)}const P=hole()[1],w=hole()[2],len=P.slice(1).reduce((t,p,i)=>t+dist(P[i],p),0);
 const cyl=trunk,put=(geo,col,q,y,sx,sy,sz,glow)=>mesh(geo,glow?new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}):L(col),q,Y(q,y),sx,sy,sz);
 const tor=new THREE.TorusGeometry(1,.14,8,28);
 const K=[
 q=>{put(cyl,"#999",q,4,2,8,2);put(ball1,"#ffd23a",q,9,2,2,2,1)},
 (q,i)=>{if(i%3){put(cyl,"#3f8f4f",q,4,4,8,4);put(box,"#3f8f4f",[q[0]+1.6,q[1]],5,3,1,1);put(box,"#3f8f4f",[q[0]+2.8,q[1]],6.5,1,3,1)}else{put(box,"#a9713d",q,3,9,6,6);put(cone,"#6e3f22",q,7.5,7,3,5);put(box,"#3a2414",q,1.6,2,3.2,6.2)}},
 (q,i)=>{if(i%2){put(box,"#8a8f99",q,2,2.6,4,.8);put(ball1,"#8a8f99",q,4,1.3,1.3,.4)}else{put(cyl,"#3a2c28",q,4,3,8,3);[-1,1].forEach(k=>put(box,"#3a2c28",[q[0]+k*1.5,q[1]],7,3.6,.5,.5).rotation.z=k*.6)}},
 q=>{put(cyl,"#222630",q,5,1.4,10,1.4);put(ball1,"#ffe9a0",q,10.4,1.3,1.3,1.3,1)},
 (q,i)=>{if(i%3){put(box,"#8b5a2b",q,1.3,4,2.6,3);put(box,"#f2c230",q,2.8,4.2,.6,3.2);put(ball1,"#f2c230",q,3.2,1.3,.6,1,1)}else put(new THREE.ConeGeometry(1,1,4),"#d8b56a",q,6,10,12,10)},
 (q,i)=>{put(new THREE.ConeGeometry(1,1,3),"#6b7787",q,2.5,1.2,5,3);if(i%2)put(cyl,"#8b5a2b",q,.6,8,1.2,8)},
 (q,i)=>{put(cyl,"#6d6470",q,6,14,12,14);put(cone,"#a2332b",q,15,4,6,4);put(ball1,"#ff8a1f",q,19,1.2,2,1.2,1)},
 (q,i)=>{for(let k=0;k<3;k++)put(tor,k%2?"#e23b3b":"#222",q,.6+k*1.1,2.4,2.4,2.4).rotation.x=Math.PI/2;if(i%2){put(cyl,"#ddd",q,6,1,12,1);for(let a=0;a<8;a++)put(box,(a+(a>3?1:0))%2?"#111":"#fff",[q[0]+(a%4)*1.2,q[1]],11.5-(a>3?1.2:0),1.2,1.2,.2)}},
 q=>{put(cyl,"#59636f",q,4,3,8,3);const d=put(ball1,"#cfd8e3",q,9,4,4,1.2);d.rotation.x=-.7;put(ball1,"#ff3b3b",q,11.5,.6,.6,.6,1)},
 q=>{[-3,3].forEach(x=>put(cyl,"#c4362c",[q[0]+x,q[1]],5,3,10,3));put(box,"#c4362c",q,10.4,10,1,1.4);put(box,"#1f1a1a",q,11.6,12,.9,1.8)},
 (q,i)=>{put(cyl,"#444",q,4,1.5,8,1.5);put(tor,i%2?"#ff8a1f":"#ffd23a",q,11,4,4,4,1)},
 q=>{put(cyl,"#9a9a9a",q,6,15,12,15);for(let a=0;a<5;a++)put(box,"#9a9a9a",[q[0]+Math.cos(a*1.26)*2.2,q[1]+Math.sin(a*1.26)*2.2],13,1.2,1.6,1.2);put(box,"#3352b8",q,16,3,2,.2)},
 (q,i)=>{const c=["#ff9f6b","#8ad1ff","#c59bff"][i%3];put(ball1,c,q,12+i%4*3,4,4,4);if(i%3==0)put(tor,"#ffe9a0",q,12,6.5,6.5,6.5,1).rotation.x=1.2},
 (q,i)=>{put(ball1,"#9aa3b5",q,9+i%3*4,4,1,4);put(ball1,"#7af0d0",q,10+i%3*4,1.8,1.4,1.8,1)},
 (q,i)=>{const c=["#ff5a6b","#ffd23a","#4ac6ff","#7ee06a"][i%4];put(ball1,c,q,13+i%3*3,2.6,3.2,2.6,1);put(cyl,"#fff",q,6,.5,11,.5)},
 q=>{put(cyl,"#7a5a34",q,4,2,8,2);put(ball1,"#f4f1e6",q,11,4,4,.8);put(box,"#222",[q[0],q[1]-1],12.2,.4,2.6,.4);put(box,"#222",[q[0]+.8,q[1]-1],11,1.8,.4,.4)},
 (q,i)=>{const c=i%2?"#b45cff":"#35e0ff";put(tor,c,q,8,6,6,6,1);put(tor,"#fff",q,8,3.5,3.5,3.5,1)},
 (q,i)=>{if(i%2){put(cone,"#3b2a28",q,6,9,12,9);put(cone,"#ff6a1f",q,13,3,4,3).material=new THREE.MeshBasicMaterial({color:"#ff6a1f"})}else{put(box,"#555a63",q,7,4,14,4);put(box,"#555a63",q,15,6,2,6).rotation.z=.5}}];
 let i=0;for(let d=35;d<len+20;d+=38,i++){const[x,y,u]=at(P,Math.min(d,len)),side=i%2?1:-1,off=world()==2?w/2+11:w/2+17,q=[x+u[1]*side*off,y-u[0]*side*off];
  if(!solid(q)||lie(q)=="air"||lineD(q)<w/2+6||dist(q,pin())<GREEN+6)continue;K[h](q,i)}
 const[x,y,u]=at(P,len),back=[x+u[0]*(GREEN+4),y+u[1]*(GREEN+4)];if(solid(back))K[h](back,1)}
function build3D(){if(course)scene.remove(course);course=new THREE.Group();scene.add(course);
 const sky=h==17?"#ffd7a8":["#8fc9ee","#4a2030","#7f86e8"][world()];scene.background.set(sky);scene.fog.color.set(sky);
 parts=[];buildGround();greenGrid();decor();golfer=makeGolfer();course.add(golfer);tufts=new THREE.Group();for(let i=0;i<34;i++){const m=new THREE.Mesh(cone,L(i%2?"#2f7a2a":"#4a9a38")),a=i*2.4,r=.4+(i%9)*.2;m.position.set(Math.cos(a)*r,.35,Math.sin(a)*r);m.scale.set(.09,.6+(i%4)*.2,.09);tufts.add(m)}course.add(tufts);obs.forEach(model);rings=[];pads.forEach(c=>c.warp?warpGate(c):skyRoad(c));
 const ball0=new THREE.SphereGeometry(1,12,8),u=at(hole()[1],0)[2];[-4,4].forEach(x=>{const p=[u[1]*x,-u[0]*x];mesh(ball0,L("#e23b3b"),p,Y(p,.4),.5,.5,.5)});
 trees.forEach(q=>{const r=q[2],t=r*2.6,z=Y(q);mesh(trunk,L("#6b4a2b"),q,z+r*.5,r*.7,r,r*.7);mesh(cone,L(world()==1?"#5b3a2e":r>7.5?"#1c5a2c":"#2a7436"),q,z+r*.8+t/2,r,t,r)});
 mesh(disc,F("#111111",2),pin(),Y(pin(),.2),CUP,CUP,1,2).rotation.x=-Math.PI/2;
 flag=new THREE.Group();const pole=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,8,6),L("#ffffff"));pole.position.y=4;
 const sh=new THREE.PlaneGeometry(3.4,2,8,1);sh.translate(1.7,7,0);flag.add(pole,new THREE.Mesh(sh,L("#e8312f")));flag.position.copy(V(pin(),Y(pin())));course.add(flag);
 shadow=mesh(disc,F("#1b3d16",3),[0,0],0,.5,.5,1,3);shadow.rotation.x=-Math.PI/2;
 ballM=mesh(new THREE.SphereGeometry(1,20,14),L("#ffffff"),[0,0],.3,.3,.3,.3)}
function moveBeads(dt){const q=pin();beads.forEach(b=>{b.age-=dt;if(!b.p||b.age<0){const a=Math.random()*6.28,r=Math.sqrt(Math.random())*GREEN*.85;b.p=[q[0]+Math.cos(a)*r,q[1]+Math.sin(a)*r];b.age=1+Math.random()}
 const d=grad(b.p);b.p=[b.p[0]-d[0]*45*dt,b.p[1]-d[1]*45*dt];b.m.position.copy(V(b.p,Y(b.p,.25)))})}
const putting=()=>club==PUT&&lie(ball)=="green";
const reach=()=>putting()?Math.max(5,Math.min(45,dist(ball,pin())*1.8)):CLUBS[club][1]*factor();
function puttPath(pow){const a=13,v=Math.sqrt(2*a*reach()*pow);let p=[...ball],w=[Math.sin(head)*v,Math.cos(head)*v],out=[p],t=1/120;
 for(let i=0;i<900;i++){const s=Math.hypot(...w);if(s<=a*t)break;const n=(s-a*t)/s,q=grad(p);w=[w[0]*n-q[0]*25*t,w[1]*n-q[1]*25*t];p=[p[0]+w[0]*t,p[1]+w[1]*t];out.push(p)}return out}
function puttInfo(){const P=pin(),d=dist(ball,P),u=[(P[0]-ball[0])/d,(P[1]-ball[1])/d];let up=0,side=0;
 for(let i=0;i<10;i++){const q=grad([ball[0]+u[0]*d*(i+.5)/10,ball[1]+u[1]*d*(i+.5)/10]);up+=(q[0]*u[0]+q[1]*u[1])/10;side+=(q[0]*u[1]-q[1]*u[0])/10}
 const pc=v=>Math.abs(v*100).toFixed(1)+"%";
 return"<b>"+Math.round(d*3)+" ft</b><br>"+(Math.abs(up)<.008?"Flat":up>0?"▲ Uphill "+pc(up):"▼ Downhill "+pc(up))+"<br>"+(Math.abs(side)<.008?"Straight":side>0?"↰ Breaks left "+pc(side):"↱ Breaks right "+pc(side))}
function puttUI(){const on=putting()&&!anim&&!busy;$("putt").style.display=on?"block":"none";$("meter").style.display=on?"block":"none";
 if(!on)return;const key=ball.join();if($("putt").dataset.k!=key){$("putt").dataset.k=key;$("putt").innerHTML=puttInfo()}
 const pow=drag&&drag.mode=="pow"?drag.pow:0;$("fill").style.height=pow*100+"%";$("mark").style.bottom=dist(ball,pin())/reach()*100+"%";$("pv").textContent=Math.round(pow*reach()*3)+" ft"}
const ahead=(p,d)=>[p[0]+Math.sin(head)*d,p[1]+Math.cos(head)*d];
let aimG=[];
let lastDraw=0;
const NW=140,wpos=new Float32Array(NW*6),wgeo=new THREE.BufferGeometry();wgeo.setAttribute("position",new THREE.BufferAttribute(wpos,3));
const wmat=new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.6,depthWrite:false}),wlines=new THREE.LineSegments(wgeo,wmat);wlines.frustumCulled=false;scene.add(wlines);
const wp=Array.from({length:NW},()=>[Math.random()*90-45,Math.random()*22+1,Math.random()*90-45,Math.random()*.6+.7]);
function windFx(dt){const v=Math.hypot(...wind),ux=wind[0]/(v||1),uz=-wind[1]/(v||1),c=ahead(ball,8),base=hz(ball)*VE,len=.8+v*.2;
 wp.forEach((p,i)=>{p[0]+=ux*v*1.6*p[3]*dt;p[2]+=uz*v*1.6*p[3]*dt;p[0]=((p[0]+45)%90+90)%90-45;p[2]=((p[2]+45)%90+90)%90-45;
  const x=c[0]+p[0],y=base+p[1]+Math.sin(clock*3+i)*.25,z=-c[1]+p[2];wpos.set([x,y,z,x-ux*len*p[3],y,z-uz*len*p[3]],i*6)});
 wgeo.attributes.position.needsUpdate=true;wmat.opacity=Math.min(.85,.25+v*.03);
 if(flag){flag.rotation.y=Math.atan2(-uz,ux);const f=flag.children[1].geometry.attributes.position;for(let i=0;i<f.count;i++){const x=f.getX(i);f.setZ(i,Math.sin(x*1.8-clock*(5+v*.4))*x*.16)}f.needsUpdate=true}
 $("wa").style.transform="rotate("+(-(Math.atan2(wind[1],wind[0])+head))+"rad)";$("wn").textContent=Math.round(v)+" mph";
 $("tm").textContent="⏱ "+clockText(elapsed());$("nm").textContent=NM[h]?NM[h][0]:""}
function draw(){const now=performance.now(),dt=Math.min(.05,(now-lastDraw)/1000);lastDraw=now;moveBeads(dt);
 obs.forEach(o=>{const bob=o.k=="ufo"?Math.sin(clock*3)*.8:0;o.m.position.copy(V(o.p,Y(o.p,o.k=="robot"?0:o.y+bob)));if(o.k=="ufo")o.m.rotation.y=clock;if(o.k=="meteor")o.m.rotation.y=clock*4;o.sh.position.copy(V(o.p,Y(o.p,.3)))});
 const flying=anim&&anim.type=="fly",k=flying?Math.min(1,anim.t/anim.T):0;
 const y=flying?arcY(anim,k):0,on=lie(ball)=="green"&&!flying;
 const pd=Math.min(30,dist(ball,pin())),back=on?7+pd*.35:flying?34:28,up=(on?6+pd*.45:flying?22:21)+(h==17&&!on?5:0),look=on?pd*.6:flying?30:55;
 const base=(flying?baseY(anim,k):hz(ball))*VE,want=V(ahead(ball,-back),up+y*.85+base),to=V(ahead(ball,look),y*.75+base);
 if(!cam)cam={p:want.clone(),l:to.clone()};else{const f=drag&&drag.mode=="aim"?1:.1;cam.p.lerp(want,f);cam.l.lerp(to,f)}
 cam.p.y=Math.max(cam.p.y,Y([cam.p.x,-cam.p.z],4));camera.position.copy(cam.p);camera.lookAt(cam.l);
 const br=Math.max(.28,camera.position.distanceTo(V(ball,y+base))*.011);
 const sink=!anim&&lie(ball)=="bunker"?br*.8:0;ballM.position.copy(V(ball,y+br+base-sink));ballM.scale.setScalar(anim&&anim.type=="warp"?br*Math.max(.05,Math.abs(anim.t-.5)*2):br);shadow.position.copy(V(ball,Y(ball,.22)));shadow.visible=solid(ball);shadow.scale.set(br*1.2,br*1.2,1);
 windFx(dt);fx(dt);rings.forEach(r=>r.m.rotation.z+=r.v*dt);
 aimG.forEach(m=>course.remove(m));aimG=[];
 puttUI();lieUI();
 if(!anim&&!busy&&putting()){const pw=drag&&drag.mode=="pow"&&drag.pow>.03?drag.pow:Math.min(1,dist(ball,pin())/reach()),path=puttPath(pw),end=Math.floor(path.length*set().read);
  for(let i=8;i<end;i+=8){const m=mesh(disc,F("#ffffff",4),path[i],Y(path[i],.4),.16,.16,1,4);m.rotation.x=-Math.PI/2;aimG.push(m)}}
 else if(!anim&&!busy){const putt=club==PUT,d=reach()*(drag&&drag.mode=="pow"?drag.pow:1)*(putt?.3:1),n=putt?6:14;
  for(let i=1;i<=n;i++){const m=mesh(disc,F("#ffffff",4),ahead(ball,d*i/n),Y(ahead(ball,d*i/n),.4),on?.18:.6,on?.18:.6,1,4);m.rotation.x=-Math.PI/2;aimG.push(m)}
  if(!putt){const m=mesh(new THREE.RingGeometry(.75,1,32),F(drag&&drag.mode=="pow"?"#ffe04a":"#ffffff",5),ahead(ball,d),Y(ahead(ball,d),.8),on?1:5,on?1:5,1,5);m.rotation.x=-Math.PI/2;aimG.push(m)}
  if(drag&&drag.mode=="pow")say("Power "+Math.round(drag.pow*100)+"% · "+Math.round(putt?d/.3:d)+" yd")}
 R.render(scene,camera);miniMap()}
function miniMap(){const[,P,w,b,a]=hole(),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs)-55,x1=Math.max(...xs)+55,y0=Math.min(...ys)-30,y1=Math.max(...ys)+40;
 const k=Math.min(220/(x1-x0),300/(y1-y0)),S=p=>[110+(p[0]-(x0+x1)/2)*k,150-(p[1]-(y0+y1)/2)*k];
 g.clearRect(0,0,220,300);g.lineCap=g.lineJoin="round";
 const line=(wd,c)=>{if(h==17)return;g.strokeStyle=c;g.lineWidth=wd*k;g.beginPath();P.forEach((p,i)=>i?g.lineTo(...S(p)):g.moveTo(...S(p)));g.stroke()};
 const dot=(p,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(...S(p),Math.max(2,r*k),0,7);g.fill()};
 line(w+(world()==2?30:40),"#2f6b33");line(w,"#6cbc50");if(h==17)isle().forEach(i=>dot(i.c,i.r,"#6cbc50"));dot(pin(),GREEN,"#97e071");a.forEach(c=>dot(c,c[2],"#2f8fd8"));b.forEach(c=>dot(c,c[2],"#f1dd9f"));
 dot(pin(),5,"#e8312f");
 if(!anim){const d=reach()*(drag&&drag.mode=="pow"?drag.pow:1);g.strokeStyle="#fff";g.lineWidth=2;g.beginPath();g.moveTo(...S(ball));g.lineTo(...S(ahead(ball,d)));g.stroke()}
 (GAPS[h]||[]).forEach(([c,wd])=>{const[x,y,u]=at(P,c),n=[u[1],-u[0]],r=w/2+22;g.strokeStyle=world()==1?"#ff6a1f":"#111a33";g.lineCap="butt";g.lineWidth=wd*k;g.beginPath();g.moveTo(...S([x-n[0]*r,y-n[1]*r]));g.lineTo(...S([x+n[0]*r,y+n[1]*r]));g.stroke()});
 pads.forEach(c=>dot(c.p,12,c.warp?"#35e0ff":"#ff3fd0"));obs.forEach(o=>dot(o.p,11,{robot:"#e8772e",ufo:"#ff5ad1",meteor:"#ff3b1a"}[o.k]));dot(ball,8,"#fff")}
function table(){let s="";for(const o of[0,9]){let a="<tr><th>Hole</th>",b="<tr><th>Par</th>",c="<tr><th>"+esc(me.name.slice(0,6))+"</th>",P=0,T=0;
 for(let i=o;i<o+9;i++){const n=scores[i],d=n-H[i][0],k=!n?"":n==1?"ace":d<=-2?"eg":d==-1?"bd":d==0?"":d==1?"bg":"db";a+="<th>"+(i+1)+"</th>";b+="<td>"+H[i][0]+"</td>";c+="<td><span class='m "+k+"'>"+(n||"-")+"</span></td>";P+=H[i][0];T+=n||0}
 s+="<table>"+a+"<th>"+(o?"In":"Out")+"</th></tr>"+b+"<td>"+P+"</td></tr>"+c+"<td><b>"+(T||"-")+"</b></td></tr></table>"}
 return s+"<p class='key'><span class='m ace'>1</span> Ace <span class='m eg'>3</span> Eagle <span class='m bd'>3</span> Birdie <span class='m bg'>5</span> Bogey <span class='m db'>6</span> Double+</p>"}
let onOk;
function modal(html,label,fn){busy=true;onOk=fn;$("card").innerHTML=html+"<button id='ok'>"+label+"</button>";$("modal").style.display="flex";
 $("ok").onclick=()=>{$("modal").style.display="none";busy=false;onOk&&onOk()}}
let start;
cv.onpointerdown=e=>{if(busy||anim)return;start=[e.clientX,e.clientY,head];drag={mode:null,pow:0};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!drag)return;const dx=e.clientX-start[0],dy=e.clientY-start[1];
 if(!drag.mode){if(Math.hypot(dx,dy)<12)return;drag.mode=Math.abs(dx)>dy?"aim":"pow"}
 if(drag.mode=="aim"){head=start[2]+dx*(club==PUT?.0012:.005);hud()}else drag.pow=Math.max(0,Math.min(1,dy/(club==PUT?260:PULL)))};
cv.onpointerup=()=>{if(!drag)return;const d=drag;drag=null;if(d.mode=="pow"&&d.pow>.03)shoot(Math.sin(head),Math.cos(head),d.pow)};
cv.onpointercancel=()=>drag=null;
const swap=n=>{if(busy)return;club=Math.max(0,Math.min(PUT,club+n));hud()};
$("prev").onclick=()=>swap(-1);$("next").onclick=()=>swap(1);
$("sc").onclick=()=>{if(!busy)modal("<h2>Scorecard</h2>"+table(),"Resume")};
function resize(){const r=$("wrap").getBoundingClientRect();W=r.width;Hh=r.height;R.setSize(W,Hh,false);camera.aspect=W/Hh;camera.updateProjectionMatrix()}
addEventListener("resize",resize);
resize();load();
window.claude?.hot?.snapshot(()=>({h,strokes,scores,ball,used:elapsed(),me}));
const resume=d=>{if(d&&d.ball){Object.assign(me,d.me||{});scores=d.scores;used=d.used||0;startClock();h=d.h;if(scores[h]){if(h<17)h++;else{finish();return}load()}else{load();strokes=d.strokes;ball=d.ball;aimNow();club=autoClub();hud()}$("modal").style.display="none";busy=false}};
let last=performance.now();
(function loop(now){const dt=Math.min(.05,Math.max(0,(now-last)/1000||0));last=now||last;step(dt);draw();requestAnimationFrame(loop)})(last);
function startScreen(){const html="<h2>Doomsday Golf · 18 Holes</h2><input id='name' maxlength='14' placeholder='Your name'><div class='row'>"+AV.map((a,i)=>"<button class='av' data-a='"+i+"'></button>").join("")+"</div><p><small>Shirt colour</small></p><div class='row'>"+COLORS.map(c=>"<button class='sw' data-c='"+c+"' aria-label='Shirt colour' style='background:"+c+"'></button>").join("")+"</div>"+
 Object.entries(SETS).map(([k,v])=>"<button class='set' data-s='"+k+"'>"+v.n+"<small>"+v.d+"</small></button>").join("")+
 "<p><small>Swipe sideways to aim, pull down to hit. The aim line ignores wind. Hole themes are inspired by movie genres; all names and art are original.</small></p>";
 modal(html,"▶ Start",()=>{me.name=nm.trim()||"Player";try{localStorage.setItem("golfme",JSON.stringify(me))}catch(e){}load();startClock()});
 let nm=me.name=="Player"?"":me.name;const inp=$("name");inp.value=nm;inp.oninput=()=>nm=inp.value;
 const mark=()=>$("card").querySelectorAll("[data-a],[data-s],[data-c]").forEach(b=>{const d=b.dataset;if(d.a!=null)b.innerHTML=face(+d.a,me.color,52)+"<small>"+AV[d.a].n+"</small>";b.classList.toggle("on",d.a!=null?+d.a==me.av:d.c!=null?d.c==me.color:d.s==me.set)});
 $("card").querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{me.av=+b.dataset.a;mark()});$("card").querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{me.set=b.dataset.s;mark()});$("card").querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{me.color=b.dataset.c;mark()});mark()}
$("dc").onpointerdown=tapDrop;
$("dz").onclick=()=>{drop.span=drop.span>=300?80:drop.span*1.6;drop.c=[drop.X[0]+drop.u[0]*drop.span*.3,drop.X[1]+drop.u[1]*drop.span*.3];drawDrop()};
$("dok").onclick=()=>{if(drop&&drop.pick)place(drop.pick,"Dropped. Play on!")};
$("dx").onclick=()=>{$("drop").style.display="none";const D=drop;drop=null;penalty("air",D.from,D.X)};
startScreen();
window.claude?.hot?.ready?window.claude.hot.ready(resume):resume(window.claude?.hot?.data);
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
hook("shoot",(o,a)=>{const putt=club==PUT,l=lie(ball);if(putt)SFX.putt();else{SFX.drive();if(l=="bunker")SFX.sand();else if(l=="rough")SFX.grass()}return o(...a)});
hook("holed",(o,a)=>{SFX.cup();return o(...a)});
hook("celebrate",(o,a)=>{const d=a[0]==1?-4:a[0]-a[1];setTimeout(()=>d<0?SFX.cheer():d==0?SFX.clap():SFX.aww(),280);return o(...a)});
hook("penalty",(o,a)=>{a[0]=="air"?SFX.splash():SFX.thud();return o(...a)});
hook("launch",(o,a)=>{const r=o(...a);if(r)SFX.warp();return r});
hook("rest",(o,a)=>{if(anim&&anim.lip)SFX.ooh();return o(...a)});
hook("finish",(o,a)=>{SFX.cheer();return o(...a)});
