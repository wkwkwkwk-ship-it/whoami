/* 3D game picker: one little island per link in #list. Swipe, use the arrows, or tap an island.
   To add a game, add a link to #list and, if it should have its own model, a builder in MODELS. */
(()=>{
const $=id=>document.getElementById(id),games=[...document.querySelectorAll("#list a")],N=games.length,view=$("view");
let R;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){document.body.classList.add("flat");return}
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,TAU=Math.PI*2,RING=7.5;
R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
view.prepend(R.domElement);R.domElement.setAttribute("aria-hidden","true");
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.1,100);
scene.add(new THREE.HemisphereLight(0xffffff,0xd8b98a,.72));
const sun=new THREE.DirectionalLight(0xfff3dc,.62);sun.position.set(-5,10,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.radius=4;
Object.assign(sun.shadow.camera,{left:-5,right:5,top:6,bottom:-5,near:1,far:30});scene.add(sun);

/* ---------- little toolbox ---------- */
const mats={},mat=c=>{if(!mats[c]){mats[c]=new THREE.MeshLambertMaterial({color:c});mats[c].color.convertSRGBToLinear()}return mats[c]};
const G=THREE,put=(p,geo,c,x=0,y=0,z=0)=>{const m=new G.Mesh(geo,typeof c=="string"?mat(c):c);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const ball=(p,r,c,x,y,z)=>put(p,new G.SphereGeometry(r,24,18),c,x,y,z);
const cyl=(p,a,b,h,c,x,y,z,n=28)=>put(p,new G.CylinderGeometry(a,b,h,n),c,x,y,z);
const box=(p,w,h,d,c,x,y,z)=>put(p,new G.BoxGeometry(w,h,d),c,x,y,z);
const lathe=(p,pts,c,x,y,z,n=40)=>put(p,new G.LatheGeometry(pts.map(q=>new G.Vector2(q[0],q[1])),n),c,x,y,z);
const group=(p,x=0,y=0,z=0)=>{const g=new G.Group();g.position.set(x,y,z);p.add(g);return g};
function face(p,s,x,y,z){const g=group(p,x,y,z);g.scale.setScalar(s);g.eyes=[-1,1].map(k=>{const e=ball(g,.13,"#22302c",k*.3,0,0);e.scale.set(1,1.35,.5);ball(e,.045,"#ffffff",-.03,.05,.12);const c=ball(g,.11,"#ff9d9d",k*.52,-.2,-.05);c.scale.set(1,.65,.4);return e});
 const m=put(g,new G.TorusGeometry(.11,.032,8,16,Math.PI),"#22302c",0,-.13,.03);m.rotation.z=Math.PI;return g}
function flag(p,h,c,x,y,z,tex){const g=group(p,x,y,z);cyl(g,.045,.045,h,"#ffffff",0,h/2,0,10);const s=new G.Shape();s.moveTo(0,0);s.lineTo(1,-.34);s.lineTo(0,-.7);
 const f=put(g,tex?new G.PlaneGeometry(1.15,.8):new G.ShapeGeometry(s),tex||new G.MeshLambertMaterial({color:new G.Color(c).convertSRGBToLinear(),side:G.DoubleSide}),tex?.6:.03,tex?h-.42:h-.03,0);g.cloth=f;return g}
function tree(p,x,z,s=1,c="#3fa35b"){const g=group(p,x,0,z);g.scale.setScalar(s);cyl(g,.09,.12,.5,"#9a6a42",0,.25,0,10);ball(g,.42,c,0,.8,0);ball(g,.28,c,.22,1.12,.05);return g}
function palm(p,x,z,s=1){const g=group(p,x,0,z);g.scale.setScalar(s);for(let i=0;i<5;i++)cyl(g,.09,.12,.34,"#b98252",i*i*.018,.15+i*.29,0,10);for(let i=0;i<6;i++){const l=ball(g,.42,"#3fa35b",.3,1.5,0);l.scale.set(1.25,.16,.36);const a=i*TAU/6;l.position.set(.3+Math.cos(a)*.42,1.5,Math.sin(a)*.42);l.rotation.set(0,-a,-.35,"YXZ")}return g}
function house(p,x,z,w,h,wall,roof,ry=0){const g=group(p,x,0,z);g.rotation.y=ry;box(g,w,h,w,wall,0,h/2,0);const r=put(g,new G.ConeGeometry(w*.86,w*.6,4),roof,0,h+w*.3,0);r.rotation.y=Math.PI/4;box(g,w*.26,h*.45,.04,"#7a4a2e",0,h*.225,w/2);return g}
const island=(p,top,soil)=>{lathe(p,[[0,-2.1],[.5,-1.95],[1.3,-1.25],[2.1,-.55],[2.35,-.3]],soil,0,0,0);lathe(p,[[2.3,-.42],[2.5,-.3],[2.52,-.14],[2.4,-.03],[2.2,0],[0,0]],top,0,0,0)};
const hole=(p,x,z,r=.24)=>{const m=cyl(p,r,r,.012,"#17302a",x,.012,z);m.castShadow=false;return m};

/* ---------- one model per game; each returns its idle animation ---------- */
const MODELS={
 bell(g){island(g,"#5cbf5f","#b97f4e");const b=group(g,0,2.75,-.15);lathe(b,[[0,-1.85],[1.1,-1.95],[1.22,-1.9],[1.22,-1.78],[1.08,-1.6],[.95,-1.35],[.88,-1.05],[.83,-.75],[.75,-.45],[.6,-.2],[.35,-.05],[0,0]],"#ffc21f",0,0,0);put(b,new G.TorusGeometry(.2,.075,12,24),"#e79a12",0,.14,0);ball(b,.25,"#e79a12",0,-2.02,0);face(b,1.15,0,-.85,.86).rotation.x=-.16;
  for(const x of[-1.5,1.5])cyl(g,.09,.11,3.1,"#d8574a",x,1.55,-.15,14);const t=cyl(g,.1,.1,3.3,"#d8574a",0,3.05,-.15,14);t.rotation.z=Math.PI/2;for(const x of[-1.65,1.65])ball(g,.17,"#ffffff",x,3.05,-.15);tree(g,-1.75,-1,.8);
  return t=>{const k=Math.max(0,Math.sin(t*.9));b.rotation.z=Math.sin(t*9)*.16*k}},
 city(g){lathe(g,[[0,-2.1],[.5,-1.95],[1.3,-1.25],[2.1,-.55],[2.5,-.3]],"#c99a62",0,0,0,6);cyl(g,2.55,2.5,.3,"#ffe2a0",0,-.15,0,6);const cs=["#ff7a6b","#ffc21f","#5b9df0","#5cbf5f","#c98be8","#ff9d4d"];
  for(let i=0;i<18;i++){const k=i/3|0,a=k*TAU/6,b=(k+1)*TAU/6,f=(i%3+.5)/3,r=2.12,x=r*(Math.sin(a)*(1-f)+Math.sin(b)*f),z=r*(Math.cos(a)*(1-f)+Math.cos(b)*f),m=box(g,.56,.1,.42,i%3==1?"#ffffff":cs[k],x,.05,z);m.rotation.y=(a+b)/2}
  house(g,-.95,-.35,.72,.62,"#fff4dd","#e5604f",.35);house(g,.98,-.6,.66,.55,"#ffffff","#4d86d9",-.3);const h=group(g,.05,0,-.85);box(h,.85,2,.75,"#ff8f7d",0,1,0);box(h,.98,.14,.88,"#ffffff",0,2.05,0);for(let y=0;y<4;y++)for(const x of[-.22,.22])box(h,.2,.24,.03,"#fff3b8",x,.45+y*.42,.39);
  const d=group(g,.85,.42,.75);box(d,.66,.66,.66,"#ffffff",0,0,0);const pip=(x,y,z)=>ball(d,.065,"#e5404a",x,y,z);pip(0,.32,0);for(const s of[-.16,.16]){pip(s,s,.32);pip(.32,s,-s);pip(.32,s,s);pip(.32,0,0)}
  const c=group(g,-.5,.95,.75);const q=cyl(c,.36,.36,.1,"#ffc21f",0,0,0);q.rotation.x=Math.PI/2;const q2=cyl(c,.25,.25,.13,"#ffe07a",0,0,0);q2.rotation.x=Math.PI/2;
  return t=>{c.rotation.y=t*2;c.position.y=.85+Math.sin(t*2.2)*.12;const k=t*.5%1;d.position.y=.42+(k<.3?Math.sin(k/.3*Math.PI)*.8:0);d.rotation.y=-.5+(k<.3?k/.3:1)*Math.PI/2}},
 snake(g){island(g,"#8fd6a0","#a5794f");const cs=["#ff7a6b","#ffc21f","#5b9df0","#ffffff","#5cbf5f"];box(g,3,.14,3,"#fff4dd",0,.07,-.1);for(let i=0;i<25;i++)box(g,.52,.06,.52,cs[(i*2+(i/5|0))%5],-1.12+(i%5)*.56,.17,-1.22+(i/5|0)*.56);
  const l=group(g,.85,.2,-.1);l.rotation.set(-.5,0,-.12);for(const x of[-.24,.24])cyl(l,.055,.055,2.7,"#c9803f",x,1.3,0,10);for(let i=0;i<6;i++){const r=cyl(l,.045,.045,.48,"#e9a765",0,.3+i*.4,0,10);r.rotation.z=Math.PI/2}
  const pts=[[.35,.3,1.05],[-.35,.3,1.15],[-1,.3,.75],[-.55,.3,.2],[-.95,.38,-.35],[-.8,.95,-.5],[-.75,1.55,-.2]].map(p=>new G.Vector3(...p));put(g,new G.TubeGeometry(new G.CatmullRomCurve3(pts),60,.19,14),"#3fa35b");const tail=ball(g,.19,"#3fa35b",.35,.3,1.05);tail.scale.x=1.9;
  const h=group(g,-.75,1.7,-.1);const k=ball(h,.46,"#3fa35b",0,0,0);k.scale.set(1.05,.85,1.1);face(h,.95,0,.1,.44);const tg=box(h,.07,.02,.34,"#e5404a",0,-.16,.6);
  const d=group(g,1.15,.5,1.05);box(d,.55,.55,.55,"#ffffff",0,0,0);for(const s of[-.14,.14])for(const q of[-.14,.14])ball(d,.055,"#e5404a",s,q,.27);ball(d,.075,"#e5404a",0,.27,0);tree(g,1.85,-1.05,.7);
  return t=>{h.rotation.y=Math.sin(t*1.4)*.3;h.position.y=1.7+Math.sin(t*2)*.05;tg.scale.z=Math.sin(t*6)>.3?1:.3;const k=t*.5%1;d.position.y=.5+(k<.3?Math.sin(k/.3*Math.PI)*.7:0);d.rotation.y=.4+(k<.3?k/.3:1)*Math.PI/2}},
 volcano(g){island(g,"#7a5a6e","#54405a");lathe(g,[[1.55,0],[1.3,.35],[.95,1.2],[.68,2],[.6,2.15],[.45,2.05],[0,1.95]],"#9b5c5c",-.1,0,-.45);cyl(g,.47,.47,.05,"#ff7a1f",-.1,2.06,-.45);for(const [a,h] of[[.5,.8],[-.55,.55],[1.6,.6]]){const d=ball(g,.15,"#ff7a1f",-.1+Math.sin(a)*.66,2.02-h/2,-.45+Math.cos(a)*.66);d.scale.y=h*3.3}
  face(g,1.1,-.1,1.05,.6);const puffs=[0,1,2,3].map(()=>ball(g,.3,"#fff1ea",0,0,0)),rocks=[0,1,2].map(i=>ball(g,.11,"#ffb03a",0,0,0));palm(g,1.65,.35,1);flag(g,1.5,"#ffe04a",-1.65,0,.6);hole(g,-1.65,.6,.2);const l=cyl(g,.5,.5,.02,"#ff7a1f",.9,.012,1.35);l.scale.z=.6;
  return t=>{puffs.forEach((p,i)=>{const k=(t*.22+i/4)%1;p.position.set(-.1+Math.sin(k*5+i)*.22,2.2+k*1.7,-.45);p.scale.setScalar(.45+Math.sin(k*Math.PI)*.8)});rocks.forEach((p,i)=>{const k=(t*.55+i/3)%1,a=i*2.2+.4;p.position.set(-.1+Math.sin(a)*k*1.5,2.1+Math.sin(k*Math.PI)*1.1-k*1.3,-.45+Math.cos(a)*k*1.5);p.scale.setScalar(k<.9?1:.001)})}},
 putt(g){island(g,"#4aa956","#b97f4e");const s=new G.Shape();s.moveTo(-1.7,1.3);s.bezierCurveTo(-2.1,.4,-.6,.5,-.5,-.1);s.bezierCurveTo(-.4,-.9,.2,-1.7,1.2,-1.5);s.bezierCurveTo(2.2,-1.2,1.8,-.1,1,.1);s.bezierCurveTo(.3,.4,.5,1.5,-.4,1.8);s.bezierCurveTo(-1,2,-1.5,1.8,-1.7,1.3);
  const m=put(g,new G.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false,curveSegments:20}),"#a5e36b",0,.055,0);m.rotation.x=Math.PI/2;const y=.06;const h=hole(g,1.05,-.85,.22);h.position.y=y+.01;const f=flag(g,2.3,"#e5404a",1.05,y,-.85);const b=ball(g,.17,"#ffffff",0,0,0);tree(g,-1.45,-1.05,1.15);tree(g,-.75,-1.6,.85,"#57b86a");tree(g,1.75,.9,.75);
  const path=new G.CatmullRomCurve3([[-1,1.15],[-.35,.6],[.1,-.05],[.45,-.55],[1.05,-.85]].map(p=>new G.Vector3(p[0],y+.17,p[1])));
  return t=>{const k=t*.28%1,u=Math.min(1,k/.7),e=1-(1-u)*(1-u);path.getPoint(e,b.position);const d=Math.max(0,k-.7)/.3;b.position.y-=Math.min(.4,d*2);b.rotation.x=-e*12;f.rotation.y=Math.sin(t*1.6)*.18}},
 ace(g){island(g,"#58c08a","#8d7fc0");const c=document.createElement("canvas");c.width=184;c.height=128;const x=c.getContext("2d");x.fillStyle="#ff5f7a";x.fillRect(0,0,184,128);x.fillStyle="#fff";x.font="900 104px system-ui,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText("1",92,70);
  const tx=new G.CanvasTexture(c);tx.encoding=G.sRGBEncoding;const gr=cyl(g,1.45,1.5,.05,"#a5efb0",.35,.025,.1);gr.scale.z=.8;const h=hole(g,.55,.05,.3);h.position.y=.06;const f=flag(g,2.9,"",.55,.05,.05,new G.MeshLambertMaterial({map:tx,side:G.DoubleSide}));f.cloth.scale.setScalar(1.25);f.cloth.position.set(.75,2.4,0);
  const b=ball(g,.24,"#ffffff",0,0,0),r=put(g,new G.TorusGeometry(.42,.04,8,30),"#ffe04a",.55,.12,.05);r.rotation.x=Math.PI/2;const sand=cyl(g,.6,.6,.03,"#ffe6a8",-1.35,.015,-.75);sand.scale.z=.65;tree(g,-.7,-1.55,.9);palm(g,1.75,-.75,.8);
  return t=>{const k=t*.42%1,u=Math.min(1,k/.6);b.position.set(-1.7+2.25*u,.3+Math.sin(u*Math.PI)*2.1-(k>.6?Math.min(.7,(k-.6)*6):0),1.25-1.2*u);const w=Math.max(0,k-.62)/.38;r.scale.setScalar(k>.62?.6+w*1.6:.001);f.rotation.y=Math.sin(t*1.8)*.15}},
};
const isles=games.map((a,i)=>{const g=group(scene),tick=(MODELS[a.dataset.k]||MODELS.putt)(g);g.traverse(o=>{o.userData.i=i});return{g,tick,c:a.style.getPropertyValue("--c")}});

/* mascot: a golf ball that hops onto whichever island is in front */
const pal=group(scene),body=ball(pal,.4,"#ffffff",0,.4,0);const pf=face(pal,.62,0,.47,.36);
const clouds=[[-6.5,.6,-15,1.2],[1.2,1.2,-19,1.3],[-2.6,-3,-3,1],[3.4,-3.6,-5,1.3]].map(([x,y,z,s])=>{const g=group(scene,x,y,z);g.scale.setScalar(s);for(const [a,b,r] of[[0,0,.7],[.75,-.12,.5],[-.75,-.1,.55],[.3,.35,.5]])ball(g,r,"#ffffff",a,b,0);g.traverse(o=>{o.castShadow=o.receiveShadow=false});g.x0=x;return g});

/* ---------- picking ---------- */
let spin=0,goal=0,cur=-1,hop=1,drag=null,leaving=false;
const mod=i=>((i%N)+N)%N;
function show(i){if(i===cur)return;cur=i;hop=0;const a=games[i];$("gname").textContent=a.querySelector("b").textContent;$("gdesc").textContent=a.querySelector("em").textContent;$("gwho").textContent=a.querySelector("small").textContent;$("play").href=a.href;$("play").textContent="Main "+a.querySelector("b").textContent;$("stage").style.setProperty("--sky",isles[i].c);try{sessionStorage.setItem("menu",i)}catch(e){}}
function turn(to){goal=to;show(mod(Math.round(goal)))}
$("prev").onclick=()=>turn(Math.round(goal)-1);$("next").onclick=()=>turn(Math.round(goal)+1);
addEventListener("keydown",e=>{if(e.key=="ArrowLeft")$("prev").click();else if(e.key=="ArrowRight")$("next").click()});
const ray=new G.Raycaster();
function tap(e){const b=view.getBoundingClientRect();ray.setFromCamera(new G.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);const hit=ray.intersectObjects(isles.map(o=>o.g),true)[0];if(!hit)return;const i=hit.object.userData.i;
 if(i===cur){leaving=true;hop=0;setTimeout(()=>{leaving=false;location.href=games[i].href},calm?0:380)}else{let d=mod(i-cur);if(d>N/2)d-=N;turn(Math.round(goal)+d)}}
view.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;drag={x:e.clientX,from:goal,far:0,t:performance.now()};try{view.setPointerCapture(e.pointerId)}catch(x){}});
view.addEventListener("pointermove",e=>{if(!drag)return;const d=e.clientX-drag.x;drag.far=Math.max(drag.far,Math.abs(d));goal=drag.from-d/Math.min(340,view.clientWidth*.8)});
view.addEventListener("pointerup",e=>{if(!drag)return;const q=drag,d=e.clientX-q.x;drag=null;if(q.far<8){goal=q.from;tap(e);return}const flick=Math.abs(d)>30&&performance.now()-q.t<350;turn(flick&&Math.round(goal)==Math.round(q.from)?Math.round(q.from)-Math.sign(d):Math.round(goal))});
view.addEventListener("pointercancel",()=>{if(drag){drag=null;turn(Math.round(goal))}});

/* ---------- drawing ---------- */
function size(){const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;const t=Math.tan(cam.fov*Math.PI/360),d=Math.max(3.05/(t*cam.aspect),3.35/t);cam.position.set(0,.6+d*.34,d);cam.lookAt(0,.55,-.4);cam.updateProjectionMatrix()}
new ResizeObserver(size).observe(view);size();
let seen=true;new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(view);
let last=performance.now(),T=0;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;if(!seen||document.hidden)return;if(!calm)T+=dt;
 spin+=(goal-spin)*(calm?1:1-Math.exp(-dt*8));hop=Math.min(1,hop+dt*2.2);
 isles.forEach((o,i)=>{const w=i-spin,a=(w-Math.round(w/N)*N)*TAU/N,f=(Math.cos(a)+1)/2;o.g.position.set(Math.sin(a)*RING,Math.sin(T*1.3+i*2)*.09,Math.cos(a)*RING-RING);o.g.scale.setScalar(.72+.28*f+(i===cur&&leaving?Math.sin(hop*Math.PI)*.12:0));o.g.rotation.y=-.12+Math.sin(T*.5+i)*.1-a*.35;o.tick(T+i*3)});
 const j=Math.sin(hop*Math.PI),idle=hop>=1&&!calm?Math.abs(Math.sin(T*3)):0,sq=1-.14*(1-idle)*(hop>=1&&!calm?1:0);
 pal.position.set(-1.25,(calm?0:j*2.4+idle*.22)+isles[cur].g.position.y,1.5);pal.rotation.y=.25+(calm?0:(1-hop)*TAU);pal.scale.set(2-sq,sq,2-sq);pf.eyes.forEach(e=>{e.scale.y=T%3.4<.13&&!calm?.15:1.35});
 clouds.forEach((c,i)=>{c.position.x=c.x0+Math.sin(T*.16+i*1.7)*1.1});R.render(scene,cam)}
let start=0;try{start=+sessionStorage.getItem("menu")||0}catch(e){}
spin=goal=mod(start);show(mod(start));requestAnimationFrame(frame);
})();
